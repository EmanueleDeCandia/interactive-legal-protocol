import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  GitBranch,
  Scale,
} from 'lucide-react';
import { OPEN_HOUSE_CHECKS } from '../data/protocolV4';

/* 1. Benchmark & Cost Comparator (Premessa c vs Art. 16) */
interface BenchmarkComparatorProps {
  events: number;
  onChangeEvents: (n: number) => void;
}

export const BenchmarkComparator: React.FC<BenchmarkComparatorProps> = ({
  events,
  onChangeEvents,
}) => {
  const marcheStorieReg = events * 10000;
  const sharedValueReg = events * 2100;
  const unioneRef = events * 3000;
  const deltaReg = marcheStorieReg - sharedValueReg;

  const fmt = (n: number) =>
    new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="rounded-[4px] border border-[#E5E3DA] bg-[#FBFBF9] p-4 font-sans">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-3.5 w-3.5 text-[#141413]" strokeWidth={1.7} />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#141413]">
            Simulatore Benchmark · Premessa c) vs Art. 16
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <label htmlFor="ev-slider" className="font-mono text-[11px] text-[#57564F]">
            Eventi ipotizzati:{' '}
            <strong className="text-[#141413]">{events}</strong>
          </label>
          <input
            id="ev-slider"
            type="range"
            min={1}
            max={30}
            value={events}
            onChange={(e) => onChangeEvents(Number(e.target.value))}
            className="h-1 w-24 cursor-pointer accent-[#141413]"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        {/* Bar 1: MarcheStorie */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[11.5px]">
            <span className="text-[#4D4C45]">
              Benchmark storico <strong>MarcheStorie</strong> (quota Regione: 10.000 €/Evento)
            </span>
            <span className="font-mono font-semibold text-[#4D4C45]">{fmt(marcheStorieReg)}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE8DF]">
            <div className="h-full rounded-full bg-[#8A887E]" style={{ width: '100%' }} />
          </div>
        </div>

        {/* Bar 2: SharedValue Regime Regione */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[11.5px]">
            <span className="text-[#1D4E89]">
              Parametro <strong>Regione Marche</strong> a regime / FNLC (2.100 €/Evento ·{' '}
              <span className="font-mono text-[10.5px] font-semibold">-79%</span>)
            </span>
            <span className="font-mono font-semibold text-[#1D4E89]">{fmt(sharedValueReg)}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE8DF]">
            <div className="h-full rounded-full bg-[#1D4E89]" style={{ width: '21%' }} />
          </div>
        </div>

        {/* Bar 3: Co-finanziamento Unione */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[11.5px]">
            <span className="text-[#1F6B5C]">
              Parametro co-finanziamento <strong>Unione</strong> (3.000 €/Evento + servizi digitali)
            </span>
            <span className="font-mono font-semibold text-[#1F6B5C]">{fmt(unioneRef)}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE8DF]">
            <div className="h-full rounded-full bg-[#1F6B5C]" style={{ width: '30%' }} />
          </div>
        </div>

        {/* Bar 4: Fase Pilota Art. 16 */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[11.5px]">
            <span className="text-[#141413]">
              <strong>Fase Pilota attuale</strong> (Art. 16 — Invarianza della spesa pubblica)
            </span>
            <span className="font-mono font-semibold text-[#141413]">0 €</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full border border-dashed border-[#C9C6B9] bg-white">
            <div className="h-full w-0 bg-[#141413]" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEAE2] pt-2.5 text-[11px] text-[#57564F]">
        <span>
          Differenziale teorico Regione su {events} {events === 1 ? 'evento' : 'eventi'}:{' '}
          <strong className="font-mono text-[#1F6B5C]">−{fmt(deltaReg)}</strong>
        </span>
        <span className="font-mono text-[10px] text-[#9E2A2B]">
          ⚠ Vedi ALERT-01 qui sotto per armonizzare con Art. 16
        </span>
      </div>
    </div>
  );
};

/* 2. EU Open-House Diagnostic Checklist (Art. 9) */
interface OpenHouseCheckerProps {
  checks: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
}

export const OpenHouseChecker: React.FC<OpenHouseCheckerProps> = ({
  checks,
  onToggleCheck,
}) => {
  const checkedCount = OPEN_HOUSE_CHECKS.filter((c) => checks[c.id]).length;
  const allOk = checkedCount === OPEN_HOUSE_CHECKS.length;

  return (
    <div className="rounded-[4px] border border-[#E5E3DA] bg-[#FBFBF9] p-4 font-sans">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Scale className="h-3.5 w-3.5 text-[#3E5A47]" strokeWidth={1.7} />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#141413]">
            Test Diagnostico UE «Open-House» · Falk Pharma / Tirkkonen
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
            allOk
              ? 'border-[#BBDAD3] bg-[#E8F4F1] text-[#1F6B5C]'
              : 'border-[#E4CFA8] bg-[#FBF7F0] text-[#9A5B13]'
          }`}
        >
          {allOk ? (
            <>
              <CheckCircle2 className="h-3 w-3" /> 4/4 Escluso da appalto
            </>
          ) : (
            <>
              <AlertCircle className="h-3 w-3" /> {checkedCount}/4 · Requisito da presidiare
            </>
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {OPEN_HOUSE_CHECKS.map((item) => {
          const active = Boolean(checks[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleCheck(item.id)}
              className={`flex items-start gap-2.5 rounded border p-2.5 text-left transition-colors ${
                active
                  ? 'border-[#C5D8CD] bg-white'
                  : 'border-dashed border-[#DFCCA8] bg-[#FBF7F0]/70 hover:bg-white'
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                  active
                    ? 'border-[#1F6B5C] bg-[#1F6B5C] text-white'
                    : 'border-[#B9B5A6] bg-white'
                }`}
              >
                {active && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              </span>
              <div className="min-w-0">
                <div className="text-[12px] font-semibold leading-snug text-[#141413]">
                  {item.title}
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] text-[#3E5A47]">
                  {item.caseLaw}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#57564F]">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* 3. Interactive Stage-Gate Roadmap (Art. 15) */
interface StageGateBoardProps {
  rientroDays: string;
  commDays: string;
}

const PHASES = [
  {
    code: 'FASE 0',
    title: 'Preparazione',
    summary: 'Delibere attuative, atto privacy GDPR (art. 26/28), avviso pubblico Elenco Aperto, nomina Cabina di Regia.',
    gate: 'Prerequisiti normativi e avvio operativo',
  },
  {
    code: 'FASE 1',
    title: 'Pilota',
    summary: 'Erogazione primi Voucher Welfare, Matching Grant, realizzazione Eventi Spettacolo e attivazione Digital Hub.',
    gate: 'Soglie intermedie Voucher / pernottamenti',
  },
  {
    code: 'FASE 2',
    title: 'Validazione',
    summary: 'Confronto KPI con benchmark MarcheStorie, audit trail indipendente, verifica assenza doppio finanziamento.',
    gate: 'Metodologia verificabile ex art. 95 CPR',
  },
  {
    code: 'FASE 3',
    title: 'Estensione / Scala',
    summary: 'Relazione conclusiva, interlocuzione Commissione Europea per schema FNLC e valutazione nuovi accordi.',
    gate: 'Accordo scritto per eventuale continuità',
  },
];

export const StageGateBoard: React.FC<StageGateBoardProps> = ({
  rientroDays,
  commDays,
}) => {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const current = PHASES[selectedPhase];

  return (
    <div className="rounded-[4px] border border-[#E5E3DA] bg-[#FBFBF9] p-4 font-sans">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="h-3.5 w-3.5 text-[#141413]" strokeWidth={1.7} />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#141413]">
            Mappa Stage-Gate Interattiva · Art. 15
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#66645C]">
          Notifica atto motivato:{' '}
          <strong className={commDays ? 'text-[#1D4E89]' : 'text-[#9E2A2B]'}>
            {commDays ? `${commDays} gg` : '[•] gg'}
          </strong>
        </span>
      </div>

      {/* Horizontal Stepper */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {PHASES.map((ph, idx) => {
          const isSel = selectedPhase === idx;
          return (
            <button
              key={ph.code}
              type="button"
              onClick={() => setSelectedPhase(idx)}
              className={`relative flex flex-col items-start rounded border p-2.5 text-left transition-all ${
                isSel
                  ? 'border-[#141413] bg-[#141413] text-white'
                  : 'border-[#E5E3DA] bg-white text-[#3A3934] hover:border-[#B9B5A6]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`font-mono text-[9.5px] font-semibold tracking-wider ${
                    isSel ? 'text-white/75' : 'text-[#8A887E]'
                  }`}
                >
                  {ph.code}
                </span>
                {idx < PHASES.length - 1 && (
                  <ArrowRight
                    className={`hidden sm:block h-3 w-3 ${
                      isSel ? 'text-white/60' : 'text-[#C9C6B9]'
                    }`}
                  />
                )}
              </div>
              <span className="mt-1 text-[12.5px] font-semibold">{ph.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Phase Detail */}
      <div className="mt-2.5 rounded border border-[#E5E3DA] bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12.5px] font-semibold text-[#141413]">
            {current.code} — {current.title}
          </span>
          <span className="rounded bg-[#F4F3EE] px-2 py-0.5 font-mono text-[9.5px] text-[#4D4C45]">
            Gate: {current.gate}
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-[#57564F]">{current.summary}</p>

        {/* 4 Decision Outcomes */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 border-t border-[#F0EEE7] pt-2.5">
          <div className="rounded border border-[#C2DDD7] bg-[#EDF5F3]/60 px-2 py-1.5">
            <div className="font-mono text-[9.5px] font-semibold text-[#1F6B5C]">(a) Avanza</div>
            <div className="text-[10px] text-[#4D4C45]">Soglie raggiunte</div>
          </div>
          <div className="rounded border border-[#E4CFA8] bg-[#FBF7F0]/70 px-2 py-1.5">
            <div className="font-mono text-[9.5px] font-semibold text-[#9A5B13]">
              (b) Stop & revisione
            </div>
            <div className="text-[10px] text-[#4D4C45]">
              Rientro:{' '}
              <strong className="font-mono">{rientroDays ? `${rientroDays} gg` : '[•] gg'}</strong>
            </div>
          </div>
          <div className="rounded border border-[#C3D5EB] bg-[#EEF3F9]/70 px-2 py-1.5">
            <div className="font-mono text-[9.5px] font-semibold text-[#1D4E89]">
              (c) Modifica
            </div>
            <div className="text-[10px] text-[#4D4C45]">Riduce perimetro</div>
          </div>
          <div className="rounded border border-[#E4C2C2] bg-[#FCF5F5] px-2 py-1.5">
            <div className="font-mono text-[9.5px] font-semibold text-[#9E2A2B]">
              (d) Termina
            </div>
            <div className="text-[10px] text-[#4D4C45]">Senza penali</div>
          </div>
        </div>
      </div>
    </div>
  );
};
