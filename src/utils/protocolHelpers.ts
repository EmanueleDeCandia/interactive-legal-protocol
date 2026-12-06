import { PARTY_ORDER } from '../data/protocolV4';
import { BoardState, ClauseEdit, CommentEntry } from '../types/protocol';

export function hasClauseConsensus(edit: ClauseEdit): boolean {
  return PARTY_ORDER.every((p) => Boolean(edit.approvals?.[p]));
}

/**
 * Returns the active/effective revision for a clause item:
 * prefers the latest revision with 3/3 party consensus; otherwise the latest proposal.
 */
export function getEffectiveClauseEdit(
  revisions?: ClauseEdit[]
): ClauseEdit | undefined {
  if (!revisions || revisions.length === 0) return undefined;
  for (let i = revisions.length - 1; i >= 0; i--) {
    if (hasClauseConsensus(revisions[i])) {
      return revisions[i];
    }
  }
  return revisions[revisions.length - 1];
}

/**
 * Counts unresolved root comment threads.
 */
export function countOpenComments(comments: CommentEntry[] = []): number {
  return comments.filter((c) => !c.parentId && !c.resolved).length;
}

/**
 * Normalizes and migrates legacy v1 BoardState (single ClauseEdit per item)
 * to v2 (array of ClauseEdit revisions per item).
 */
export function normalizeBoardState(
  raw: unknown,
  base: BoardState
): BoardState {
  if (!raw || typeof raw !== 'object') return base;
  const parsed = raw as Record<string, unknown>;

  const rawEdits = parsed.edits;
  const normalizedEdits: Record<string, ClauseEdit[]> = {};

  if (rawEdits && typeof rawEdits === 'object' && !Array.isArray(rawEdits)) {
    for (const [itemId, val] of Object.entries(rawEdits as Record<string, unknown>)) {
      if (Array.isArray(val)) {
        const list = val
          .filter((e): e is ClauseEdit => Boolean(e && typeof e === 'object'))
          .map((e, idx) => ({
            ...e,
            id: e.id || `rev-${itemId}-${idx}`,
            itemId: e.itemId || itemId,
            createdAt: e.createdAt || e.updatedAt || new Date().toISOString(),
            updatedAt: e.updatedAt || e.createdAt || new Date().toISOString(),
          }));
        if (list.length > 0) {
          normalizedEdits[itemId] = list;
        }
      } else if (val && typeof val === 'object') {
        // Legacy v1 single ClauseEdit object
        const single = val as Partial<ClauseEdit>;
        if (single.proposedText) {
          const ts = single.updatedAt || new Date().toISOString();
          normalizedEdits[itemId] = [
            {
              id: single.id || `rev-migrated-${itemId}`,
              itemId,
              proposedText: single.proposedText,
              rationale: single.rationale || '',
              author: single.author || 'regione',
              createdAt: single.createdAt || ts,
              updatedAt: ts,
              approvals: single.approvals || {
                startup: false,
                unione: false,
                regione: false,
              },
            },
          ];
        }
      }
    }
  }

  return {
    ...base,
    ...(parsed as Partial<BoardState>),
    schemaVersion: 2,
    edits: normalizedEdits,
    slots:
      Array.isArray(parsed.slots) && parsed.slots.length > 0
        ? (parsed.slots as BoardState['slots'])
        : base.slots,
    signatures: {
      ...base.signatures,
      ...((parsed.signatures as BoardState['signatures']) || {}),
    },
  };
}
