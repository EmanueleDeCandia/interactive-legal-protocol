import React from 'react';
import { History, RotateCcw, X } from 'lucide-react';
import { PARTIES } from '../data/protocolV4';
import { ActivityItem } from '../types/protocol';
import { formatTimeIT } from '../utils/diff';

interface ActivityDrawerProps {
  open: boolean;
  activity: ActivityItem[];
  onClose: () => void;
  onResetAll: () => void;
}

const ACTION_LABELS: Record<ActivityItem['action'], string> = {
  edit_clause: 'Redline',
  revert_clause: 'Ripristino V4',
  fill_slot: 'Bozza guida',
  promote_slot: 'Integrazione',
  approve: 'Consenso',
  comment: 'Commento',
  placeholder: 'Campo [•]',
  add_slot: 'Nuovo spazio',
  annex: 'Allegato',
};

export const ActivityDrawer: React.FC<ActivityDrawerProps> = ({
  open,
  activity,
  onClose,
  onResetAll,
}) => {
  const [confirmReset, setConfirmReset] = React.useState(false);

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#141413]/35 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-[#E5E3DA] bg-[#FBFBF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E3DA] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
            <div>
              <h2 className="text-[14px] font-semibold text-[#141413]">
                Registro Cronologico Modifiche
              </h2>
              <p className="font-mono text-[10px] text-[#7C7A70]">
                {activity.length} {activity.length === 1 ? 'operazione salvata' : 'operazioni salvate'} in locale
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-[#57564F] hover:bg-[#F4F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {activity.length === 0 ? (
            <div className="rounded-[4px] border border-dashed border-[#C9C6B9] bg-white/70 p-6 text-center">
              <p className="text-[12.5px] font-medium text-[#4D4C45]">
                Nessuna modifica registrata ancora.
              </p>
              <p className="mt-1 text-[11.5px] text-[#8A887E]">
                Ogni redline, campo [•], bozza negli spazi guida, commento o consenso delle Parti
                verrà tracciato qui automaticamente.
              </p>
            </div>
          ) : (
            <ol className="relative space-y-3 border-l border-[#E5E3DA] pl-4">
              {activity.map((item) => {
                const party = PARTIES[item.party];
                return (
                  <li key={item.id} className="relative">
                    <span
                      className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-[#FBFBF9]"
                      style={{ backgroundColor: party.color }}
                    />
                    <div className="rounded-[4px] border border-[#E5E3DA] bg-white p-3 text-[12px]">
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="font-mono text-[10px] font-semibold"
                            style={{ color: party.color }}
                          >
                            {party.shortName}
                          </span>
                          <span className="rounded bg-[#F4F3EE] px-1.5 py-[1px] font-mono text-[9px] text-[#57564F]">
                            {ACTION_LABELS[item.action]}
                          </span>
                          <span className="font-mono text-[9.5px] font-semibold text-[#141413]">
                            {item.targetLabel}
                          </span>
                        </div>
                        <span className="font-mono text-[9px] text-[#8A887E]">
                          {formatTimeIT(item.timestamp)}
                        </span>
                      </div>
                      <p className="text-[#3A3934] leading-snug">{item.summary}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <div className="border-t border-[#E5E3DA] bg-white px-5 py-3.5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-[#E4C2C2] bg-[#FCF5F5] px-3 py-2 text-[12px] font-medium text-[#8E2526] transition-colors hover:bg-[#F8E7E7]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ripristina Bozza V4 Originale
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-center text-[11.5px] text-[#8E2526]">
                Eliminare tutte le modifiche salvate in locale e tornare alla bozza V4 pulita?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 rounded border border-[#D5D2C6] bg-white py-1.5 text-[12px] font-medium text-[#4D4C45]"
                >
                  Annulla
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="flex-1 rounded bg-[#9E2A2B] py-1.5 text-[12px] font-medium text-white"
                >
                  Conferma ripristino
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
