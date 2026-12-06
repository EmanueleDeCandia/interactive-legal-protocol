import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { ARCHETYPE_SPECS, PARTIES, PROTOCOL_SECTIONS } from '../data/protocolV4';
import { GuidanceArchetype, GuidancePriority, PartyId } from '../types/protocol';

interface AddSlotModalProps {
  open: boolean;
  defaultSectionId?: string;
  activeParty: PartyId;
  onClose: () => void;
  onCreate: (payload: {
    anchorSectionId: string;
    archetype: GuidanceArchetype;
    priority: GuidancePriority;
    title: string;
    subtitle: string;
    description: string;
    legalBasis: string[];
    draftContent: string;
  }) => void;
}

const SELECTABLE_ARCHETYPES: GuidanceArchetype[] = ['gap', 'alert', 'tax_reg', 'field'];

export const AddSlotModal: React.FC<AddSlotModalProps> = ({
  open,
  defaultSectionId,
  activeParty,
  onClose,
  onCreate,
}) => {
  const [sectionId, setSectionId] = useState(
    defaultSectionId && PROTOCOL_SECTIONS.some((s) => s.id === defaultSectionId)
      ? defaultSectionId
      : 'art-1'
  );
  const [archetype, setArchetype] = useState<GuidanceArchetype>('gap');
  const [priority, setPriority] = useState<GuidancePriority>('media');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [legalBasisRaw, setLegalBasisRaw] = useState('');
  const [draftContent, setDraftContent] = useState('');

  React.useEffect(() => {
    if (open && defaultSectionId && PROTOCOL_SECTIONS.some((s) => s.id === defaultSectionId)) {
      setSectionId(defaultSectionId);
    }
  }, [open, defaultSectionId]);

  if (!open) return null;

  const party = PARTIES[activeParty];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const refs = legalBasisRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onCreate({
      anchorSectionId: sectionId,
      archetype,
      priority,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Nota di perfezionamento aggiunta durante la co-redazione.',
      description:
        description.trim() ||
        `Spazio operativo aperto da ${party.fullName} per raccogliere proposte e perfezionamenti delle Parti.`,
      legalBasis: refs,
      draftContent: draftContent.trim(),
    });
    setTitle('');
    setSubtitle('');
    setDescription('');
    setLegalBasisRaw('');
    setDraftContent('');
    onClose();
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#141413]/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[560px] rounded-[6px] border border-[#E5E3DA] bg-[#FBFBF9] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E5E3DA] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10.5px] font-semibold text-white"
              style={{ backgroundColor: party.color }}
            >
              {party.monogram}
            </span>
            <div>
              <h2 className="text-[14.5px] font-semibold text-[#141413]">
                Nuovo spazio vuoto di perfezionamento
              </h2>
              <p className="text-[11px] text-[#7C7A70]">
                Aggiunto da {party.shortName} · Separato dal testo canonico V4
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#57564F] hover:bg-[#F4F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[78vh] overflow-y-auto p-5 space-y-4 text-[12.5px]">
          {/* Archetype Selector */}
          <div>
            <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Tipologia nota (DESIGN.md)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SELECTABLE_ARCHETYPES.map((key) => {
                const spec = ARCHETYPE_SPECS[key];
                const selected = archetype === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setArchetype(key)}
                    className={`rounded-[4px] border p-2.5 text-left transition-all ${
                      selected
                        ? 'ring-2 ring-[#141413]/80 bg-white border-transparent'
                        : `${spec.outerBorder} bg-white/70 hover:bg-white`
                    }`}
                  >
                    <span
                      className={`inline-block rounded border px-1.5 py-[1px] font-mono text-[9px] font-semibold ${spec.badgeStyle}`}
                    >
                      {spec.code}
                    </span>
                    <div className="mt-1 text-[11.5px] font-semibold text-[#141413]">
                      {spec.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Anchor section + Priority */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
                Posiziona sotto
              </label>
              <select
                value={sectionId}
                onChange={(e) => setSectionId(e.target.value)}
                className="w-full rounded border border-[#D5D2C6] bg-white px-2.5 py-2 text-[12.5px] text-[#141413] outline-none focus:border-[#141413]"
              >
                {PROTOCOL_SECTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} — {s.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
                Priorità
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as GuidancePriority)}
                className="w-full rounded border border-[#D5D2C6] bg-white px-2.5 py-2 text-[12.5px] text-[#141413] outline-none focus:border-[#141413]"
              >
                <option value="critica">Critica</option>
                <option value="alta">Alta</option>
                <option value="media">Media</option>
              </select>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Titolo dello spazio *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Es. Copertura assicurativa Eventi Spettacolo e manleva..."
              className="w-full rounded border border-[#D5D2C6] bg-white px-3 py-2 text-[13px] outline-none focus:border-[#141413]"
            />
          </div>

          {/* Subtitle */}
          <div>
            <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Sintesi breve (1 riga)
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Es. Definire ripartizione responsabilità RC verso pubblico e operatori."
              className="w-full rounded border border-[#D5D2C6] bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#141413]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Nota / Descrizione guida per le Parti
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Spiega perché occorre perfezionare questo punto e quali scelte devono condividere Startup, Unione e Regione..."
              className="w-full rounded border border-[#D5D2C6] bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#141413]"
            />
          </div>

          {/* Legal refs */}
          <div>
            <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Riferimenti normativi (separati da virgola, opzionale)
            </label>
            <input
              type="text"
              value={legalBasisRaw}
              onChange={(e) => setLegalBasisRaw(e.target.value)}
              placeholder="Es. C.c. art. 2043, D.Lgs. 36/2023 art. 117"
              className="w-full rounded border border-[#D5D2C6] bg-white px-3 py-2 font-mono text-[11.5px] outline-none focus:border-[#141413]"
            />
          </div>

          {/* Optional initial draft (defaults blank!) */}
          <div>
            <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
              Bozza iniziale (lascia vuoto per creare uno spazio da compilare)
            </label>
            <textarea
              rows={2}
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              placeholder="Opzionale — lascia vuoto per aprire uno spazio in bianco..."
              className="w-full rounded border border-dashed border-[#B9B5A6] bg-white bg-draft-dots px-3 py-2 font-treaty text-[14px] outline-none focus:border-[#141413]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#ECEAE2] pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-[#D5D2C6] bg-white px-3.5 py-2 text-[12px] font-medium text-[#57564F] hover:bg-[#F4F3EE]"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded px-4 py-2 text-[12px] font-medium text-white"
              style={{ backgroundColor: party.color }}
            >
              <Plus className="h-3.5 w-3.5" /> Crea spazio guida
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
