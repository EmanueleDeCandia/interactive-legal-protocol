import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  FilePlus2,
  Lock,
  ShieldCheck,
  Table2,
  TextCursorInput,
  X,
} from 'lucide-react';
import { ARCHETYPE_SPECS, PARTIES, PARTY_ORDER } from '../data/protocolV4';
import { GuidanceArchetype } from '../types/protocol';

interface DesignSystemDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ICONS: Record<GuidanceArchetype, React.FC<{ className?: string }>> = {
  alert: AlertTriangle,
  gap: FilePlus2,
  field: TextCursorInput,
  tax_reg: ShieldCheck,
  annex: Table2,
};

export const DesignSystemDrawer: React.FC<DesignSystemDrawerProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#141413]/35 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-[540px] flex-col border-l border-[#E5E3DA] bg-[#FBFBF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DA] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
            <div>
              <h2 className="font-mono text-[13px] font-semibold tracking-tight text-[#141413]">
                DESIGN.md — Grammatica Visiva Minimalista
              </h2>
              <p className="text-[11px] text-[#7C7A70]">
                Separazione rigorosa tra Skill Originaria V4 e Guida Operativa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#57564F] hover:bg-[#F4F3EE] hover:text-[#141413]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Spec Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7 text-[12.5px] leading-relaxed text-[#3A3934]">
          {/* Section 1: Two Planes Rule */}
          <section>
            <h3 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C7A70]">
              01 · Principio dei Due Piani (Immutabilità vs Bozza)
            </h3>
            <p className="mb-3 text-[#4D4C45]">
              Ogni elemento sulla lavagna appartiene in modo inequivocabile a uno di due strati:
              nessun suggerimento del giurista altera il testo originario della skill V4 senza
              un’azione esplicita delle Parti.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Specimen A: Original Skill */}
              <div className="rounded-[4px] border border-solid border-[#D9D6CA] border-t-[2.5px] border-t-[#141413] bg-white p-3.5 shadow-2xs">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#141413]" />
                  <span className="font-mono text-[9.5px] font-semibold text-[#141413]">
                    SKILL V4 · SOLIDO
                  </span>
                </div>
                <p className="font-treaty text-[14.5px] leading-snug text-[#141413]">
                  «Il Protocollo ha natura programmatica...»
                </p>
                <ul className="mt-2.5 space-y-0.5 font-mono text-[9.5px] text-[#7C7A70]">
                  <li>• Superficie: #FFFFFF carta pura</li>
                  <li>• Bordo: 1px solido continuo</li>
                  <li>• Voce: Newsreader (serif)</li>
                  <li>• Allineamento: colonna principale</li>
                </ul>
              </div>

              {/* Specimen B: Guidance Slot */}
              <div className="rounded-[4px] border border-dashed border-[#DFCCA8] border-l-[3px] border-l-[#9A5B13] bg-[#FBF7F0] p-3.5">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <span className="font-mono text-[9.5px] font-semibold text-[#854D0E]">
                    GUIDA · TRATTEGGIATO
                  </span>
                </div>
                <p className="font-sans text-[12px] font-semibold text-[#141413]">
                  Spazio vuoto di perfezionamento
                </p>
                <div className="mt-1.5 rounded border border-dashed border-[#C9C6B9] bg-white/80 bg-draft-dots px-2 py-1 text-[10px] italic text-[#8A887E]">
                  ◻ Area editabile delle Parti...
                </div>
                <ul className="mt-2 space-y-0.5 font-mono text-[9.5px] text-[#7C7A70]">
                  <li>• Superficie: tinta pergamena</li>
                  <li>• Bordo: tratteggiato / puntinato</li>
                  <li>• Voce: Inter (sans) + Mono</li>
                  <li>• Rientro: +24px con filo guida</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2: 5 Note Archetypes */}
          <section>
            <h3 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C7A70]">
              02 · Tassonomia dei 5 Archetipi di Nota
            </h3>
            <div className="space-y-2.5">
              {(Object.keys(ARCHETYPE_SPECS) as GuidanceArchetype[]).map((key) => {
                const spec = ARCHETYPE_SPECS[key];
                const Icon = ICONS[key];
                return (
                  <div
                    key={key}
                    className={`rounded-[4px] p-3 ${spec.outerBorder} ${spec.borderClass}`}
                    style={{ backgroundColor: spec.softBg }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-[3px] border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold ${spec.badgeStyle}`}
                      >
                        <Icon className="h-3 w-3" />
                        {spec.code}
                      </span>
                      <span className="font-mono text-[9.5px] text-[#7C7A70]">{spec.accent}</span>
                    </div>
                    <div className="mt-1.5 text-[12.5px] font-semibold text-[#141413]">
                      {spec.label}
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#4D4C45]">{spec.description}</p>
                    <p className="mt-1 font-mono text-[9.5px] text-[#66645C]">
                      Regola d’uso: {spec.usageRule}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Tri-Party Identity & Redlines */}
          <section>
            <h3 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C7A70]">
              03 · Identità Cromatica delle Parti & Redline
            </h3>
            <div className="space-y-2">
              {PARTY_ORDER.map((pid) => {
                const p = PARTIES[pid];
                return (
                  <div
                    key={pid}
                    className="flex items-center justify-between rounded-[4px] border bg-white px-3 py-2"
                    style={{ borderColor: p.borderColor }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10.5px] font-semibold text-white"
                        style={{ backgroundColor: p.color }}
                      >
                        {p.monogram}
                      </span>
                      <div>
                        <div className="text-[12px] font-semibold text-[#141413]">
                          {p.shortName}
                        </div>
                        <div className="text-[10.5px] text-[#7C7A70]">{p.role}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[#66645C]">{p.color}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded border border-[#E5E3DA] bg-white p-3">
              <div className="mb-1.5 font-mono text-[9.5px] uppercase tracking-wider text-[#7C7A70]">
                Esempio diff redline inline
              </div>
              <p className="font-treaty text-[14.5px] text-[#141413]">
                Il Protocollo ha durata di{' '}
                <del className="diff-del">dodici mesi dalla firma</del>{' '}
                <ins className="diff-ins-regione no-underline">
                  dodici mesi dall’avvio della Fase 1
                </ins>
                .
              </p>
            </div>
          </section>

          {/* Section 4: Typography & Micro-Badges */}
          <section>
            <h3 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C7A70]">
              04 · Gerarchia Tipografica & Marcatori
            </h3>
            <div className="space-y-2 rounded border border-[#E5E3DA] bg-white p-3.5">
              <div className="flex items-baseline justify-between border-b border-[#F0EEE7] pb-2">
                <span className="font-treaty text-[18px] font-semibold">Newsreader Serif</span>
                <span className="font-mono text-[10px] text-[#7C7A70]">Testo giuridico V4</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F0EEE7] pb-2">
                <span className="font-sans text-[14px] font-semibold">Inter Sans-Serif</span>
                <span className="font-mono text-[10px] text-[#7C7A70]">UI & Guida operativa</span>
              </div>
              <div className="flex items-baseline justify-between pb-1">
                <span className="font-mono text-[12px] font-medium">JetBrains Mono</span>
                <span className="font-mono text-[10px] text-[#7C7A70]">Codici, norme & [•]</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 border-t border-[#F0EEE7] pt-2.5">
                <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#141413] px-2 py-0.5 font-mono text-[9.5px] text-white">
                  <Lock className="h-2.5 w-2.5" /> CLAUSOLA VINCOLANTE
                </span>
                <span className="rounded border border-dotted border-[#1D4E89] bg-[#F2F6FB] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1D4E89]">
                  [•]
                </span>
                <span className="rounded bg-[#E8F4F1] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#1F6B5C]">
                  INTESA 3/3
                </span>
              </div>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};
