import React from 'react';
import { Lock, Plus, X } from 'lucide-react';
import { PLACEHOLDER_DEFS, PROTOCOL_SECTIONS } from '../data/protocolV4';
import { ClauseEdit, GuidanceSlot } from '../types/protocol';

export type IndexFilter = 'all' | 'binding' | 'critical' | 'edited';

interface IndexRailProps {
  activeSectionId: string;
  filter: IndexFilter;
  onChangeFilter: (f: IndexFilter) => void;
  edits: Record<string, ClauseEdit[]>;
  slots: GuidanceSlot[];
  placeholders: Record<string, { value: string }>;
  onSelectSection: (sectionId: string) => void;
  onAddSlot: (sectionId?: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  completionStats: {
    percent: number;
    filledFields: number;
    totalFields: number;
    draftedSlots: number;
    totalSlots: number;
    consensusCount: number;
    redlineCount: number;
  };
}

export const IndexRail: React.FC<IndexRailProps> = ({
  activeSectionId,
  filter,
  onChangeFilter,
  edits,
  slots,
  placeholders,
  onSelectSection,
  onAddSlot,
  mobileOpen,
  onCloseMobile,
  completionStats,
}) => {
  const getSectionSignals = (sectionId: string) => {
    const sec = PROTOCOL_SECTIONS.find((s) => s.id === sectionId);
    const hasEdit = sec ? sec.items.some((it) => (edits[it.id]?.length ?? 0) > 0) : false;
    const secSlots = slots.filter((s) => s.anchorSectionId === sectionId);
    const hasOpenAlert = secSlots.some(
      (s) => s.archetype === 'alert' && s.status !== 'integrato' && s.status !== 'archiviato'
    );
    const hasOpenSlot = secSlots.some((s) => s.status === 'vuoto' || s.status === 'discussione');
    const hasOpenField = Object.values(PLACEHOLDER_DEFS).some(
      (p) => p.sectionId === sectionId && !placeholders[p.id]?.value?.trim()
    );
    return { hasEdit, hasOpenAlert, hasOpenSlot, hasOpenField, slotCount: secSlots.length };
  };

  const navItems = [
    ...PROTOCOL_SECTIONS.map((s) => ({
      id: s.id,
      code: s.code,
      label: s.shortTitle,
      binding: s.binding,
      group: s.group,
    })),
    {
      id: 'allegati',
      code: 'ALL. A–D',
      label: 'Schede Allegati',
      binding: false,
      group: 'allegati' as const,
    },
    {
      id: 'firma',
      code: 'FIRMA',
      label: 'Sottoscrizione digitale',
      binding: false,
      group: 'firma' as const,
    },
  ];

  const visibleNavItems = navItems.filter((item) => {
    if (filter === 'all') return true;
    const sig = getSectionSignals(item.id);
    if (filter === 'binding') return Boolean(item.binding);
    if (filter === 'critical') return sig.hasOpenAlert || sig.hasOpenField;
    if (filter === 'edited') {
      const slotEdited = slots.some(
        (s) => s.anchorSectionId === item.id && s.draftContent.trim().length > 0
      );
      return sig.hasEdit || slotEdited;
    }
    return true;
  });

  const content = (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-col min-h-0">
        {/* Progress card */}
        <div className="border-b border-[#E5E3DA] px-4 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#7C7A70]">
              Maturazione V4 → V5
            </span>
            <span className="font-mono text-[12px] font-semibold text-[#141413]">
              {completionStats.percent}%
            </span>
          </div>
          <div className="mt-2 h-[4px] w-full overflow-hidden rounded-full bg-[#EAE8DF]">
            <div
              className="h-full rounded-full bg-[#141413] transition-all duration-500"
              style={{ width: `${Math.max(completionStats.percent, 2)}%` }}
            />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded border border-[#EAE8DF] bg-white px-1.5 py-1">
              <div className="font-mono text-[11px] font-semibold text-[#1D4E89]">
                {completionStats.filledFields}/{completionStats.totalFields}
              </div>
              <div className="text-[9.5px] text-[#7C7A70]">Campi [•]</div>
            </div>
            <div className="rounded border border-[#EAE8DF] bg-white px-1.5 py-1">
              <div className="font-mono text-[11px] font-semibold text-[#9A5B13]">
                {completionStats.draftedSlots}/{completionStats.totalSlots}
              </div>
              <div className="text-[9.5px] text-[#7C7A70]">Spazi guida</div>
            </div>
            <div className="rounded border border-[#EAE8DF] bg-white px-1.5 py-1">
              <div className="font-mono text-[11px] font-semibold text-[#1F6B5C]">
                {completionStats.consensusCount}
              </div>
              <div className="text-[9.5px] text-[#7C7A70]">Intese 3/3</div>
            </div>
          </div>

          {/* Minimalist Filter Pills */}
          <div className="mt-3 flex flex-wrap gap-1">
            {(
              [
                { id: 'all', label: 'Tutti' },
                { id: 'binding', label: 'Vincolanti' },
                { id: 'critical', label: 'Critici / [•]' },
                { id: 'edited', label: 'Modificati' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChangeFilter(f.id)}
                className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                  filter === f.id
                    ? 'bg-[#141413] text-white'
                    : 'bg-[#F1F0EA] text-[#66645C] hover:bg-[#E7E5DC] hover:text-[#141413]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Index Spine */}
        <div className="flex-1 overflow-y-auto px-2.5 py-3">
          {visibleNavItems.length === 0 ? (
            <p className="px-2 py-6 text-center text-[11.5px] text-[#8A887E]">
              Nessuna sezione corrisponde al filtro attivo.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {visibleNavItems.map((item) => {
                const isActive = activeSectionId === item.id;
                const sig = getSectionSignals(item.id);
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectSection(item.id);
                        onCloseMobile();
                      }}
                      className={`group flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${
                        isActive
                          ? 'bg-white font-medium text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.04)] ring-1 ring-[#E5E3DA]'
                          : 'text-[#57564F] hover:bg-[#F3F2EC] hover:text-[#141413]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-[54px] shrink-0 font-mono text-[9.5px] tracking-tight ${
                            isActive ? 'text-[#141413] font-semibold' : 'text-[#8A887E]'
                          }`}
                        >
                          {item.code}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        {item.binding && (
                          <span title="Clausola vincolante">
                            <Lock className="h-2.5 w-2.5 text-[#141413]/55" strokeWidth={2} />
                          </span>
                        )}
                        {sig.hasEdit && (
                          <span
                            title="Modifica redline proposta"
                            className="h-1.5 w-1.5 rounded-full bg-[#5B4B8A]"
                          />
                        )}
                        {sig.hasOpenAlert && (
                          <span
                            title="Rischio / Antinomia critica aperta"
                            className="h-1.5 w-1.5 rounded-full bg-[#9E2A2B]"
                          />
                        )}
                        {sig.hasOpenField && (
                          <span
                            title="Campo [•] da compilare"
                            className="h-1.5 w-1.5 rounded-full border border-[#1D4E89] bg-[#E5EEF9]"
                          />
                        )}
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Footer micro-legend + Add Slot button */}
      <div className="border-t border-[#E5E3DA] bg-[#F8F7F3] px-3.5 py-3">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#7C7A70]">
          <span className="inline-flex items-center gap-1">
            <Lock className="h-2.5 w-2.5 text-[#141413]/60" /> Vincolante
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9E2A2B]" /> Critico
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full border border-[#1D4E89] bg-[#E5EEF9]" /> [•]
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5B4B8A]" /> Redline
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            onAddSlot(activeSectionId);
            onCloseMobile();
          }}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-[#B9B5A6] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#3A3934] transition-colors hover:border-[#141413] hover:text-[#141413]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
          Nuovo spazio guida
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sticky spine */}
      <aside className="no-print hidden lg:block w-[272px] shrink-0 border-r border-[#E5E3DA] bg-[#FBFBF9]">
        <div className="sticky top-[60px] h-[calc(100vh-60px)]">{content}</div>
      </aside>

      {/* Mobile slide-over */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#141413]/30 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative flex h-full w-[290px] max-w-[85vw] flex-col border-r border-[#E5E3DA] bg-[#FBFBF9] shadow-xl">
            <div className="flex h-[52px] items-center justify-between border-b border-[#E5E3DA] px-4">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
                Indice del Protocollo
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded p-1 text-[#57564F] hover:bg-[#ECEAE2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{content}</div>
          </aside>
        </div>
      )}
    </>
  );
};
