import React from 'react';
import { Check, PenTool } from 'lucide-react';
import { PARTIES, PARTY_ORDER } from '../data/protocolV4';
import { BoardState, PartyId, ViewMode } from '../types/protocol';

interface SignatureBlockProps {
  activeParty: PartyId;
  viewMode: ViewMode;
  luogoData: string;
  onUpdateLuogoData: (val: string) => void;
  signatures: BoardState['signatures'];
  onUpdateSignature: (
    party: PartyId,
    patch: Partial<BoardState['signatures'][PartyId]>
  ) => void;
}

export const SignatureBlock: React.FC<SignatureBlockProps> = ({
  activeParty,
  viewMode,
  luogoData,
  onUpdateLuogoData,
  signatures,
  onUpdateSignature,
}) => {
  const isClean = viewMode === 'clean';

  return (
    <section
      id="firma"
      className={`scroll-anchor print-break-avoid rounded-[4px] border border-solid bg-white ${
        isClean
          ? 'border-transparent px-6 py-8 sm:px-12'
          : 'border-[#E5E3DA] px-5 py-7 sm:px-9 sm:py-9 shadow-[0_1px_2px_rgba(20,20,19,0.025)]'
      }`}
    >
      {!isClean && (
        <div className="no-print mb-5 flex items-center justify-between border-b border-[#F0EEE7] pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#E5E3DA] bg-[#FBFBF9] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#141413]">
              <PenTool className="h-2.5 w-2.5" />
              SOTTOSCRIZIONE
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#8A887E]">
              Firma Digitale · Art. 15 co. 2-bis L. 241/1990 & D.Lgs. 82/2005 (CAD)
            </span>
          </div>
        </div>
      )}

      <p className="font-treaty text-[17.5px] italic text-[#141413]">
        Letto, confermato e sottoscritto.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 font-treaty text-[17px] text-[#141413]">
        <span>Luogo e data:</span>
        {isClean ? (
          <span className="font-medium">
            {luogoData.trim() || '[•]'}
          </span>
        ) : (
          <input
            type="text"
            value={luogoData}
            onChange={(e) => onUpdateLuogoData(e.target.value)}
            placeholder="[•] es. Ancona / San Ginesio, data dell’ultima firma digitale"
            className="min-w-[260px] flex-1 max-w-md rounded border border-dotted border-[#8CB0D8] bg-[#F2F6FB] px-2.5 py-1 font-mono text-[12px] text-[#143A68] outline-none placeholder:text-[#86A0BF] focus:border-[#1D4E89]"
          />
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PARTY_ORDER.map((pid) => {
          const pm = PARTIES[pid];
          const sig = signatures[pid];
          const isMine = pid === activeParty;

          return (
            <div
              key={pid}
              className={`rounded-[4px] border p-4 transition-all ${
                sig.signed
                  ? 'border-solid bg-[#FBFBF9]'
                  : isClean
                  ? 'border-dashed border-[#D5D2C6] bg-white'
                  : 'border-dashed border-[#D5D2C6] bg-[#FBFBF9]/60'
              }`}
              style={sig.signed ? { borderColor: pm.color } : undefined}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9.5px] font-semibold text-white"
                    style={{ backgroundColor: pm.color }}
                  >
                    {pm.monogram}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141413]">
                    {pm.shortName}
                  </span>
                </div>
                {sig.signed && (
                  <span
                    className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white"
                    style={{ backgroundColor: pm.color }}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={2.8} /> Parafato
                  </span>
                )}
              </div>

              <div className="text-[11px] text-[#66645C] font-treaty italic mb-2">
                Per {pid === 'startup' ? 'la Startup' : pid === 'unione' ? "l'Unione Montana dei Monti Azzurri" : 'la Regione Marche'}:
              </div>

              {isClean ? (
                <div className="space-y-1 pt-2">
                  <div className="min-h-[28px] border-b border-[#141413]/40 font-treaty text-[15px] text-[#141413]">
                    {sig.signerName || ''}
                  </div>
                  {sig.roleTitle && (
                    <div className="text-[11px] text-[#57564F]">{sig.roleTitle}</div>
                  )}
                  {sig.deliberaRef && (
                    <div className="font-mono text-[9.5px] text-[#7C7A70]">{sig.deliberaRef}</div>
                  )}
                </div>
              ) : (
                <div className="space-y-2 font-sans">
                  <input
                    type="text"
                    value={sig.signerName}
                    onChange={(e) => onUpdateSignature(pid, { signerName: e.target.value })}
                    placeholder="Nome e Cognome firmatario..."
                    className="w-full border-b border-[#D5D2C6] bg-transparent pb-1 font-treaty text-[15px] text-[#141413] outline-none placeholder:font-sans placeholder:text-[11.5px] placeholder:text-[#9C9A90] focus:border-[#141413]"
                  />
                  <input
                    type="text"
                    value={sig.roleTitle}
                    onChange={(e) => onUpdateSignature(pid, { roleTitle: e.target.value })}
                    placeholder={
                      pid === 'startup'
                        ? 'Legale Rappresentante pro tempore'
                        : 'Presidente / Dirigente delegato'
                    }
                    className="w-full rounded border border-[#EAE8DF] bg-white px-2 py-1 text-[11px] text-[#4D4C45] outline-none focus:border-[#141413]"
                  />
                  <input
                    type="text"
                    value={sig.deliberaRef}
                    onChange={(e) => onUpdateSignature(pid, { deliberaRef: e.target.value })}
                    placeholder={
                      pid === 'startup'
                        ? 'C.F./P.IVA · REA · PEC'
                        : 'Estremi Delibera autorizzativa (n. / data)'
                    }
                    className="w-full rounded border border-[#EAE8DF] bg-white px-2 py-1 font-mono text-[10px] text-[#57564F] outline-none focus:border-[#141413]"
                  />

                  <button
                    type="button"
                    disabled={!isMine}
                    onClick={() => onUpdateSignature(pid, { signed: !sig.signed })}
                    title={
                      isMine
                        ? 'Apponi o rimuovi visto di bozza'
                        : `Passa a "${pm.shortName}" nella barra in alto per parafare`
                    }
                    className={`no-print mt-1 w-full rounded border px-2.5 py-1.5 font-mono text-[10px] font-medium transition-colors ${
                      sig.signed
                        ? 'border-transparent text-white'
                        : isMine
                        ? 'border-dashed border-[#B9B5A6] bg-white text-[#3A3934] hover:border-[#141413]'
                        : 'border-[#EAE8DF] bg-[#F4F3EE] text-[#A2A096] cursor-not-allowed'
                    }`}
                    style={sig.signed ? { backgroundColor: pm.color } : undefined}
                  >
                    {sig.signed
                      ? 'Rimuovi visto preliminare'
                      : isMine
                      ? `Apponi visto (${pm.label})`
                      : `Solo ${pm.label} può vistare`}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
