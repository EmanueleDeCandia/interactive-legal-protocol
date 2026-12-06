import React, { useState } from 'react';
import { Check, Plus, Table2, Trash2 } from 'lucide-react';
import { AnnexARow, AnnexBItem, AnnexCRow, AnnexDStage } from '../types/protocol';

interface AnnexWorkspaceProps {
  annexA: AnnexARow[];
  annexB: AnnexBItem[];
  annexC: AnnexCRow[];
  annexD: AnnexDStage[];
  onChangeAnnexA: (rows: AnnexARow[]) => void;
  onChangeAnnexB: (items: AnnexBItem[]) => void;
  onChangeAnnexC: (rows: AnnexCRow[]) => void;
  onChangeAnnexD: (stages: AnnexDStage[]) => void;
}

type AnnexTab = 'A' | 'B' | 'C' | 'D';

export const AnnexWorkspace: React.FC<AnnexWorkspaceProps> = ({
  annexA,
  annexB,
  annexC,
  annexD,
  onChangeAnnexA,
  onChangeAnnexB,
  onChangeAnnexC,
  onChangeAnnexD,
}) => {
  const [activeTab, setActiveTab] = useState<AnnexTab>('A');

  const tabs: { id: AnnexTab; code: string; title: string; filled: string }[] = [
    {
      id: 'A',
      code: 'ALL. A',
      title: 'Indicatori & KPI',
      filled: `${annexA.filter((r) => r.targetPilot.trim()).length}/${annexA.length}`,
    },
    {
      id: 'B',
      code: 'ALL. B',
      title: 'Requisiti Open-House',
      filled: `${annexB.filter((i) => i.checked).length}/${annexB.length}`,
    },
    {
      id: 'C',
      code: 'ALL. C',
      title: 'Flussi & Contabilità',
      filled: `${annexC.length} flussi`,
    },
    {
      id: 'D',
      code: 'ALL. D',
      title: 'Framework FNLC',
      filled: `${annexD.filter((s) => s.threshold.trim()).length}/${annexD.length}`,
    },
  ];

  const addAnnexARow = () => {
    onChangeAnnexA([
      ...annexA,
      {
        id: `aa-${Date.now()}`,
        indicator: 'Nuovo indicatore da definire',
        unit: '[unità]',
        benchmark: '',
        targetPilot: '',
        source: '',
        note: '',
      },
    ]);
  };

  const addAnnexBItem = () => {
    onChangeAnnexB([
      ...annexB,
      {
        id: `ab-${Date.now()}`,
        category: 'Extra',
        requirement: 'Nuovo requisito di qualificazione (non selettivo, uguale per tutti)...',
        mandatory: false,
        verifiedBy: 'Unione',
        checked: false,
      },
    ]);
  };

  return (
    <section
      id="allegati"
      className="scroll-anchor relative rounded-[4px] border border-dashed border-[#C0BDB0] border-l-solid-annex bg-[#F4F3EE] bg-annex-grid p-5 sm:p-7 font-sans"
    >
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#CECBBE] bg-[#EAE8DF] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.06em] text-[#3A3934]">
              <Table2 className="h-3 w-3" strokeWidth={1.8} />
              ANNEX · SPAZI OPERATIVI DA COMPILARE
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.07em] text-[#7C7A70]">
              Richiamati dall’Art. 18, comma 3 · Assenti in bozza V4
            </span>
          </div>
          <h2 className="text-[19px] font-semibold tracking-[-0.01em] text-[#141413]">
            Allegati Tecnici A, B, C e D — Schede di Co-Redazione
          </h2>
          <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-[#57564F]">
            Nel testo V4 i quattro Allegati sono soltanto elencati. Le tabelle sottostanti offrono
            la struttura giuridico-tecnica vuota pronta per essere compilata congiuntamente da
            Startup, Unione Montana e Regione Marche.
          </p>
        </div>
      </div>

      {/* Minimalist Blueprint Tabs */}
      <div className="mb-4 flex flex-wrap gap-1.5 border-b border-dashed border-[#C9C6B9] pb-3">
        {tabs.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 rounded-[4px] border px-3 py-2 text-left transition-all ${
                active
                  ? 'border-[#141413] bg-[#141413] text-white shadow-xs'
                  : 'border-[#D5D2C6] bg-white/90 text-[#3A3934] hover:border-[#141413]/40'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-semibold ${
                  active ? 'text-white/75' : 'text-[#7C7A70]'
                }`}
              >
                {t.code}
              </span>
              <span className="text-[12px] font-medium">{t.title}</span>
              <span
                className={`rounded px-1.5 py-[1px] font-mono text-[9.5px] ${
                  active ? 'bg-white/18 text-white' : 'bg-[#F0EFE9] text-[#57564F]'
                }`}
              >
                {t.filled}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB A — Indicatori & Benchmark */}
      {activeTab === 'A' && (
        <div className="rounded-[4px] border border-[#DCD9CE] bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEAE2] bg-[#FBFBF9] px-4 py-2.5">
            <span className="text-[12px] font-semibold text-[#141413]">
              Allegato A — Indicatori, obiettivi quantitativi e formula di calcolo (benchmark MarcheStorie)
            </span>
            <button
              type="button"
              onClick={addAnnexARow}
              className="inline-flex items-center gap-1 rounded border border-dashed border-[#B9B5A6] bg-white px-2 py-1 font-mono text-[10px] font-medium text-[#3A3934] hover:border-[#141413]"
            >
              <Plus className="h-3 w-3" /> Aggiungi KPI
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#E5E3DA] bg-[#F8F7F4] font-mono text-[9.5px] uppercase tracking-wider text-[#66645C]">
                  <th className="px-3 py-2.5">Indicatore</th>
                  <th className="px-3 py-2.5 w-[105px]">Unità</th>
                  <th className="px-3 py-2.5">Benchmark rif.</th>
                  <th className="px-3 py-2.5 w-[160px] text-[#1D4E89]">Target Pilota [•]</th>
                  <th className="px-3 py-2.5">Fonte verifica</th>
                  <th className="px-2 py-2.5 w-[34px]"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EEE7]">
                {annexA.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FBFBF9]">
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={row.indicator}
                        onChange={(e) =>
                          onChangeAnnexA(
                            annexA.map((r) =>
                              r.id === row.id ? { ...r, indicator: e.target.value } : r
                            )
                          )
                        }
                        className="w-full bg-transparent font-medium text-[#141413] outline-none focus:underline"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={row.unit}
                        onChange={(e) =>
                          onChangeAnnexA(
                            annexA.map((r) => (r.id === row.id ? { ...r, unit: e.target.value } : r))
                          )
                        }
                        className="w-full bg-transparent font-mono text-[11px] text-[#57564F] outline-none"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={row.benchmark}
                        onChange={(e) =>
                          onChangeAnnexA(
                            annexA.map((r) =>
                              r.id === row.id ? { ...r, benchmark: e.target.value } : r
                            )
                          )
                        }
                        placeholder="Inserisci benchmark..."
                        className="w-full bg-transparent text-[#4D4C45] outline-none placeholder:text-[#A8A69C]"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={row.targetPilot}
                        onChange={(e) =>
                          onChangeAnnexA(
                            annexA.map((r) =>
                              r.id === row.id ? { ...r, targetPilot: e.target.value } : r
                            )
                          )
                        }
                        placeholder="[•] compila target"
                        className={`w-full rounded border px-2 py-1 font-mono text-[11px] outline-none ${
                          row.targetPilot.trim()
                            ? 'border-[#C1D4EB] bg-[#F2F6FB] text-[#143A68]'
                            : 'border-dotted border-[#8CB0D8] bg-[#F8FBFF] text-[#141413] placeholder:text-[#8BA3BF]'
                        }`}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={row.source}
                        onChange={(e) =>
                          onChangeAnnexA(
                            annexA.map((r) =>
                              r.id === row.id ? { ...r, source: e.target.value } : r
                            )
                          )
                        }
                        placeholder="Fonte..."
                        className="w-full bg-transparent text-[11.5px] text-[#57564F] outline-none"
                      />
                    </td>
                    <td className="px-2 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => onChangeAnnexA(annexA.filter((r) => r.id !== row.id))}
                        className="rounded p-1 text-[#A2A096] hover:bg-[#FCEAEA] hover:text-[#9E2A2B]"
                        title="Elimina riga"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB B — Requisiti Elenco Aperto */}
      {activeTab === 'B' && (
        <div className="rounded-[4px] border border-[#DCD9CE] bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEAE2] bg-[#FBFBF9] px-4 py-2.5">
            <span className="text-[12px] font-semibold text-[#141413]">
              Allegato B — Requisiti oggettivi e non negoziabili di qualificazione all’Elenco Aperto
            </span>
            <button
              type="button"
              onClick={addAnnexBItem}
              className="inline-flex items-center gap-1 rounded border border-dashed border-[#B9B5A6] bg-white px-2 py-1 font-mono text-[10px] font-medium text-[#3A3934] hover:border-[#141413]"
            >
              <Plus className="h-3 w-3" /> Aggiungi requisito
            </button>
          </div>
          <div className="divide-y divide-[#F0EEE7]">
            {annexB.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 px-4 py-3 hover:bg-[#FBFBF9]"
              >
                <button
                  type="button"
                  onClick={() =>
                    onChangeAnnexB(
                      annexB.map((i) => (i.id === item.id ? { ...i, checked: !i.checked } : i))
                    )
                  }
                  title="Spunta se requisito condiviso tra le Parti"
                  className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                    item.checked
                      ? 'border-[#1F6B5C] bg-[#1F6B5C] text-white'
                      : 'border-[#B9B5A6] bg-white'
                  }`}
                >
                  {item.checked && <Check className="h-3 w-3" strokeWidth={2.8} />}
                </button>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#F0EFE9] px-1.5 py-[1px] font-mono text-[9.5px] font-semibold uppercase text-[#4D4C45]">
                      {item.category}
                    </span>
                    {item.mandatory && (
                      <span className="font-mono text-[9.5px] text-[#9E2A2B]">Obbligatorio</span>
                    )}
                    <span className="font-mono text-[9.5px] text-[#7C7A70]">
                      Verifica: {item.verifiedBy}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={item.requirement}
                    onChange={(e) =>
                      onChangeAnnexB(
                        annexB.map((i) =>
                          i.id === item.id ? { ...i, requirement: e.target.value } : i
                        )
                      )
                    }
                    className="w-full bg-transparent text-[12.5px] text-[#141413] outline-none focus:underline"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onChangeAnnexB(annexB.filter((i) => i.id !== item.id))}
                  className="rounded p-1 text-[#A2A096] hover:bg-[#FCEAEA] hover:text-[#9E2A2B]"
                  title="Elimina requisito"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB C — Flussi informativi e separazione contabile */}
      {activeTab === 'C' && (
        <div className="rounded-[4px] border border-[#DCD9CE] bg-white overflow-hidden">
          <div className="border-b border-[#ECEAE2] bg-[#FBFBF9] px-4 py-2.5">
            <span className="text-[12px] font-semibold text-[#141413]">
              Allegato C — Matrice di separazione amministrativa, contabile e assenza intermediazione (Art. 10)
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#E5E3DA] bg-[#F8F7F4] font-mono text-[9.5px] uppercase tracking-wider text-[#66645C]">
                  <th className="px-3 py-2.5">Tipologia Flusso</th>
                  <th className="px-3 py-2.5">Origine → Destinazione</th>
                  <th className="px-3 py-2.5">Ruolo Startup</th>
                  <th className="px-3 py-2.5">Titolo fiscale</th>
                  <th className="px-3 py-2.5">CIG / L. 136/2010</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EEE7]">
                {annexC.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FBFBF9]">
                    <td className="px-3 py-2.5 font-medium text-[#141413]">{row.flowType}</td>
                    <td className="px-3 py-2.5 text-[#4D4C45]">
                      <div>{row.origin}</div>
                      <div className="font-mono text-[10px] text-[#7C7A70]">
                        → {row.destination}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-[#3E5A47]">
                      <input
                        type="text"
                        value={row.startupRole}
                        onChange={(e) =>
                          onChangeAnnexC(
                            annexC.map((r) =>
                              r.id === row.id ? { ...r, startupRole: e.target.value } : r
                            )
                          )
                        }
                        className="w-full bg-transparent text-[11.5px] outline-none focus:underline"
                      />
                    </td>
                    <td className="px-3 py-2.5 text-[11.5px] text-[#57564F]">{row.document}</td>
                    <td className="px-3 py-2.5">
                      <input
                        type="text"
                        value={row.cigRequired}
                        onChange={(e) =>
                          onChangeAnnexC(
                            annexC.map((r) =>
                              r.id === row.id ? { ...r, cigRequired: e.target.value } : r
                            )
                          )
                        }
                        className="w-full rounded border border-[#E5E3DA] bg-[#FBFBF9] px-2 py-1 font-mono text-[10.5px] text-[#3A3934] outline-none focus:border-[#141413]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB D — Framework FNLC */}
      {activeTab === 'D' && (
        <div className="rounded-[4px] border border-[#DCD9CE] bg-white overflow-hidden">
          <div className="border-b border-[#ECEAE2] bg-[#FBFBF9] px-4 py-2.5">
            <span className="text-[12px] font-semibold text-[#141413]">
              Allegato D — Framework di Misurazione dell’Impatto & Pista di Controllo FNLC (Reg. UE 2021/1060 art. 95)
            </span>
          </div>
          <div className="divide-y divide-[#ECEAE2]">
            {annexD.map((stage) => (
              <div key={stage.id} className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12">
                <div className="md:col-span-3">
                  <div className="font-mono text-[10.5px] font-semibold text-[#141413]">
                    {stage.phase}
                  </div>
                  <input
                    type="text"
                    value={stage.duration}
                    onChange={(e) =>
                      onChangeAnnexD(
                        annexD.map((s) =>
                          s.id === stage.id ? { ...s, duration: e.target.value } : s
                        )
                      )
                    }
                    className="mt-1 w-full bg-transparent font-mono text-[10px] text-[#7C7A70] outline-none focus:text-[#141413]"
                  />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#8A887E]">
                    Condizione / Deliverable
                  </div>
                  <p className="text-[12px] leading-snug text-[#3A3934]">{stage.condition}</p>
                  <div className="pt-1 font-mono text-[9.5px] text-[#3E5A47]">
                    Audit trail: {stage.auditEvidence}
                  </div>
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-[#1D4E89]">
                    Soglia minima di successo [•] (da concordare)
                  </label>
                  <input
                    type="text"
                    value={stage.threshold}
                    onChange={(e) =>
                      onChangeAnnexD(
                        annexD.map((s) =>
                          s.id === stage.id ? { ...s, threshold: e.target.value } : s
                        )
                      )
                    }
                    placeholder="Es. min. 100 Voucher riscattati, 15 Operatori iscritti, 4 Eventi..."
                    className={`w-full rounded border px-2.5 py-1.5 font-mono text-[11px] outline-none ${
                      stage.threshold.trim()
                        ? 'border-[#BBDAD3] bg-[#EDF5F3]/60 text-[#154E43]'
                        : 'border-dotted border-[#8CB0D8] bg-[#F8FBFF] text-[#141413] placeholder:text-[#8BA3BF]'
                    }`}
                  />
                  <div className="text-[10.5px] text-[#7C7A70]">
                    Rilevanza FNLC: {stage.fnlcRelevance}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
