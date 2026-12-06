# Piano di Implementazione — Branch `backend`

Questo documento definisce l’architettura e le fasi di sviluppo per trasformare **SharedValue Pilota (V4)** da applicazione locale (`localStorage`) a piattaforma collaborativa multi-parte con persistenza condivisa, sincronizzazione in tempo reale e funzionalità avanzate di governance giuridica.

> **Stato attuale (branch `main`)**: il modello dati (`BoardState` v2) supporta già revisioni multiple per comma (`Record<string, ClauseEdit[]>`) senza sovrascrittura e commenti risolvibili in thread (`CommentEntry` con `parentId`, `resolved`, `resolvedBy`, `resolvedAt`).

---

## 1. Architettura Target (Stack Consigliato)

- **Backend & Database**: **Supabase** (PostgreSQL + Realtime + Auth + Row Level Security) — compatibile con hosting statico del frontend (GitHub Pages / Vercel / Netlify).
- **Strategia di Persistenza**: tabelle granulari invece di un singolo blob JSON, per evitare conflitti di sovrascrittura (*race condition*) quando più Parti operano contemporaneamente su articoli diversi.
- **Modalità Ibrida / Offline-First**: `src/services/protocolSync.ts` con adapter che sincronizza su Supabase quando configurato e mantiene `localStorage` come cache/fallback.

### Schema Database (PostgreSQL)

```sql
-- 1. Protocolli
protocols (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,              -- es. 'sharedvalue-v4'
  title text not null,
  schema_version int not null default 2,
  updated_at timestamptz not null default now()
)

-- 2. Membri e Ruoli (identità verificata per Parte)
protocol_members (
  id uuid primary key default gen_random_uuid(),
  protocol_id uuid references protocols(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  party_id text not null check (party_id in ('startup', 'unione', 'regione')),
  display_name text,
  last_seen_at timestamptz default now(),
  unique (protocol_id, user_id)
)

-- 3. Revisioni Redline per Comma (nessuna sovrascrittura)
clause_revisions (
  id text primary key,
  protocol_id uuid references protocols(id) on delete cascade,
  item_id text not null,
  author_party text not null check (author_party in ('startup', 'unione', 'regione')),
  proposed_text text not null,
  rationale text default '',
  approvals jsonb not null default '{"startup":false,"unione":false,"regione":false}',
  is_locked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
)

-- 4. Commenti in Thread & Risoluzione (Commi, Slot, Allegati)
comments (
  id text primary key,
  protocol_id uuid references protocols(id) on delete cascade,
  target_type text not null check (target_type in ('clause', 'slot', 'annex')),
  target_id text not null,
  parent_id text null references comments(id) on delete cascade,
  author_party text not null check (author_party in ('startup', 'unione', 'regione')),
  text text not null,
  resolved boolean not null default false,
  resolved_by text null,
  resolved_at timestamptz null,
  created_at timestamptz not null default now()
)

-- 5. Campi Aperti [•]
placeholders (
  protocol_id uuid references protocols(id) on delete cascade,
  placeholder_id text not null,
  value text not null default '',
  updated_by text,
  updated_at timestamptz not null default now(),
  primary key (protocol_id, placeholder_id)
)

-- 6. Spazi Guida Operativa (Guidance Slots)
guidance_slots (
  id text primary key,
  protocol_id uuid references protocols(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
)

-- 7. Allegati A–D, Widget e Firme
annex_data (
  protocol_id uuid references protocols(id) on delete cascade,
  annex_key text not null check (annex_key in ('A', 'B', 'C', 'D', 'open_house', 'benchmark')),
  data jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now(),
  primary key (protocol_id, annex_key)
)

signatures (
  protocol_id uuid references protocols(id) on delete cascade,
  party_id text not null check (party_id in ('startup', 'unione', 'regione')),
  signer_name text default '',
  role_title text default '',
  delibera_ref text default '',
  signed boolean not null default false,
  signed_at timestamptz null,
  primary key (protocol_id, party_id)
)

-- 8. Snapshot Versionati & Audit Log
protocol_snapshots (
  id uuid primary key default gen_random_uuid(),
  protocol_id uuid references protocols(id) on delete cascade,
  version_label text not null,            -- es. 'V4.1-PreGiunta'
  created_by text not null,
  state_json jsonb not null,
  created_at timestamptz not null default now()
)

activity_log (
  id text primary key,
  protocol_id uuid references protocols(id) on delete cascade,
  party_id text not null,
  action text not null,
  target_label text not null,
  summary text not null,
  created_at timestamptz not null default now()
)
```

---

## 2. Fasi di Implementazione (Roadmap)

### Fase 1 — Persistenza Condivisa, Auth & Realtime *(Priorità 1)*
- [ ] Creare progetto Supabase, applicare lo schema SQL e le policy **Row Level Security (RLS)**:
  - Ogni utente autenticato può leggere tutti i dati del proprio `protocol_id`.
  - Ogni utente può creare revisioni, commenti e approvazioni **solo** con `author_party` / chiave di approvazione corrispondente al proprio ruolo in `protocol_members`.
- [ ] Aggiungere `@supabase/supabase-js` e file `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
- [ ] Implementare `src/services/protocolSync.ts`:
  - Caricamento iniziale dello stato dal DB.
  - Sottoscrizione **Supabase Realtime** su `clause_revisions`, `comments`, `placeholders`, `guidance_slots`, `annex_data`, `signatures`, `activity_log`.
  - Aggiornamento ottimistico in React con riconciliazione automatica.
- [ ] Autenticazione per Parte (Magic Link / link d’invito dedicato per *Startup*, *Unione* e *Regione*):
  - Aggiornare `TopBar.tsx` per mostrare la Parte autenticata bloccata (mantenendo il selettore libero solo in modalità demo/locale senza backend).

### Fase 2 — Governance Giuridica & Workflow Approvativo
- [ ] **Consolidamento e Blocco Clausole (3/3)**:
  - Quando una revisione raggiunge l’intesa `3/3`, pulsante *"Consolida e blocca"* (`is_locked = true`) che impedisce modifiche accidentali finché non viene esplicitamente riaperta.
- [ ] **Checklist Pre-Firma in `SignatureBlock.tsx`**:
  - Calcolo automatico dei blocchi residui: campi `[•]` vuoti, slot `critica` senza intesa `3/3`, thread di commenti non risolti.
  - Visualizzazione chiara prima di abilitare la spunta `signed`.
- [ ] **Notifiche "Novità dall’ultima visita"**:
  - Confronto con `protocol_members.last_seen_at` per evidenziare con un badge in `IndexRail.tsx` e `ActivityDrawer.tsx` gli articoli modificati o commentati dalle *altre* Parti.
- [ ] **Snapshot Nominali**:
  - Salvataggio e consultazione di versioni storicizzate (`V4.0` → `V4.1` → `Finale`) in `ExportModal.tsx` / `ActivityDrawer.tsx`.

### Fase 3 — Esportazione Istituzionale PA (`.docx` e Allegati Completi)
- [ ] **Inclusione Allegati A–D nell’Export Consolidato**:
  - Estendere `consolidatedMd` in `ExportModal.tsx` con le tabelle formattate di `annexA`, `annexB`, `annexC` e `annexD`.
- [ ] **Export Word (`.docx`)**:
  - Integrare la libreria `docx` per generare un documento Word impaginato pronto per gli uffici legali di Regione e Unione Montana (con scelta tra *Testo Consolidato Pulito* e *Testo con Redline e Note*).

### Fase 4 — Automazioni Dati & Allegati Collaborativi
- [ ] **Sync Bidirezionale Segnaposto `[•]` ↔ Widget & Allegati**:
  - Collegare i valori numerici dei segnaposto (es. numero eventi, giorni rientro/comunicazione, soglie) al `BenchmarkComparator`, `StageGateBoard` e alle righe degli Allegati A e D.
- [ ] **Commenti e Approvazioni su Righe Allegati**:
  - Estendere `CommentThread` a `target_type = 'annex'` in `AnnexWorkspace.tsx`.
