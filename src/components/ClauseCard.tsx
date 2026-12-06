import React, { useState } from 'react';
import {
  Check,
  Eye,
  GitCompare,
  Lock,
  MessageSquare,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PARTIES, PARTY_ORDER, PLACEHOLDER_DEFS } from '../data/protocolV4';
import {
  ClauseEdit,
  ClauseItem,
  CommentEntry,
  GuidanceSlot,
  PartyId,
  ProtocolSection,
  ViewMode,
} from '../types/protocol';
import { computeWordDiff, formatTimeIT, resolvePlaceholdersText } from '../utils/diff';
import {
  countOpenComments,
  getEffectiveClauseEdit,
  hasClauseConsensus,
} from '../utils/protocolHelpers';
import { CommentThread } from './CommentThread';

interface ClauseCardProps {
  section: ProtocolSection;
  activeParty: PartyId;
  viewMode: ViewMode;
  edits: Record<string, ClauseEdit[]>;
  clauseComments: Record<string, CommentEntry[]>;
  placeholders: Record<string, { value: string; updatedBy?: PartyId; updatedAt?: string }>;
  promotedSlots: GuidanceSlot[];
  onSaveEdit: (
    itemId: string,
    proposedText: string,
    rationale: string,
    sectionCode: string,
    editId?: string
  ) => void;
  onRevertEdit: (itemId: string, sectionCode: string, editId?: string) => void;
  onToggleEditApproval: (itemId: string, editId: string, sectionCode: string) => void;
  onAddClauseComment: (
    itemId: string,
    text: string,
    sectionCode: string,
    parentId?: string
  ) => void;
  onToggleResolveClauseComment: (
    itemId: string,
    commentId: string,
    sectionCode: string
  ) => void;
  onUpdatePlaceholder: (placeholderId: string, value: string) => void;
  onAddSlotForSection: (sectionId: string) => void;
  onDemoteSlot: (slotId: string) => void;
  childrenWidget?: React.ReactNode;
}

export const ClauseCard: React.FC<ClauseCardProps> = ({
  section,
  activeParty,
  viewMode,
  edits,
  clauseComments,
  placeholders,
  promotedSlots,
  onSaveEdit,
  onRevertEdit,
  onToggleEditApproval,
  onAddClauseComment,
  onToggleResolveClauseComment,
  onUpdatePlaceholder,
  onAddSlotForSection,
  onDemoteSlot,
  childrenWidget,
}) => {
  const [editingTarget, setEditingTarget] = useState<{ itemId: string; editId?: string } | null>(
    null
  );
  const [draftText, setDraftText] = useState('');
  const [draftRationale, setDraftRationale] = useState('');
  const [displayModeByItem, setDisplayModeByItem] = useState<
    Record<string, 'diff' | 'proposed' | 'original'>
  >({});
  const [selectedRevisionByItem, setSelectedRevisionByItem] = useState<Record<string, string>>({});
  const [openCommentsItemId, setOpenCommentsItemId] = useState<string | null>(null);
  const [inlinePlaceholderId, setInlinePlaceholderId] = useState<string | null>(null);
  const [inlinePlaceholderVal, setInlinePlaceholderVal] = useState('');

  const isClean = viewMode === 'clean';
  const sectionEditCount = section.items.filter((i) => (edits[i.id]?.length ?? 0) > 0).length;

  const startEditing = (item: ClauseItem, editToUpdate?: ClauseEdit) => {
    const revisions = edits[item.id] || [];
    const baseEdit = editToUpdate || getEffectiveClauseEdit(revisions);
    setEditingTarget({ itemId: item.id, editId: editToUpdate?.id });
    setDraftText(
      baseEdit ? baseEdit.proposedText : resolvePlaceholdersText(item.originalText, placeholders)
    );
    setDraftRationale(editToUpdate ? editToUpdate.rationale : '');
  };

  const handleSave = (item: ClauseItem) => {
    const resolvedOrig = resolvePlaceholdersText(item.originalText, placeholders);
    const trimmed = draftText.trim();
    if (!trimmed || trimmed === resolvedOrig) {
      if (editingTarget?.editId) {
        onRevertEdit(item.id, section.code, editingTarget.editId);
      }
      setEditingTarget(null);
      return;
    }
    onSaveEdit(item.id, trimmed, draftRationale.trim(), section.code, editingTarget?.editId);
    setEditingTarget(null);
  };

  const renderTextWithPlaceholders = (raw: string) => {
    const parts = raw.split(/(\{\{[a-z0-9_]+\}\})/gi);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{([a-z0-9_]+)\}\}$/i);
      if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>;

      const pid = match[1];
      const def = PLACEHOLDER_DEFS[pid];
      const compiled = placeholders[pid]?.value?.trim();
      const updatedBy = placeholders[pid]?.updatedBy;
      const isEditingThis = inlinePlaceholderId === pid;

      if (isEditingThis) {
        return (
          <span
            key={idx}
            className="no-print mx-1 inline-flex items-center gap-1 rounded-md border border-[#1D4E89] bg-[#F2F6FB] px-1.5 py-0.5 align-baseline font-sans text-[12.5px] shadow-xs"
          >
            <input
              type="text"
              autoFocus
              value={inlinePlaceholderVal}
              onChange={(e) => setInlinePlaceholderVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onUpdatePlaceholder(pid, inlinePlaceholderVal);
                  setInlinePlaceholderId(null);
                } else if (e.key === 'Escape') {
                  setInlinePlaceholderId(null);
                }
              }}
              placeholder={def?.suggestedValue || 'Inserisci...'}
              className="w-36 sm:w-44 bg-transparent text-[#141413] outline-none placeholder:text-[#7C93B0]"
            />
            <button
              type="button"
              onClick={() => {
                onUpdatePlaceholder(pid, inlinePlaceholderVal);
                setInlinePlaceholderId(null);
              }}
              className="rounded bg-[#1D4E89] p-0.5 text-white hover:bg-[#163D6B]"
              title="Salva campo"
            >
              <Check className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setInlinePlaceholderId(null)}
              className="rounded p-0.5 text-[#57564F] hover:bg-[#E2EAF4]"
              title="Annulla"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        );
      }

      if (compiled) {
        return (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setInlinePlaceholderId(pid);
              setInlinePlaceholderVal(compiled);
            }}
            title={`${def?.label || 'Campo compilato'} — clicca per modificare${
              updatedBy ? ` (compilato da ${PARTIES[updatedBy].shortName})` : ''
            }`}
            className={`mx-0.5 inline rounded px-1.5 py-[1px] font-sans text-[0.9em] font-medium transition-colors ${
              isClean
                ? 'bg-transparent px-0 font-treaty text-[1em] font-medium underline decoration-[#1D4E89]/40 decoration-dotted underline-offset-4'
                : 'border border-[#B6CBE4] bg-[#EAF1FA] text-[#143A68] hover:border-[#1D4E89]'
            }`}
          >
            {compiled}
          </button>
        );
      }

      return (
        <button
          key={idx}
          type="button"
          onClick={() => {
            setInlinePlaceholderId(pid);
            setInlinePlaceholderVal('');
          }}
          title={`Campo aperto da compilare: ${def?.label || pid} (clicca per inserire)`}
          className="mx-0.5 inline-flex items-center gap-1 rounded border border-dotted border-[#1D4E89] bg-[#F2F6FB] px-1.5 py-[1px] font-mono text-[0.78em] font-semibold text-[#1D4E89] transition-all hover:bg-[#E1ECF8] hover:scale-[1.03]"
        >
          [•]
        </button>
      );
    });
  };

  const renderDiff = (originalRaw: string, edit: ClauseEdit) => {
    const resolvedOrig = resolvePlaceholdersText(originalRaw, placeholders);
    const tokens = computeWordDiff(resolvedOrig, edit.proposedText);
    const insClass =
      edit.author === 'startup'
        ? 'diff-ins-startup'
        : edit.author === 'unione'
        ? 'diff-ins-unione'
        : 'diff-ins-regione';

    return tokens.map((tok, i) => {
      if (tok.type === 'equal') return <React.Fragment key={i}>{tok.text}</React.Fragment>;
      if (tok.type === 'delete')
        return (
          <del key={i} className="diff-del">
            {tok.text}
          </del>
        );
      return (
        <ins key={i} className={`${insClass} no-underline`}>
          {tok.text}
        </ins>
      );
    });
  };

  const isHeader = section.id === 'epigrafe';

  return (
    <article
      className={`print-break-avoid relative rounded-[4px] border border-solid transition-shadow ${
        isClean
          ? 'border-transparent bg-white px-6 py-7 sm:px-12 sm:py-8'
          : section.binding
          ? 'border-[#D9D6CA] border-t-[2.5px] border-t-[#141413] bg-white px-5 py-6 sm:px-9 sm:py-8 shadow-[0_1px_2px_rgba(20,20,19,0.03)]'
          : 'border-[#E5E3DA] bg-white px-5 py-6 sm:px-9 sm:py-8 shadow-[0_1px_2px_rgba(20,20,19,0.025)]'
      }`}
    >
      {/* Top Canonical Skill V4 Meta Bar */}
      {!isClean && (
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EEE7] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#E5E3DA] bg-[#FBFBF9] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#141413]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#141413]" />
              {section.code}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#8A887E]">
              Testo Originale Skill V4
            </span>
            {section.binding && (
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#141413] px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#FBFBF9]">
                <Lock className="h-2.5 w-2.5" strokeWidth={2} />
                Clausola vincolante
              </span>
            )}
            {sectionEditCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#D6CEE9] bg-[#F3F1F8] px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#5B4B8A]">
                {sectionEditCount} {sectionEditCount === 1 ? 'redline' : 'redline'}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddSlotForSection(section.id)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-[#7C7A70] transition-colors hover:bg-[#F4F3EE] hover:text-[#141413]"
            title="Aggiungi uno spazio guida vuoto sotto questa sezione"
          >
            <Plus className="h-3 w-3" strokeWidth={1.8} />
            <span className="hidden sm:inline">Spazio guida</span>
          </button>
        </div>
      )}

      {/* Section Title */}
      {isHeader ? (
        <div className="mb-6 text-center sm:text-left">
          <div className="mb-2 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C7A70]">
            Repubblica Italiana · Regione Marche · Unione Montana dei Monti Azzurri
          </div>
          <h1 className="font-treaty text-[30px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#141413]">
            {section.title}
          </h1>
          {section.subtitle && (
            <p className="mt-3 font-treaty text-[18px] sm:text-[20px] italic leading-[1.5] text-[#4D4C45]">
              {section.subtitle}
            </p>
          )}
          <div className="mt-6 h-[1px] w-full bg-[#E5E3DA]" />
        </div>
      ) : (
        <div className="mb-4">
          <h2 className="font-treaty text-[21px] sm:text-[23px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#141413]">
            {section.title}
            {isClean && section.binding && (
              <span className="ml-2 align-middle font-mono text-[10px] font-normal uppercase tracking-wider text-[#66645C]">
                [clausola vincolante]
              </span>
            )}
          </h2>
        </div>
      )}

      {section.introText && (
        <p className="mb-3 font-treaty text-[17px] leading-[1.7] text-[#3A3934]">
          {section.introText}
        </p>
      )}

      {/* Clause Items */}
      <div className="space-y-3.5">
        {section.items.map((item) => {
          const revisions = edits[item.id] || [];
          const effectiveEdit = getEffectiveClauseEdit(revisions);
          const edit = isClean
            ? effectiveEdit
            : revisions.find((r) => r.id === selectedRevisionByItem[item.id]) || effectiveEdit;
          const comments = clauseComments[item.id] || [];
          const openCommentCount = countOpenComments(comments);
          const isEditing = editingTarget?.itemId === item.id;
          const isCommentsOpen = openCommentsItemId === item.id;
          const displayMode = displayModeByItem[item.id] || (isClean ? 'proposed' : 'diff');
          const isConsensus = edit ? hasClauseConsensus(edit) : false;
          const authorMeta = edit ? PARTIES[edit.author] : null;

          return (
            <div
              key={item.id}
              className={`group/clause relative rounded-[4px] transition-colors ${
                isEditing
                  ? 'bg-[#FBFBF9] p-3.5 ring-1 ring-[#141413]/25'
                  : edit && !isClean
                  ? 'border-l-2 pl-3.5 py-1'
                  : !isClean
                  ? '-mx-2.5 px-2.5 py-1 hover:bg-[#FBFBF9]'
                  : ''
              }`}
              style={
                edit && !isClean && authorMeta
                  ? { borderLeftColor: authorMeta.color, backgroundColor: `${authorMeta.softBg}55` }
                  : undefined
              }
            >
              {/* Inline Editing Mode */}
              {isEditing ? (
                <div className="space-y-3 font-sans">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-white"
                        style={{ backgroundColor: PARTIES[activeParty].color }}
                      >
                        {PARTIES[activeParty].monogram}
                      </span>
                      <span className="text-[12px] font-medium text-[#141413]">
                        Proposta di modifica redline · {PARTIES[activeParty].shortName}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#7C7A70]">
                      Il testo V4 originale resta preservato
                    </span>
                  </div>

                  {/* Reference Original V4 */}
                  <div className="rounded border border-[#E5E3DA] bg-[#F4F3EE]/70 px-3 py-2 text-[12px] text-[#57564F]">
                    <span className="mr-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#7C7A70]">
                      Originale V4:
                    </span>
                    <span className="font-treaty text-[13.5px]">
                      {resolvePlaceholdersText(item.originalText, placeholders)}
                    </span>
                  </div>

                  <textarea
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    rows={Math.max(3, Math.ceil(draftText.length / 92))}
                    className="w-full rounded border border-[#C9C6B9] bg-white px-3.5 py-2.5 font-treaty text-[16.5px] leading-[1.68] text-[#141413] outline-none transition-colors focus:border-[#141413]"
                  />

                  <input
                    type="text"
                    value={draftRationale}
                    onChange={(e) => setDraftRationale(e.target.value)}
                    placeholder="Motivazione giuridica o nota per le altre Parti (opzionale, es. allineamento art. 13 D.Lgs. 36/2023)..."
                    className="w-full rounded border border-[#E5E3DA] bg-white px-3 py-1.5 text-[12.5px] text-[#141413] outline-none placeholder:text-[#9A988E] focus:border-[#141413]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        setDraftText(resolvePlaceholdersText(item.originalText, placeholders))
                      }
                      className="inline-flex items-center gap-1 text-[11.5px] text-[#7C7A70] hover:text-[#141413]"
                    >
                      <RotateCcw className="h-3 w-3" /> Ricarica testo V4
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingTarget(null)}
                        className="rounded border border-[#DCD9CE] bg-white px-3 py-1.5 text-[12px] font-medium text-[#57564F] hover:bg-[#F4F3EE]"
                      >
                        Annulla
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSave(item)}
                        className="inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 text-[12px] font-medium text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: PARTIES[activeParty].color }}
                      >
                        <Check className="h-3.5 w-3.5" />
                        Salva redline
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Canonical / Redline Prose Row */}
                  <div className="flex items-start gap-2.5">
                    {item.marker && (
                      <span
                        className={`mt-[2px] shrink-0 select-none ${
                          item.kind === 'numbered' || item.kind === 'letter'
                            ? 'w-[22px] font-mono text-[12.5px] font-medium text-[#66645C]'
                            : 'w-[14px] font-treaty text-[17px] text-[#7C7A70]'
                        }`}
                      >
                        {item.marker}
                      </span>
                    )}

                    <div className="min-w-0 flex-1 font-treaty text-[17px] sm:text-[17.5px] leading-[1.76] text-[#141413]">
                      {item.kind === 'definition' && item.term && (
                        <>
                          <span className="mr-1.5 font-semibold text-[#141413]">
                            — {item.term}:
                          </span>
                        </>
                      )}
                      {edit ? (
                        isClean ? (
                          isConsensus ? (
                            <span>{edit.proposedText}</span>
                          ) : (
                            <span title="Modifica proposta in attesa di consenso 3/3">
                              {renderDiff(item.originalText, edit)}
                            </span>
                          )
                        ) : displayMode === 'diff' ? (
                          renderDiff(item.originalText, edit)
                        ) : displayMode === 'proposed' ? (
                          <span>{edit.proposedText}</span>
                        ) : (
                          renderTextWithPlaceholders(item.originalText)
                        )
                      ) : (
                        renderTextWithPlaceholders(item.originalText)
                      )}
                    </div>

                    {/* Hover action buttons (hidden in clean/print) */}
                    {!isClean && (
                      <div className="no-print flex shrink-0 items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover/clause:opacity-100 transition-opacity pt-1">
                        <button
                          type="button"
                          onClick={() => startEditing(item)}
                          title="Proponi modifica (redline)"
                          className="rounded p-1 text-[#7C7A70] transition-colors hover:bg-[#ECEAE2] hover:text-[#141413]"
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenCommentsItemId(isCommentsOpen ? null : item.id)
                          }
                          title="Commenta questo comma"
                          className={`relative rounded p-1 transition-colors hover:bg-[#ECEAE2] hover:text-[#141413] ${
                            openCommentCount > 0 ? 'text-[#141413]' : 'text-[#7C7A70]'
                          }`}
                        >
                          <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.6} />
                          {openCommentCount > 0 && (
                            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#141413] px-0.5 font-mono text-[8.5px] text-white">
                              {openCommentCount}
                            </span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Redline Revisions List + Tri-Party Consensus */}
                  {revisions.length > 0 && !isClean && (
                    <div className="no-print mt-2 ml-0 sm:ml-[32px] space-y-1.5 rounded border border-[#E5E3DA] bg-white/95 p-2.5 font-sans text-[11px]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EEE7] pb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#66645C]">
                            Proposte redline ({revisions.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => startEditing(item)}
                            className="inline-flex items-center gap-1 rounded border border-dashed border-[#C9C6B9] bg-[#FBFBF9] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[#141413] hover:border-[#141413]"
                          >
                            <Plus className="h-2.5 w-2.5" /> Contro-proposta
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Diff view cycler */}
                          <div className="inline-flex items-center rounded border border-[#E5E3DA] bg-[#F4F3EE] p-[1px] font-mono text-[9.5px]">
                            {(
                              [
                                { id: 'diff', label: 'Diff', icon: GitCompare },
                                { id: 'proposed', label: 'Nuovo', icon: Eye },
                                { id: 'original', label: 'V4', icon: RotateCcw },
                              ] as const
                            ).map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() =>
                                  setDisplayModeByItem((prev) => ({ ...prev, [item.id]: m.id }))
                                }
                                className={`rounded-[2px] px-1.5 py-0.5 transition-colors ${
                                  displayMode === m.id
                                    ? 'bg-white font-semibold text-[#141413] shadow-2xs'
                                    : 'text-[#7C7A70] hover:text-[#141413]'
                                }`}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>

                          {revisions.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onRevertEdit(item.id, section.code)}
                              title="Ripristina testo originale V4 rimuovendo tutte le proposte"
                              className="rounded px-1.5 py-0.5 font-mono text-[9.5px] text-[#8E2526] hover:bg-[#FCEAEA]"
                            >
                              Ripristina V4
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {revisions.map((rev, revIdx) => {
                          const revMeta = PARTIES[rev.author];
                          const revConsensus = hasClauseConsensus(rev);
                          const isSelected = edit?.id === rev.id;
                          return (
                            <div
                              key={rev.id}
                              onClick={() =>
                                setSelectedRevisionByItem((prev) => ({
                                  ...prev,
                                  [item.id]: rev.id,
                                }))
                              }
                              className={`cursor-pointer rounded border px-2 py-1.5 transition-colors ${
                                isSelected
                                  ? 'border-[#141413]/35 bg-[#FBFBF9]'
                                  : 'border-[#F0EEE7] bg-white hover:border-[#DCD9CE]'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {revisions.length > 1 && (
                                    <span className="font-mono text-[9px] text-[#8A887E]">
                                      #{revIdx + 1}
                                    </span>
                                  )}
                                  <span
                                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-white"
                                    style={{ backgroundColor: revMeta.color }}
                                  >
                                    {revMeta.monogram} · {revMeta.label}
                                  </span>
                                  <span className="text-[#7C7A70]">
                                    {formatTimeIT(rev.updatedAt)}
                                  </span>
                                  {rev.rationale && (
                                    <span className="italic text-[#4D4C45]">“{rev.rationale}”</span>
                                  )}
                                </div>

                                <div
                                  className="flex flex-wrap items-center gap-1.5"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {/* Tri-Party Approval Pills */}
                                  <div
                                    className="flex items-center gap-1"
                                    title="Consenso tri-partito sulla proposta"
                                  >
                                    {PARTY_ORDER.map((pid) => {
                                      const pm = PARTIES[pid];
                                      const approved = rev.approvals[pid];
                                      const isMine = pid === activeParty;
                                      return (
                                        <button
                                          key={pid}
                                          type="button"
                                          disabled={!isMine}
                                          onClick={() =>
                                            onToggleEditApproval(item.id, rev.id, section.code)
                                          }
                                          title={
                                            isMine
                                              ? approved
                                                ? `Revoca approvazione (${pm.shortName})`
                                                : `Approva come ${pm.shortName}`
                                              : `${pm.shortName}: ${
                                                  approved ? 'Approvato' : 'In attesa'
                                                }`
                                          }
                                          className={`flex h-5 items-center gap-0.5 rounded-full border px-1.5 font-mono text-[9.5px] font-semibold transition-all ${
                                            approved
                                              ? 'border-transparent text-white'
                                              : isMine
                                              ? 'border-dashed border-[#B9B5A6] bg-white text-[#57564F] hover:border-[#141413]'
                                              : 'border-[#E5E3DA] bg-[#F8F7F4] text-[#A2A096] cursor-default'
                                          }`}
                                          style={
                                            approved ? { backgroundColor: pm.color } : undefined
                                          }
                                        >
                                          {pm.monogram}
                                          {approved && (
                                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                          )}
                                        </button>
                                      );
                                    })}
                                    {revConsensus && (
                                      <span className="ml-0.5 rounded bg-[#E8F4F1] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-[#1F6B5C]">
                                        Intesa 3/3
                                      </span>
                                    )}
                                  </div>

                                  {rev.author === activeParty && (
                                    <button
                                      type="button"
                                      onClick={() => startEditing(item, rev)}
                                      className="rounded px-1.5 py-0.5 font-mono text-[9.5px] text-[#57564F] hover:bg-[#F4F3EE] hover:text-[#141413]"
                                    >
                                      Modifica
                                    </button>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => onRevertEdit(item.id, section.code, rev.id)}
                                    title="Rimuovi questa proposta"
                                    className="rounded px-1.5 py-0.5 font-mono text-[9.5px] text-[#8E2526] hover:bg-[#FCEAEA]"
                                  >
                                    Rimuovi
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Clause Comment Thread */}
                  {isCommentsOpen && !isClean && (
                    <div className="no-print mt-2.5 ml-0 sm:ml-[32px] rounded-md border border-[#E5E3DA] bg-[#FBFBF9] p-3">
                      <CommentThread
                        comments={comments}
                        activeParty={activeParty}
                        title="Note sul comma"
                        onAddComment={(text, parentId) =>
                          onAddClauseComment(item.id, text, section.code, parentId)
                        }
                        onToggleResolve={(commentId) =>
                          onToggleResolveClauseComment(item.id, commentId, section.code)
                        }
                        onClose={() => setOpenCommentsItemId(null)}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Special transition line after Premesse */}
      {section.id === 'premesse' && (
        <div className="mt-7 border-t border-[#E5E3DA] pt-5 text-center">
          <p className="font-treaty text-[16px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
            SI CONVIENE E SI STIPULA QUANTO SEGUE
          </p>
        </div>
      )}

      {/* Promoted integrations drafted in Guidance Slots */}
      {promotedSlots.length > 0 && (
        <div className="mt-6 space-y-3 border-t border-dashed border-[#C2DDD7] pt-5">
          {promotedSlots.map((slot) => {
            const consensus = PARTY_ORDER.every((p) => slot.approvals[p]);
            return (
              <div
                key={slot.id}
                className={`rounded-[4px] px-4 py-3 ${
                  isClean
                    ? 'border-l-2 border-[#1F6B5C] bg-[#F7FBFA]'
                    : 'border border-dashed border-[#9BC9BF] bg-[#EDF5F3]/60'
                }`}
              >
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1F6B5C]">
                    <Sparkles className="h-3 w-3" />
                    Integrazione proposta · {slot.code} — {slot.draftTitle || slot.title}
                    {consensus && (
                      <span className="ml-1 rounded bg-[#1F6B5C] px-1.5 py-[1px] text-[9px] text-white">
                        Intesa 3/3
                      </span>
                    )}
                  </div>
                  {!isClean && (
                    <button
                      type="button"
                      onClick={() => onDemoteSlot(slot.id)}
                      className="no-print font-mono text-[10px] text-[#57564F] underline hover:text-[#141413]"
                    >
                      Rimuovi dal testo
                    </button>
                  )}
                </div>
                <p className="whitespace-pre-line font-treaty text-[16.5px] leading-[1.72] text-[#141413]">
                  {slot.draftContent}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Embedded Innovative Legal-Economic Widget (only when not in clean print mode) */}
      {!isClean && childrenWidget && (
        <div className="no-print mt-6 border-t border-[#F0EEE7] pt-5">{childrenWidget}</div>
      )}
    </article>
  );
};
