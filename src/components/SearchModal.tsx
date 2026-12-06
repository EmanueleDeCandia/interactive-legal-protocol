import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ARCHETYPE_SPECS, PROTOCOL_SECTIONS } from '../data/protocolV4';
import { GuidanceSlot } from '../types/protocol';

interface SearchModalProps {
  open: boolean;
  slots: GuidanceSlot[];
  onClose: () => void;
  onJumpToSection: (sectionId: string, switchToBoard?: boolean) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  slots,
  onClose,
  onJumpToSection,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        sections: PROTOCOL_SECTIONS.slice(0, 6),
        slots: slots.filter((s) => s.priority === 'critica'),
      };
    }

    const secMatches = PROTOCOL_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.items.some(
          (i) =>
            i.originalText.toLowerCase().includes(q) ||
            (i.term && i.term.toLowerCase().includes(q))
        )
    );

    const slotMatches = slots.filter(
      (sl) =>
        sl.title.toLowerCase().includes(q) ||
        sl.subtitle.toLowerCase().includes(q) ||
        sl.description.toLowerCase().includes(q) ||
        sl.code.toLowerCase().includes(q) ||
        sl.legalBasis.some((r) => r.toLowerCase().includes(q)) ||
        sl.draftContent.toLowerCase().includes(q)
    );

    return { sections: secMatches.slice(0, 8), slots: slotMatches.slice(0, 8) };
  }, [query, slots]);

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-[#141413]/35 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[580px] overflow-hidden rounded-[6px] border border-[#D9D6CA] bg-[#FBFBF9] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[#E5E3DA] bg-white px-4 py-3">
          <Search className="h-4 w-4 text-[#7C7A70]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca clausola, norma o nota (es. FNLC, parity rate, TUIR, TAR, CIG, [•])..."
            className="flex-1 bg-transparent text-[13.5px] text-[#141413] outline-none placeholder:text-[#9C9A90]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#7C7A70] hover:bg-[#F4F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3 space-y-4">
          {/* Canonical V4 hits */}
          {results.sections.length > 0 && (
            <div>
              <div className="mb-1.5 px-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#7C7A70]">
                {query ? 'Articoli Skill V4' : 'Accesso rapido · Skill V4'}
              </div>
              <div className="space-y-0.5">
                {results.sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onJumpToSection(s.id, false);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-2 rounded px-2.5 py-2 text-left text-[12.5px] hover:bg-white hover:ring-1 hover:ring-[#E5E3DA]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-16 shrink-0 font-mono text-[10px] font-semibold text-[#57564F]">
                        {s.code}
                      </span>
                      <span className="truncate font-treaty text-[14.5px] text-[#141413]">
                        {s.title}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#A2A096]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Jurist slots hits */}
          {results.slots.length > 0 && (
            <div>
              <div className="mb-1.5 px-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#7C7A70]">
                {query ? 'Spazi Guida & Note Giuridiche' : 'Priorità Critiche da Risolvere'}
              </div>
              <div className="space-y-1">
                {results.slots.map((sl) => {
                  const spec = ARCHETYPE_SPECS[sl.archetype];
                  return (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => {
                        onJumpToSection(sl.anchorSectionId, true);
                        onClose();
                      }}
                      className="flex w-full items-start justify-between gap-2 rounded border border-dashed border-transparent px-2.5 py-2 text-left hover:border-[#C9C6B9] hover:bg-white"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded border px-1.5 py-[0.5px] font-mono text-[9px] font-semibold ${spec.badgeStyle}`}
                          >
                            {sl.code}
                          </span>
                          <span className="truncate text-[12.5px] font-semibold text-[#141413]">
                            {sl.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-[#66645C]">{sl.subtitle}</p>
                      </div>
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A2A096]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.sections.length === 0 && results.slots.length === 0 && (
            <p className="py-8 text-center text-[12.5px] text-[#8A887E]">
              Nessun risultato per «{query}».
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
