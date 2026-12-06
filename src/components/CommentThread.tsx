import React, { useMemo, useState } from 'react';
import { CheckCircle2, CornerDownRight, RotateCcw, Send, X } from 'lucide-react';
import { PARTIES } from '../data/protocolV4';
import { CommentEntry, PartyId } from '../types/protocol';
import { formatTimeIT } from '../utils/diff';

interface CommentThreadProps {
  comments: CommentEntry[];
  activeParty: PartyId;
  title: string;
  emptyText?: string;
  placeholder?: string;
  onAddComment: (text: string, parentId?: string) => void;
  onToggleResolve: (commentId: string) => void;
  onClose?: () => void;
}

export const CommentThread: React.FC<CommentThreadProps> = ({
  comments,
  activeParty,
  title,
  emptyText = 'Nessuna osservazione ancora.',
  placeholder,
  onAddComment,
  onToggleResolve,
  onClose,
}) => {
  const [newText, setNewText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showResolved, setShowResolved] = useState(false);

  const { openRoots, resolvedRoots, repliesByParent } = useMemo(() => {
    const roots: CommentEntry[] = [];
    const byParent: Record<string, CommentEntry[]> = {};
    for (const c of comments) {
      if (c.parentId) {
        if (!byParent[c.parentId]) byParent[c.parentId] = [];
        byParent[c.parentId].push(c);
      } else {
        roots.push(c);
      }
    }
    return {
      openRoots: roots.filter((r) => !r.resolved),
      resolvedRoots: roots.filter((r) => r.resolved),
      repliesByParent: byParent,
    };
  }, [comments]);

  const visibleRoots = showResolved ? [...openRoots, ...resolvedRoots] : openRoots;

  const renderCommentCard = (root: CommentEntry) => {
    const pm = PARTIES[root.author];
    const replies = repliesByParent[root.id] || [];
    const isReplying = replyingToId === root.id;
    const resolvedByMeta = root.resolvedBy ? PARTIES[root.resolvedBy] : null;

    return (
      <div
        key={root.id}
        className={`rounded border px-2.5 py-2 text-[12px] transition-colors ${
          root.resolved
            ? 'border-[#C2DDD7] bg-[#F4FAF8]/70 opacity-80'
            : 'border-[#EAE8DF] bg-white'
        }`}
      >
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] font-semibold" style={{ color: pm.color }}>
              {pm.shortName}
            </span>
            <span className="font-mono text-[9.5px] text-[#8A887E]">
              {formatTimeIT(root.createdAt)}
            </span>
            {root.resolved && (
              <span className="inline-flex items-center gap-1 rounded bg-[#E8F4F1] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#1F6B5C]">
                <CheckCircle2 className="h-2.5 w-2.5" />
                Risolto{resolvedByMeta ? ` · ${resolvedByMeta.shortName}` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-[9.5px]">
            {!root.resolved && (
              <button
                type="button"
                onClick={() => {
                  setReplyingToId(isReplying ? null : root.id);
                  setReplyText('');
                }}
                className="text-[#66645C] hover:text-[#141413]"
              >
                {isReplying ? 'Annulla' : 'Rispondi'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleResolve(root.id)}
              className={`inline-flex items-center gap-0.5 font-medium ${
                root.resolved
                  ? 'text-[#66645C] hover:text-[#141413]'
                  : 'text-[#1F6B5C] hover:underline'
              }`}
            >
              {root.resolved ? (
                <>
                  <RotateCcw className="h-2.5 w-2.5" /> Riapri
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-2.5 w-2.5" /> Risolvi
                </>
              )}
            </button>
          </div>
        </div>

        <p className="leading-relaxed text-[#2D2C28]">{root.text}</p>

        {/* Replies */}
        {replies.length > 0 && (
          <div className="mt-2 space-y-1.5 border-l-2 border-[#E5E3DA] pl-2.5">
            {replies.map((rep) => {
              const rpm = PARTIES[rep.author];
              return (
                <div key={rep.id} className="rounded bg-[#FBFBF9] px-2 py-1.5 text-[11.5px]">
                  <div className="mb-0.5 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold"
                      style={{ color: rpm.color }}
                    >
                      <CornerDownRight className="h-2.5 w-2.5 text-[#8A887E]" />
                      {rpm.shortName}
                    </span>
                    <span className="font-mono text-[9px] text-[#8A887E]">
                      {formatTimeIT(rep.createdAt)}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[#2D2C28]">{rep.text}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Inline Reply Form */}
        {isReplying && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!replyText.trim()) return;
              onAddComment(replyText.trim(), root.id);
              setReplyText('');
              setReplyingToId(null);
            }}
            className="mt-2 flex gap-1.5"
          >
            <input
              type="text"
              autoFocus
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={`Rispondi come ${PARTIES[activeParty].shortName}...`}
              className="flex-1 rounded border border-[#DCD9CE] bg-[#FBFBF9] px-2 py-1 text-[11.5px] outline-none focus:border-[#141413]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-white"
              style={{ backgroundColor: PARTIES[activeParty].color }}
            >
              <Send className="h-2.5 w-2.5" />
            </button>
          </form>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-2.5 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66645C]">
            {title} ({openRoots.length} {openRoots.length === 1 ? 'aperta' : 'aperte'})
          </span>
          {resolvedRoots.length > 0 && (
            <button
              type="button"
              onClick={() => setShowResolved((v) => !v)}
              className="rounded border border-[#D4E6E1] bg-[#EDF5F3] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[#1F6B5C] hover:bg-[#E1F0EC]"
            >
              {showResolved
                ? `Nascondi risolti (${resolvedRoots.length})`
                : `Mostra risolti (${resolvedRoots.length})`}
            </button>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-[#8A887E] hover:text-[#141413]"
            aria-label="Chiudi commenti"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {visibleRoots.length === 0 ? (
        <p className="text-[11.5px] italic text-[#8A887E]">
          {resolvedRoots.length > 0 && !showResolved
            ? `Tutte le osservazioni (${resolvedRoots.length}) risultano risolte.`
            : emptyText}
        </p>
      ) : (
        <div className="space-y-2">{visibleRoots.map(renderCommentCard)}</div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newText.trim()) return;
          onAddComment(newText.trim());
          setNewText('');
        }}
        className="flex gap-1.5 pt-0.5"
      >
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder={
            placeholder || `Aggiungi osservazione come ${PARTIES[activeParty].shortName}...`
          }
          className="flex-1 rounded border border-[#DCD9CE] bg-white px-2.5 py-1.5 text-[12px] outline-none focus:border-[#141413]"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-[11.5px] font-medium text-white"
          style={{ backgroundColor: PARTIES[activeParty].color }}
        >
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
};
