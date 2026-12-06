import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  FilePlus2,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  Table2,
  TextCursorInput,
  Trash2,
  Wand2,
} from 'lucide-react';
import {
  ARCHETYPE_SPECS,
  PARTIES,
  PARTY_ORDER,
  PLACEHOLDER_DEFS,
  STATUS_META,
} from '../data/protocolV4';
import {
  GuidanceArchetype,
  GuidanceSlot,
  PartyId,
  SlotStatus,
} from '../types/protocol';
import { formatTimeIT } from '../utils/diff';
import { countOpenComments } from '../utils/protocolHelpers';
import { CommentThread } from './CommentThread';

interface GuidanceSlotCardProps {
  slot: GuidanceSlot;
  activeParty: PartyId;
  defaultExpanded?: boolean;
  forceExpanded?: boolean | null;
  placeholders: Record<string, { value: string; updatedBy?: PartyId; updatedAt?: string }>;
  onUpdateSlotDraft: (slotId: string, draftTitle: string, draftContent: string, status?: SlotStatus) => void;
  onUpdateSlotStatus: (slotId: string, status: SlotStatus) => void;
  onToggleSlotApproval: (slotId: string) => void;
  onTogglePromoteSlot: (slotId: string) => void;
  onAddSlotComment: (slotId: string, text: string, parentId?: string) => void;
  onToggleResolveSlotComment: (slotId: string, commentId: string) => void;
  onUpdatePlaceholder: (placeholderId: string, value: string) => void;
  onDeleteCustomSlot?: (slotId: string) => void;
  sectionCodeLabel?: string; // Displayed in Audit mode
  onJumpToSection?: (sectionId: string) => void;
}

const ARCHETYPE_ICONS: Record<GuidanceArchetype, React.FC<{ className?: string; strokeWidth?: number }>> = {
  alert: AlertTriangle,
  gap: FilePlus2,
  field: TextCursorInput,
  tax_reg: ShieldCheck,
  annex: Table2,
};

const PRIORITY_BADGE: Record<GuidanceSlot['priority'], { label: string; cls: string }> = {
  critica: {
    label: 'Priorità Critica',
    cls: 'text-[#8E2526] bg-[#F8E7E7]/80 border-[#E4C2C2]',
  },
  alta: {
    label: 'Priorità Alta',
    cls: 'text-[#854D0E] bg-[#F6ECDA]/80 border-[#E4CFA8]',
  },
  media: {
    label: 'Priorità Media',
    cls: 'text-[#57564F] bg-[#ECEAE2]/80 border-[#D5D2C6]',
  },
};

export const GuidanceSlotCard: React.FC<GuidanceSlotCardProps> = ({
  slot,
  activeParty,
  defaultExpanded = false,
  forceExpanded = null,
  placeholders,
  onUpdateSlotDraft,
  onUpdateSlotStatus,
  onToggleSlotApproval,
  onTogglePromoteSlot,
  onAddSlotComment,
  onToggleResolveSlotComment,
  onUpdatePlaceholder,
  onDeleteCustomSlot,
  sectionCodeLabel,
  onJumpToSection,
}) => {
  const spec = ARCHETYPE_SPECS[slot.archetype];
  const Icon = ARCHETYPE_ICONS[slot.archetype];
  const statusInfo = STATUS_META[slot.status];
  const priorityInfo = PRIORITY_BADGE[slot.priority];

  // Expand automatically if forced, field slot, custom slot, explicit expand, or already has draft
  const [expanded, setExpanded] = useState<boolean>(
    forceExpanded !== null
      ? forceExpanded
      : defaultExpanded ||
          Boolean(slot.isCustom) ||
          slot.archetype === 'field' ||
          slot.draftContent.trim().length > 0
  );
  const [showQuestions, setShowQuestions] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [localTitle, setLocalTitle] = useState(slot.draftTitle ?? '');
  const [localDraft, setLocalDraft] = useState(slot.draftContent);
  const [isDirty, setIsDirty] = useState(false);
  const openCommentsCount = countOpenComments(slot.comments);

  // Keep synced when external state changes (e.g., reset / import)
  React.useEffect(() => {
    setLocalTitle(slot.draftTitle ?? '');
    setLocalDraft(slot.draftContent);
    setIsDirty(false);
  }, [slot.draftContent, slot.draftTitle]);

  const hasContent = slot.draftContent.trim().length > 0;
  const approvalsCount = PARTY_ORDER.filter((p) => slot.approvals[p]).length;
  const isConsensus = approvalsCount === 3;

  const commitDraft = (overrideContent?: string, overrideTitle?: string, nextStatus?: SlotStatus) => {
    const content = overrideContent !== undefined ? overrideContent : localDraft;
    const title = overrideTitle !== undefined ? overrideTitle : localTitle;
    const resolvedStatus: SlotStatus =
      nextStatus ||
      (content.trim().length > 0
        ? slot.status === 'vuoto'
          ? 'bozza'
          : slot.status
        : 'vuoto');
    onUpdateSlotDraft(slot.id, title, content, resolvedStatus);
    setIsDirty(false);
  };

  const applySuggestedTemplate = () => {
    if (!slot.suggestedDraft) return;
    setLocalDraft(slot.suggestedDraft);
    commitDraft(slot.suggestedDraft, localTitle || slot.title, 'bozza');
  };

  return (
    <div
      className={`no-print group relative ml-0 sm:ml-6 rounded-[4px] font-sans transition-all ${spec.outerBorder} ${spec.borderClass}`}
      style={{ backgroundColor: spec.softBg }}
    >
      {/* Subtle connector notch on desktop to visually separate from canonical card above */}
      <div
        className="hidden sm:block absolute -left-6 top-6 h-[1px] w-6 border-t border-dashed border-[#C9C6B9]"
        aria-hidden="true"
      />

      {/* Compact Header — Always Visible */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setExpanded((e) => !e)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExpanded((prev) => !prev);
          }
        }}
        className="flex cursor-pointer flex-col gap-2 px-4 py-3.5 sm:px-5"
      >
        {/* Top Micro Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {sectionCodeLabel && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onJumpToSection) onJumpToSection(slot.anchorSectionId);
                }}
                className="inline-flex items-center gap-0.5 rounded-[3px] border border-[#D5D2C6] bg-white px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#141413] hover:border-[#141413]"
              >
                {sectionCodeLabel}
                <ArrowUpRight className="h-2.5 w-2.5" />
              </button>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-[3px] border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.05em] ${spec.badgeStyle}`}
            >
              <Icon className="h-3 w-3" strokeWidth={1.9} />
              {slot.code} · {spec.shortLabel.toUpperCase()}
            </span>
            <span
              className={`rounded-[3px] border px-1.5 py-0.5 font-mono text-[9px] font-medium ${priorityInfo.cls}`}
            >
              {priorityInfo.label}
            </span>
            <span className="hidden md:inline font-mono text-[9px] uppercase tracking-[0.07em] text-[#8A887E]">
              · Guida operativa esterna a V4
            </span>
            {slot.isCustom && slot.createdBy && (
              <span
                className="rounded-[3px] px-1.5 py-0.5 font-mono text-[9px] font-medium text-white"
                style={{ backgroundColor: PARTIES[slot.createdBy].color }}
              >
                Aggiunto da {PARTIES[slot.createdBy].label}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Quick status pill */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium ${statusInfo.chipClass}`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: statusInfo.dotColor }}
              />
              {statusInfo.label}
            </span>

            {openCommentsCount > 0 && (
              <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#66645C]">
                <MessageSquare className="h-3 w-3" /> {openCommentsCount}
              </span>
            )}

            <span className="rounded p-0.5 text-[#66645C] transition-colors group-hover:bg-black/5">
              {expanded ? (
                <ChevronUp className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <ChevronDown className="h-4 w-4" strokeWidth={1.6} />
              )}
            </span>
          </div>
        </div>

        {/* Distinct Title & Concise Subtitle */}
        <div className="flex flex-col gap-0.5 pr-4">
          <h3 className="text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-[#141413]">
            {slot.title}
          </h3>
          <p className="text-[12.5px] leading-relaxed text-[#57564F]">{slot.subtitle}</p>
        </div>

        {/* Collapsed Preview if Draft Exists */}
        {!expanded && hasContent && (
          <div className="mt-1 rounded border border-dashed border-[#C9C6B9] bg-white/80 px-3 py-1.5 text-[12px] text-[#2D2C28] line-clamp-1">
            <span className="mr-1.5 font-mono text-[9.5px] font-semibold uppercase text-[#1F6B5C]">
              Bozza:
            </span>
            {slot.draftContent}
          </div>
        )}
      </div>

      {/* Expanded Operational Brief & Blank Drafting Space */}
      {expanded && (
        <div className="border-t border-dashed border-[#D8D5C9]/90 px-4 pb-4 pt-3.5 sm:px-5 space-y-4">
          {/* Juridical Note Description */}
          <div className="rounded-[3px] border border-[#E5E3DA]/80 bg-white/75 px-3.5 py-3">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em]"
                style={{ color: spec.accent }}
              >
                Nota del Giurista · Analisi Operativa
              </span>
              {slot.ownerSuggestion.length > 0 && (
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[9px] text-[#8A887E]">Lead suggerito:</span>
                  {slot.ownerSuggestion.map((pid) => (
                    <span
                      key={pid}
                      className="rounded px-1.5 py-[1px] font-mono text-[9px] font-semibold"
                      style={{
                        backgroundColor: PARTIES[pid].softBg,
                        color: PARTIES[pid].color,
                      }}
                    >
                      {PARTIES[pid].label}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <p className="whitespace-pre-line text-[12.5px] leading-[1.68] text-[#3A3934]">
              {slot.description}
            </p>

            {/* Legal Basis Pills */}
            {slot.legalBasis.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#F0EEE7] pt-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#8A887E]">
                  Riferimenti:
                </span>
                {slot.legalBasis.map((ref, i) => (
                  <span
                    key={i}
                    className="rounded border border-[#E5E3DA] bg-[#FBFBF9] px-1.5 py-[1px] font-mono text-[9.5px] text-[#4D4C45]"
                  >
                    {ref}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Guiding Questions Accordion */}
          {slot.guidingQuestions.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() => setShowQuestions((q) => !q)}
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-[#4D4C45] hover:text-[#141413]"
              >
                <HelpCircle className="h-3.5 w-3.5" style={{ color: spec.accent }} />
                {showQuestions ? 'Nascondi' : 'Mostra'} domande guida per le Parti (
                {slot.guidingQuestions.length})
              </button>
              {showQuestions && (
                <ul className="mt-2 space-y-1.5 rounded border border-dashed border-[#D5D2C6] bg-white/60 px-3.5 py-2.5 text-[12px] text-[#3A3934]">
                  {slot.guidingQuestions.map((q, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-0.5 font-mono text-[10px] font-semibold"
                        style={{ color: spec.accent }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{q}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Live Synced [•] Placeholder Inputs (for FIELD slots) */}
          {slot.linkedPlaceholderIds && slot.linkedPlaceholderIds.length > 0 && (
            <div className="space-y-2.5 rounded-[4px] border border-dotted border-[#8CB0D8] bg-white p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D4E89]">
                  Campi [•] sincronizzati con il testo ufficiale V4
                </span>
                <span className="font-mono text-[9.5px] text-[#7C7A70]">
                  Aggiornamento in tempo reale
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {slot.linkedPlaceholderIds.map((pid) => {
                  const def = PLACEHOLDER_DEFS[pid];
                  if (!def) return null;
                  const entry = placeholders[pid];
                  const val = entry?.value || '';
                  return (
                    <div
                      key={pid}
                      className="rounded border border-[#D8E4F2] bg-[#F8FBFF] p-2.5"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <label
                          htmlFor={`ph-${pid}`}
                          className="text-[11.5px] font-semibold text-[#143A68]"
                        >
                          {def.label}
                        </label>
                        {!val && (
                          <button
                            type="button"
                            onClick={() => onUpdatePlaceholder(pid, def.suggestedValue)}
                            className="shrink-0 font-mono text-[9.5px] text-[#1D4E89] underline hover:text-[#0F2C50]"
                          >
                            Usa: {def.suggestedValue.length > 18 ? 'proposta' : def.suggestedValue}
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          id={`ph-${pid}`}
                          type="text"
                          value={val}
                          onChange={(e) => onUpdatePlaceholder(pid, e.target.value)}
                          placeholder={`[•] es. ${def.suggestedValue}`}
                          className="w-full rounded border border-[#C1D4EB] bg-white px-2.5 py-1.5 font-mono text-[12px] text-[#141413] outline-none placeholder:text-[#98AFC9] focus:border-[#1D4E89]"
                        />
                        {def.unit && (
                          <span className="shrink-0 font-mono text-[11px] text-[#57564F]">
                            {def.unit}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[10.5px] leading-snug text-[#57564F]">
                        {def.helperNote}
                      </p>
                      {entry?.updatedBy && val && (
                        <div className="mt-1 font-mono text-[9px] text-[#66645C]">
                          Compilato da{' '}
                          <span style={{ color: PARTIES[entry.updatedBy].color }}>
                            {PARTIES[entry.updatedBy].shortName}
                          </span>
                          {entry.updatedAt ? ` · ${formatTimeIT(entry.updatedAt)}` : ''}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* THE EMPTY DRAFTING SPACE ("Spazio Vuoto per le Parti") */}
          <div
            className={`rounded-[4px] border border-dashed p-3.5 transition-colors ${
              localDraft.trim().length === 0
                ? 'bg-draft-dots border-[#B9B5A6] bg-white/85'
                : 'border-[#8D8A7D] bg-white shadow-[inset_0_1px_2px_rgba(20,20,19,0.03)]'
            }`}
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4D4C45]">
                  {localDraft.trim().length === 0
                    ? '◻ Spazio vuoto per perfezionamento delle Parti'
                    : '◼ Bozza redatta dalle Parti'}
                </span>
                {slot.lastEditedBy && hasContent && (
                  <span className="font-mono text-[9.5px] text-[#7C7A70]">
                    · ult. mod.{' '}
                    <strong style={{ color: PARTIES[slot.lastEditedBy].color }}>
                      {PARTIES[slot.lastEditedBy].label}
                    </strong>{' '}
                    {slot.lastEditedAt ? formatTimeIT(slot.lastEditedAt) : ''}
                  </span>
                )}
              </div>

              {slot.suggestedDraft && localDraft.trim().length === 0 && (
                <button
                  type="button"
                  onClick={applySuggestedTemplate}
                  className="inline-flex items-center gap-1 rounded border border-[#D5D2C6] bg-white px-2 py-1 font-mono text-[10px] font-medium text-[#3A3934] shadow-2xs transition-colors hover:border-[#141413] hover:text-[#141413]"
                >
                  <Wand2 className="h-3 w-3" style={{ color: spec.accent }} />
                  Inserisci clausola suggerita
                </button>
              )}
            </div>

            {/* Editable optional custom title for the addition */}
            <input
              type="text"
              value={localTitle}
              onChange={(e) => {
                setLocalTitle(e.target.value);
                setIsDirty(true);
              }}
              onBlur={() => isDirty && commitDraft()}
              placeholder="Titolo proposta / rubrica clausola integrativa (opzionale)..."
              className="mb-2 w-full border-b border-dashed border-[#E0DDD3] bg-transparent pb-1 text-[12.5px] font-medium text-[#141413] outline-none placeholder:font-normal placeholder:text-[#9C9A90] focus:border-[#141413]"
            />

            {/* Main Blank Textarea */}
            <textarea
              value={localDraft}
              onChange={(e) => {
                setLocalDraft(e.target.value);
                setIsDirty(true);
              }}
              onBlur={() => isDirty && commitDraft()}
              rows={localDraft.trim().length > 0 ? Math.max(4, Math.ceil(localDraft.length / 88)) : 3}
              placeholder={`Scrivi qui come ${PARTIES[activeParty].shortName}: inserisci una nuova clausola, una precisazione operativa, un dato mancante o un rinvio ad allegato...`}
              className="w-full resize-y bg-transparent font-treaty text-[15.5px] leading-[1.68] text-[#141413] outline-none placeholder:font-sans placeholder:text-[12.5px] placeholder:italic placeholder:text-[#8E8C82]"
            />

            {/* Drafting Controls Footer */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0EEE7] pt-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={slot.status}
                  onChange={(e) => onUpdateSlotStatus(slot.id, e.target.value as SlotStatus)}
                  aria-label="Stato dello spazio guida"
                  className="rounded border border-[#DCD9CE] bg-[#FBFBF9] px-2 py-1 font-mono text-[10.5px] text-[#3A3934] outline-none focus:border-[#141413]"
                >
                  {Object.entries(STATUS_META).map(([k, m]) => (
                    <option key={k} value={k}>
                      Stato: {m.label}
                    </option>
                  ))}
                </select>

                {isDirty && (
                  <button
                    type="button"
                    onClick={() => commitDraft()}
                    className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-medium text-white"
                    style={{ backgroundColor: PARTIES[activeParty].color }}
                  >
                    <Check className="h-3 w-3" /> Salva bozza
                  </button>
                )}

                {hasContent && (
                  <button
                    type="button"
                    onClick={() => onTogglePromoteSlot(slot.id)}
                    className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                      slot.promotedToText
                        ? 'border-[#1F6B5C] bg-[#1F6B5C] text-white'
                        : 'border-[#1F6B5C]/45 bg-[#EDF5F3] text-[#1F6B5C] hover:bg-[#1F6B5C] hover:text-white'
                    }`}
                  >
                    {slot.promotedToText ? (
                      <>
                        <Check className="h-3 w-3" /> Integrato nel testo
                      </>
                    ) : (
                      '+ Integra nel testo'
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* Tri-Party Consensus */}
                <div className="flex items-center gap-1" title="Approva la soluzione redatta">
                  <span className="hidden sm:inline font-mono text-[9px] uppercase text-[#8A887E]">
                    Intesa:
                  </span>
                  {PARTY_ORDER.map((pid) => {
                    const pm = PARTIES[pid];
                    const approved = slot.approvals[pid];
                    const isMine = pid === activeParty;
                    return (
                      <button
                        key={pid}
                        type="button"
                        disabled={!isMine}
                        onClick={() => onToggleSlotApproval(slot.id)}
                        title={
                          isMine
                            ? approved
                              ? `Revoca consenso (${pm.shortName})`
                              : `Approva come ${pm.shortName}`
                            : `${pm.shortName}: ${approved ? 'Approvato' : 'In attesa'}`
                        }
                        className={`flex h-5 items-center gap-0.5 rounded-full border px-1.5 font-mono text-[9.5px] font-semibold transition-all ${
                          approved
                            ? 'border-transparent text-white'
                            : isMine
                            ? 'border-dashed border-[#B9B5A6] bg-white text-[#57564F] hover:border-[#141413]'
                            : 'border-[#E5E3DA] bg-[#F4F3EE] text-[#A2A096] cursor-default'
                        }`}
                        style={approved ? { backgroundColor: pm.color } : undefined}
                      >
                        {pm.monogram}
                        {approved && <Check className="h-2.5 w-2.5" strokeWidth={2.5} />}
                      </button>
                    );
                  })}
                  {isConsensus && (
                    <span className="rounded bg-[#E8F4F1] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#1F6B5C]">
                      3/3
                    </span>
                  )}
                </div>

                {/* Comment toggle */}
                <button
                  type="button"
                  onClick={() => setShowComments((c) => !c)}
                  className="inline-flex items-center gap-1 rounded border border-[#E5E3DA] bg-white px-2 py-1 font-mono text-[10px] text-[#57564F] hover:border-[#141413] hover:text-[#141413]"
                >
                  <MessageSquare className="h-3 w-3" />
                  {openCommentsCount}
                </button>

                {slot.isCustom && onDeleteCustomSlot && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomSlot(slot.id)}
                    title="Elimina spazio guida personalizzato"
                    className="rounded p-1 text-[#8E2526]/75 hover:bg-[#FCEAEA] hover:text-[#8E2526]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Slot Threaded Comments */}
          {showComments && (
            <div className="rounded border border-[#E0DDD3] bg-white/90 p-3">
              <CommentThread
                comments={slot.comments}
                activeParty={activeParty}
                title="Discussione tra le Parti"
                emptyText="Nessun commento ancora. Avvia il confronto tra Startup, Unione e Regione."
                placeholder={`Commenta come ${PARTIES[activeParty].shortName}...`}
                onAddComment={(text, parentId) => onAddSlotComment(slot.id, text, parentId)}
                onToggleResolve={(commentId) => onToggleResolveSlotComment(slot.id, commentId)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
