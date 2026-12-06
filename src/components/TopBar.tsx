import React from 'react';
import {
  BookOpen,
  Download,
  FileText,
  History,
  Layers,
  Menu,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import { PARTIES, PARTY_ORDER } from '../data/protocolV4';
import { PartyId, ViewMode } from '../types/protocol';

interface TopBarProps {
  activeParty: PartyId;
  onSelectParty: (party: PartyId) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onOpenDesignSystem: () => void;
  onOpenExport: () => void;
  onOpenActivity: () => void;
  onOpenSearch: () => void;
  onToggleMobileIndex: () => void;
  activityCount: number;
  openAlertsCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeParty,
  onSelectParty,
  viewMode,
  onChangeViewMode,
  onOpenDesignSystem,
  onOpenExport,
  onOpenActivity,
  onOpenSearch,
  onToggleMobileIndex,
  activityCount,
  openAlertsCount,
}) => {
  const currentParty = PARTIES[activeParty];

  return (
    <header className="no-print sticky top-0 z-40 h-[60px] w-full border-b border-[#E5E3DA] bg-[#FBFBF9]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
        {/* Left: Brand & Mobile Index */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileIndex}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E3DA] bg-white text-[#4D4C45] hover:border-[#C9C6B9] hover:text-[#141413] lg:hidden"
            aria-label="Apri indice articoli"
          >
            <Menu className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <a
            href="#epigrafe"
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#141413]/15 bg-[#141413] text-[#FBFBF9] transition-transform group-hover:scale-[1.02]">
              <Scale className="h-3.5 w-3.5" strokeWidth={1.7} />
            </div>
            <div className="hidden sm:flex flex-col leading-tight min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[#141413]">
                  SharedValue Pilota
                </span>
                <span className="rounded border border-[#D8D5C9] bg-[#F4F3EE] px-1.5 py-[1px] font-mono text-[10px] font-medium text-[#57564F]">
                  V4
                </span>
              </div>
              <span className="truncate text-[10.5px] text-[#7C7A70]">
                Lavagna Editoriale Tri-Partito
              </span>
            </div>
          </a>
        </div>

        {/* Center: Minimalist View Mode Switcher */}
        <nav
          aria-label="Modalità di visualizzazione"
          className="flex items-center rounded-lg border border-[#E5E3DA] bg-[#F3F2EC] p-0.5"
        >
          {(
            [
              { id: 'board', label: 'Lavagna', icon: Layers, title: 'Testo V4 + Spazi Guida Operativa' },
              { id: 'clean', label: 'Testo Puro', icon: FileText, title: 'Solo testo formale del Protocollo' },
              { id: 'audit', label: 'Audit & Gap', icon: Sparkles, title: 'Solo spazi vuoti, rischi e campi [•]' },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = viewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.title}
                onClick={() => onChangeViewMode(item.id)}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-all ${
                  active
                    ? 'bg-white text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.06)] ring-1 ring-[#E5E3DA]/80'
                    : 'text-[#66645C] hover:text-[#141413]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={active ? 1.8 : 1.5} />
                <span className="hidden md:inline">{item.label}</span>
                {item.id === 'audit' && openAlertsCount > 0 && (
                  <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#9E2A2B]/12 px-1 font-mono text-[9.5px] font-semibold text-[#9E2A2B]">
                    {openAlertsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Party Identity Switcher + Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Active Party Segmented Selector */}
          <div
            className="flex items-center gap-0.5 rounded-lg border bg-white p-0.5 transition-colors"
            style={{ borderColor: currentParty.borderColor }}
            title={`Stai operando come: ${currentParty.fullName}`}
          >
            <span className="hidden xl:inline-block pl-2 pr-1 font-mono text-[9.5px] uppercase tracking-wider text-[#8A887E]">
              Parte:
            </span>
            {PARTY_ORDER.map((pid) => {
              const p = PARTIES[pid];
              const isSelected = activeParty === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onSelectParty(pid)}
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-[11.5px] font-medium transition-all ${
                    isSelected ? 'text-white shadow-xs' : 'text-[#57564F] hover:bg-[#F4F3EE]'
                  }`}
                  style={isSelected ? { backgroundColor: p.color } : undefined}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full font-mono text-[9.5px] font-semibold ${
                      isSelected ? 'bg-white/20 text-white' : 'text-white'
                    }`}
                    style={!isSelected ? { backgroundColor: p.color } : undefined}
                  >
                    {p.monogram}
                  </span>
                  <span className="hidden lg:inline">{p.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search button */}
          <button
            type="button"
            onClick={onOpenSearch}
            title="Cerca nel Protocollo (⌘K)"
            className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E5E3DA] bg-white px-2 text-[#57564F] transition-colors hover:border-[#C9C6B9] hover:text-[#141413]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
            <kbd className="hidden 2xl:inline font-mono text-[10px] text-[#8A887E]">⌘K</kbd>
          </button>

          {/* DESIGN.md Drawer Button */}
          <button
            type="button"
            onClick={onOpenDesignSystem}
            title="Apri legenda visiva DESIGN.md"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-dashed border-[#C9C6B9] bg-[#F4F3EE] px-2.5 font-mono text-[11px] font-medium text-[#3A3934] transition-colors hover:border-[#141413]/40 hover:bg-[#ECEAE2]"
          >
            <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span className="hidden sm:inline">DESIGN.md</span>
          </button>

          {/* Activity Log Button */}
          <button
            type="button"
            onClick={onOpenActivity}
            title="Registro modifiche delle Parti"
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E3DA] bg-white text-[#57564F] transition-colors hover:border-[#C9C6B9] hover:text-[#141413]"
          >
            <History className="h-3.5 w-3.5" strokeWidth={1.6} />
            {activityCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#141413] px-1 font-mono text-[9px] font-medium text-white">
                {activityCount > 99 ? '99+' : activityCount}
              </span>
            )}
          </button>

          {/* Export Button */}
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#141413] px-2.5 sm:px-3 text-[12px] font-medium text-[#FBFBF9] transition-colors hover:bg-[#2C2C2A]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span className="hidden sm:inline">Esporta</span>
          </button>
        </div>
      </div>
    </header>
  );
};
