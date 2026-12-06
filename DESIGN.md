# DESIGN.md — Lavagna Editoriale Minimalista (`Protocollo_dIntesa_Pilota_SharedValue_V4`)

## 1. Principio dei Due Piani
Il sistema visivo separa in modo inequivocabile due strati documentali:

| Proprietà | Piano A · Skill Originaria V4 (Testo Canonico) | Piano B · Guida Operativa & Spazi Vuoti |
| --- | --- | --- |
| **Superficie** | `#FFFFFF` (carta pura) | Tinte pergamena attenuate (`#FCF5F5`, `#FBF7F0`, `#F2F6FB`, `#F2F6F3`, `#F4F3EE`) |
| **Bordo** | `1px solid #E5E3DA` (2.5px top `#141413` per clausole vincolanti) | Bordo perimetrale `dashed` o `dotted` + barra sinistra semantica |
| **Tipografia** | `Newsreader` (optical serif) — `17–17.5px`, interlinea `1.76` | `Inter` (sans-serif funzionale) + `JetBrains Mono` (codici e norme) |
| **Allineamento** | Colonna principale piena | Rientro `+24px` collegato da filo verticale tratteggiato |
| **Stato** | Immutabile; modificabile solo tramite redline tracciato e reversibile | Spazio vuoto editabile (`bg-draft-dots`) con promozione opzionale nel testo |

## 2. Tassonomia dei 5 Archetipi di Nota
1. **`ALERT` — Antinomia / Rischio Critico** (`#9E2A2B`, barra sinistra solida `3px`, frame tratteggiato)
2. **`GAP` — Lacuna / Clausola Mancante** (`#9A5B13`, barra sinistra tratteggiata `3px`, frame tratteggiato)
3. **`FIELD` — Campo Aperto `[•]`** (`#1D4E89`, barra sinistra solida `3px`, frame puntinato, sincronizzazione inline in tempo reale)
4. **`TAX / REG` — Profilo Fiscale, GDPR o Regolatorio** (`#3E5A47`, barra sinistra doppia `4px double`, frame tratteggiato)
5. **`ANNEX` — Scheda Allegato Operativo** (`#4B4A44`, barra sinistra solida `3px`, pattern griglia tecnica per Allegati A–D)

## 3. Identità Cromatica delle Parti (Attribuzione & Consenso)
- **Startup** (`S`): `#5B4B8A` (Indigo istituzionale) · tinta `#F3F1F8`
- **Unione Montana dei Monti Azzurri** (`U`): `#1F6B5C` (Verde pino montano) · tinta `#EDF5F3`
- **Regione Marche** (`R`): `#1D4E89` (Cobalto civico) · tinta `#EEF3F9`

## 4. Interazioni & Modalità
- **Lavagna**: testo canonico V4 + spazi vuoti guida + strumenti micro-interattivi (Simulatore Benchmark, Checklist Open-House UE, Mappa Stage-Gate).
- **Testo Puro**: visualizzazione continua e stampabile con campi `[•]` compilati, redline e integrazioni promosse.
- **Audit & Gap**: matrice filtrabile di tutti gli spazi aperti, priorità critiche e Allegati A–D.
- **Redline Inline & Consenso 3/3**: diff word-level reversibile con votazione tri-partito (`S` · `U` · `R`).
