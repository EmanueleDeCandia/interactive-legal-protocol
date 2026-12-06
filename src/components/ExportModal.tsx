import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  Printer,
  ShieldAlert,
  Upload,
  X,
} from 'lucide-react';
import {
  ARCHETYPE_SPECS,
  PARTIES,
  PARTY_ORDER,
  PLACEHOLDER_DEFS,
  PROTOCOL_SECTIONS,
  STATUS_META,
} from '../data/protocolV4';
import { BoardState } from '../types/protocol';
import { resolvePlaceholdersText } from '../utils/diff';
import { getEffectiveClauseEdit } from '../utils/protocolHelpers';

interface ExportModalProps {
  open: boolean;
  state: BoardState;
  onClose: () => void;
  onImportJson: (parsed: BoardState) => void;
  onPrintClean: () => void;
}

type ExportTab = 'consolidated' | 'audit' | 'json';

export const ExportModal: React.FC<ExportModalProps> = ({
  open,
  state,
  onClose,
  onImportJson,
  onPrintClean,
}) => {
  const [tab, setTab] = useState<ExportTab>('consolidated');
  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const consolidatedMd = useMemo(() => {
    const lines: string[] = [];
    for (const sec of PROTOCOL_SECTIONS) {
      if (sec.id === 'epigrafe') {
        lines.push(`# ${sec.title}`);
        if (sec.subtitle) lines.push(`### ${sec.subtitle}`);
        lines.push('');
      } else {
        const bind = sec.binding ? ' [clausola vincolante]' : '';
        lines.push(`## ${sec.title}${bind}`);
        lines.push('');
      }
      if (sec.introText) {
        lines.push(sec.introText);
        lines.push('');
      }
      for (const item of sec.items) {
        const edit = getEffectiveClauseEdit(state.edits[item.id]);
        const body = edit
          ? edit.proposedText
          : resolvePlaceholdersText(item.originalText, state.placeholders);
        const approvalTag = edit
          ? PARTY_ORDER.every((p) => edit.approvals[p])
            ? ''
            : ` *(redline proposta da ${PARTIES[edit.author].shortName} — consenso ${
                PARTY_ORDER.filter((p) => edit.approvals[p]).length
              }/3)*`
          : '';

        if (item.kind === 'definition' && item.term) {
          lines.push(`- ${item.term}: ${body}${approvalTag}`);
        } else if (item.kind === 'bullet') {
          lines.push(`- ${body}${approvalTag}`);
        } else if (item.kind === 'letter' || item.kind === 'numbered') {
          lines.push(`${item.marker} ${body}${approvalTag}`);
        } else {
          lines.push(`${body}${approvalTag}`);
        }
      }
      if (sec.id === 'premesse') {
        lines.push('');
        lines.push('**SI CONVIENE E SI STIPULA QUANTO SEGUE**');
      }

      const promoted = state.slots.filter(
        (s) => s.anchorSectionId === sec.id && s.promotedToText && s.draftContent.trim()
      );
      if (promoted.length > 0) {
        lines.push('');
        for (const sl of promoted) {
          const cons = PARTY_ORDER.filter((p) => sl.approvals[p]).length;
          lines.push(`> **[Integrazione ${sl.code} — ${sl.draftTitle || sl.title} | Intesa ${cons}/3]**`);
          lines.push(`> ${sl.draftContent.replace(/\n/g, '\n> ')}`);
          lines.push('');
        }
      }
      lines.push('');
    }

    lines.push('---');
    lines.push('Letto, confermato e sottoscritto.');
    const luogo = state.placeholders['firma_luogo_data']?.value?.trim() || '[•]';
    lines.push(`Luogo e data: ${luogo}`);
    for (const pid of PARTY_ORDER) {
      const sig = state.signatures[pid];
      const nameStr = sig.signerName ? ` — ${sig.signerName}` : ' ______________________________';
      const delib = sig.deliberaRef ? ` (${sig.deliberaRef})` : '';
      lines.push(`Per ${PARTIES[pid].fullName}:${nameStr}${delib}`);
    }
    return lines.join('\n');
  }, [state]);

  const auditMd = useMemo(() => {
    const lines: string[] = [
      '# REPORT DI AUDIT GIURIDICO — Protocollo_dIntesa_Pilota_SharedValue_V4',
      `Generato il: ${new Date().toLocaleString('it-IT')}`,
      '',
      '## 1. Stato Campi Aperti [•]',
      ...Object.values(PLACEHOLDER_DEFS).map((def) => {
        const val = state.placeholders[def.id]?.value?.trim();
        return `- **${def.label}**: ${val ? `\`${val}\` ✅` : '`[•]` ⚠ DA COMPILARE'}`;
      }),
      '',
      '## 2. Modifiche Redline Proposte sul Testo V4',
    ];

    const editEntries = Object.values(state.edits).flat();
    if (editEntries.length === 0) {
      lines.push('_Nessuna modifica redline attualmente proposta sul testo V4._');
    } else {
      for (const ed of editEntries) {
        const cons = PARTY_ORDER.filter((p) => ed.approvals[p])
          .map((p) => PARTIES[p].label)
          .join(', ');
        lines.push(
          `- **Comma \`${ed.itemId}\`** (proposto da ${PARTIES[ed.author].shortName} · Intesa: ${
            cons || 'nessuna'
          }): ${ed.proposedText}${ed.rationale ? ` — _Motivazione: ${ed.rationale}_` : ''}`
        );
      }
    }

    lines.push('', '## 3. Spazi di Perfezionamento & Guida Operativa');
    for (const sl of state.slots) {
      const spec = ARCHETYPE_SPECS[sl.archetype];
      const st = STATUS_META[sl.status].label;
      const cons = PARTY_ORDER.filter((p) => sl.approvals[p]).length;
      lines.push(`### [${spec.code}] ${sl.code} — ${sl.title}`);
      lines.push(
        `- **Priorità**: ${sl.priority.toUpperCase()} | **Stato**: ${st} | **Intesa**: ${cons}/3 | **Integrato**: ${
          sl.promotedToText ? 'Sì' : 'No'
        }`
      );
      if (sl.legalBasis.length) {
        lines.push(`- **Riferimenti**: ${sl.legalBasis.join('; ')}`);
      }
      lines.push(`- **Nota**: ${sl.subtitle}`);
      if (sl.draftContent.trim()) {
        lines.push(`- **Bozza redatta dalle Parti**:\n\n> ${sl.draftContent.replace(/\n/g, '\n> ')}`);
      } else {
        lines.push(`- **Bozza**: _[Spazio vuoto da compilare]_`);
      }
      lines.push('');
    }
    return lines.join('\n');
  }, [state]);

  const jsonSnapshot = useMemo(() => JSON.stringify(state, null, 2), [state]);

  if (!open) return null;

  const activeContent =
    tab === 'consolidated' ? consolidatedMd : tab === 'audit' ? auditMd : jsonSnapshot;
  const filename =
    tab === 'consolidated'
      ? 'Protocollo_SharedValue_V4_Consolidato.md'
      : tab === 'audit'
      ? 'Protocollo_SharedValue_V4_Audit_Giuridico.md'
      : 'Protocollo_SharedValue_V4_Sessione.json';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as BoardState;
        if (!parsed || !Array.isArray(parsed.slots) || typeof parsed.edits !== 'object') {
          throw new Error('Struttura file JSON non valida.');
        }
        onImportJson(parsed);
        onClose();
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Errore lettura JSON');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#141413]/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative flex max-h-[86vh] w-full max-w-[760px] flex-col overflow-hidden rounded-[6px] border border-[#E5E3DA] bg-[#FBFBF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DA] bg-white px-5 py-4">
          <div>
            <h2 className="text-[15px] font-semibold text-[#141413]">
              Esporta, Condividi o Stampa il Protocollo
            </h2>
            <p className="text-[11.5px] text-[#7C7A70]">
              Scambia la sessione JSON tra Startup, Unione Montana e Regione Marche oppure scarica
              il testo in Markdown / PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-[#57564F] hover:bg-[#F4F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DA] bg-[#F4F3EE] px-5 py-2.5">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'consolidated', label: 'Testo Consolidato (.md)', icon: FileText },
                { id: 'audit', label: 'Report Audit Giuridico (.md)', icon: ShieldAlert },
                { id: 'json', label: 'Snapshot Condiviso (.json)', icon: FileCode2 },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                    tab === t.id
                      ? 'bg-[#141413] text-white'
                      : 'bg-white text-[#4D4C45] hover:text-[#141413] border border-[#DCD9CE]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onPrintClean}
            className="inline-flex items-center gap-1.5 rounded border border-[#141413] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
          >
            <Printer className="h-3.5 w-3.5" /> Stampa / PDF
          </button>
        </div>

        {/* Preview */}
        <div className="flex-1 overflow-auto p-5">
          <pre className="max-h-[45vh] overflow-auto rounded-[4px] border border-[#E5E3DA] bg-white p-4 font-mono text-[11px] leading-relaxed text-[#2D2C28] whitespace-pre-wrap break-words">
            {activeContent}
          </pre>

          {tab === 'json' && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded border border-dashed border-[#C9C6B9] bg-white px-4 py-3 text-[12px]">
              <div>
                <div className="font-medium text-[#141413]">Importa sessione da un’altra Parte</div>
                <div className="text-[11px] text-[#7C7A70]">
                  Carica un file <code>.json</code> ricevuto via PEC/email per visualizzare redline
                  e bozze altrui.
                </div>
                {importError && (
                  <p className="mt-1 font-mono text-[10.5px] text-[#9E2A2B]">{importError}</p>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded border border-[#141413]/30 bg-[#F4F3EE] px-3 py-1.5 text-[11.5px] font-medium text-[#141413] hover:bg-[#ECEAE2]"
              >
                <Upload className="h-3.5 w-3.5" /> Importa .json
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E5E3DA] bg-white px-5 py-3.5">
          <span className="font-mono text-[10.5px] text-[#7C7A70]">{filename}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-[#DCD9CE] bg-white px-3 py-1.5 text-[12px] font-medium text-[#3A3934] hover:bg-[#F4F3EE]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1F6B5C]" /> Copiato
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copia testo
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded bg-[#141413] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#2C2C2A]"
            >
              <Download className="h-3.5 w-3.5" /> Scarica file
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
