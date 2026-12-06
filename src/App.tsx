import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  FilePlus2,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  TextCursorInput,
} from 'lucide-react';
import { ActivityDrawer } from './components/ActivityDrawer';
import { AddSlotModal } from './components/AddSlotModal';
import { AnnexWorkspace } from './components/AnnexWorkspace';
import { ClauseCard } from './components/ClauseCard';
import { DesignSystemDrawer } from './components/DesignSystemDrawer';
import { ExportModal } from './components/ExportModal';
import { GuidanceSlotCard } from './components/GuidanceSlotCard';
import { IndexFilter, IndexRail } from './components/IndexRail';
import {
  BenchmarkComparator,
  OpenHouseChecker,
  StageGateBoard,
} from './components/InteractiveWidgets';
import { SearchModal } from './components/SearchModal';
import { SignatureBlock } from './components/SignatureBlock';
import { TopBar } from './components/TopBar';
import {
  ARCHETYPE_SPECS,
  INITIAL_ANNEX_A,
  INITIAL_ANNEX_B,
  INITIAL_ANNEX_C,
  INITIAL_ANNEX_D,
  INITIAL_GUIDANCE_SLOTS,
  OPEN_HOUSE_CHECKS,
  PARTIES,
  PARTY_ORDER,
  PLACEHOLDER_DEFS,
  PROTOCOL_SECTIONS,
} from './data/protocolV4';
import {
  ActivityItem,
  BoardState,
  ClauseEdit,
  CommentEntry,
  GuidanceArchetype,
  GuidancePriority,
  GuidanceSlot,
  PartyId,
  SlotStatus,
  ViewMode,
} from './types/protocol';
import {
  getEffectiveClauseEdit,
  hasClauseConsensus,
  normalizeBoardState,
} from './utils/protocolHelpers';

const STORAGE_KEY = 'sharedvalue_protocol_v4_board_state_v1';

function createInitialState(): BoardState {
  const ohMap: Record<string, boolean> = {};
  for (const c of OPEN_HOUSE_CHECKS) {
    ohMap[c.id] = c.verified;
  }
  return {
    schemaVersion: 2,
    updatedAt: new Date().toISOString(),
    activeParty: 'regione',
    edits: {},
    clauseComments: {},
    placeholders: {},
    slots: INITIAL_GUIDANCE_SLOTS,
    annexA: INITIAL_ANNEX_A,
    annexB: INITIAL_ANNEX_B,
    annexC: INITIAL_ANNEX_C,
    annexD: INITIAL_ANNEX_D,
    openHouseChecks: ohMap,
    benchmarkEvents: 10,
    activity: [],
    signatures: {
      startup: { signerName: '', roleTitle: '', deliberaRef: '', signed: false },
      unione: { signerName: '', roleTitle: '', deliberaRef: '', signed: false },
      regione: { signerName: '', roleTitle: '', deliberaRef: '', signed: false },
    },
  };
}

function loadState(): BoardState {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return normalizeBoardState(parsed, base);
  } catch {
    return base;
  }
}

export function App() {
  const [state, setState] = useState<BoardState>(loadState);
  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [indexFilter, setIndexFilter] = useState<IndexFilter>('all');
  const [auditArchetypeFilter, setAuditArchetypeFilter] = useState<
    GuidanceArchetype | 'all' | 'empty' | 'done'
  >('all');
  const [activeSectionId, setActiveSectionId] = useState<string>('epigrafe');
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [designDrawerOpen, setDesignDrawerOpen] = useState(false);
  const [activityDrawerOpen, setActivityDrawerOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [addSlotModal, setAddSlotModal] = useState<{ open: boolean; sectionId?: string }>({
    open: false,
  });
  const [showGuidesKey, setShowGuidesKey] = useState<{ version: number; expanded: boolean }>({
    version: 0,
    expanded: false,
  });
  const [toast, setToast] = useState<string | null>(null);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Keyboard shortcuts (Cmd/Ctrl+K search, Esc close overlays)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setDesignDrawerOpen(false);
        setActivityDrawerOpen(false);
        setExportModalOpen(false);
        setAddSlotModal({ open: false });
        setMobileIndexOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy for left index rail
  useEffect(() => {
    if (viewMode === 'audit') return;
    const ids = [...PROTOCOL_SECTIONS.map((s) => s.id), 'allegati', 'firma'];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode]);

  const appendLog = (
    prev: BoardState,
    action: ActivityItem['action'],
    targetLabel: string,
    summary: string
  ): ActivityItem[] => {
    const entry: ActivityItem = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      party: prev.activeParty,
      action,
      targetLabel,
      summary,
    };
    return [entry, ...prev.activity].slice(0, 150);
  };

  /* State Mutators */
  const handleSelectParty = (party: PartyId) => {
    setState((prev) => ({ ...prev, activeParty: party }));
    notify(`Parte attiva: ${PARTIES[party].fullName}`);
  };

  const handleSaveEdit = (
    itemId: string,
    proposedText: string,
    rationale: string,
    sectionCode: string,
    editId?: string
  ) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existingList = prev.edits[itemId] || [];
      const approvals: Record<PartyId, boolean> = {
        startup: prev.activeParty === 'startup',
        unione: prev.activeParty === 'unione',
        regione: prev.activeParty === 'regione',
      };

      let nextList: ClauseEdit[];
      if (editId && existingList.some((e) => e.id === editId)) {
        nextList = existingList.map((e) =>
          e.id === editId
            ? {
                ...e,
                proposedText,
                rationale,
                updatedAt: now,
                approvals,
              }
            : e
        );
      } else {
        const newRev: ClauseEdit = {
          id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          itemId,
          proposedText,
          rationale,
          author: prev.activeParty,
          createdAt: now,
          updatedAt: now,
          approvals,
        };
        nextList = [...existingList, newRev];
      }

      return {
        ...prev,
        updatedAt: now,
        edits: {
          ...prev.edits,
          [itemId]: nextList,
        },
        activity: appendLog(
          prev,
          'edit_clause',
          sectionCode,
          rationale
            ? `Modifica redline sul comma ${itemId}: "${rationale}"`
            : `Proposta modifica redline sul comma ${itemId}.`
        ),
      };
    });
    notify(`Redline salvata come ${PARTIES[state.activeParty].shortName}`);
  };

  const handleRevertEdit = (itemId: string, sectionCode: string, editId?: string) => {
    setState((prev) => {
      const nextEdits = { ...prev.edits };
      if (editId) {
        const filtered = (nextEdits[itemId] || []).filter((e) => e.id !== editId);
        if (filtered.length > 0) {
          nextEdits[itemId] = filtered;
        } else {
          delete nextEdits[itemId];
        }
      } else {
        delete nextEdits[itemId];
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        edits: nextEdits,
        activity: appendLog(
          prev,
          'revert_clause',
          sectionCode,
          editId
            ? `Rimossa una proposta redline sul comma ${itemId}.`
            : `Ripristinato il testo originale V4 del comma ${itemId}.`
        ),
      };
    });
    notify(editId ? 'Proposta redline rimossa' : 'Ripristinato testo originale V4');
  };

  const handleToggleEditApproval = (itemId: string, editId: string, sectionCode: string) => {
    setState((prev) => {
      const list = prev.edits[itemId];
      if (!list) return prev;
      const target = list.find((e) => e.id === editId);
      if (!target) return prev;
      const nextVal = !target.approvals[prev.activeParty];
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        edits: {
          ...prev.edits,
          [itemId]: list.map((e) =>
            e.id === editId
              ? { ...e, approvals: { ...e.approvals, [prev.activeParty]: nextVal } }
              : e
          ),
        },
        activity: appendLog(
          prev,
          'approve',
          sectionCode,
          nextVal
            ? `Approvata la modifica redline su ${itemId}.`
            : `Revocata approvazione sulla redline ${itemId}.`
        ),
      };
    });
  };

  const handleAddClauseComment = (
    itemId: string,
    text: string,
    sectionCode: string,
    parentId?: string
  ) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.clauseComments[itemId] || [];
      const entry: CommentEntry = {
        id: `cc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        author: prev.activeParty,
        text,
        createdAt: now,
        ...(parentId ? { parentId } : {}),
      };
      return {
        ...prev,
        updatedAt: now,
        clauseComments: {
          ...prev.clauseComments,
          [itemId]: [...existing, entry],
        },
        activity: appendLog(prev, 'comment', sectionCode, text),
      };
    });
  };

  const handleToggleResolveClauseComment = (
    itemId: string,
    commentId: string,
    sectionCode: string
  ) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.clauseComments[itemId] || [];
      const target = existing.find((c) => c.id === commentId);
      if (!target) return prev;
      const nextResolved = !target.resolved;
      return {
        ...prev,
        updatedAt: now,
        clauseComments: {
          ...prev.clauseComments,
          [itemId]: existing.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  resolved: nextResolved,
                  resolvedBy: nextResolved ? prev.activeParty : undefined,
                  resolvedAt: nextResolved ? now : undefined,
                }
              : c
          ),
        },
        activity: appendLog(
          prev,
          'comment',
          sectionCode,
          nextResolved
            ? `Risolta osservazione su ${itemId}.`
            : `Riaperta osservazione su ${itemId}.`
        ),
      };
    });
  };

  const handleUpdatePlaceholder = (placeholderId: string, value: string) => {
    const def = PLACEHOLDER_DEFS[placeholderId];
    setState((prev) => ({
      ...prev,
      placeholders: {
        ...prev.placeholders,
        [placeholderId]: {
          value,
          updatedBy: prev.activeParty,
          updatedAt: new Date().toISOString(),
        },
      },
      activity:
        value.trim() !== (prev.placeholders[placeholderId]?.value || '').trim()
          ? appendLog(
              prev,
              'placeholder',
              def?.sectionId.toUpperCase() || 'CAMPO',
              value.trim()
                ? `${def?.label || placeholderId} impostato a "${value.trim()}".`
                : `Svuotato campo ${def?.label || placeholderId}.`
            )
          : prev.activity,
    }));
  };

  const handleUpdateSlotDraft = (
    slotId: string,
    draftTitle: string,
    draftContent: string,
    status?: SlotStatus
  ) => {
    setState((prev) => {
      const target = prev.slots.find((s) => s.id === slotId);
      if (!target) return prev;
      const changed =
        target.draftContent !== draftContent || (target.draftTitle ?? '') !== draftTitle;
      const nextSlots = prev.slots.map((s) =>
        s.id === slotId
          ? {
              ...s,
              draftTitle,
              draftContent,
              status: status ?? s.status,
              lastEditedBy: prev.activeParty,
              lastEditedAt: new Date().toISOString(),
              approvals: changed
                ? {
                    startup: prev.activeParty === 'startup',
                    unione: prev.activeParty === 'unione',
                    regione: prev.activeParty === 'regione',
                  }
                : s.approvals,
            }
          : s
      );
      return {
        ...prev,
        slots: nextSlots,
        activity: changed
          ? appendLog(
              prev,
              'fill_slot',
              target.code,
              draftContent.trim()
                ? `Aggiornata bozza operativa in "${target.title}".`
                : `Svuotata bozza operativa in "${target.title}".`
            )
          : prev.activity,
      };
    });
  };

  const handleUpdateSlotStatus = (slotId: string, status: SlotStatus) => {
    setState((prev) => ({
      ...prev,
      slots: prev.slots.map((s) => (s.id === slotId ? { ...s, status } : s)),
    }));
  };

  const handleToggleSlotApproval = (slotId: string) => {
    setState((prev) => {
      const target = prev.slots.find((s) => s.id === slotId);
      if (!target) return prev;
      const nextVal = !target.approvals[prev.activeParty];
      return {
        ...prev,
        slots: prev.slots.map((s) =>
          s.id === slotId
            ? { ...s, approvals: { ...s.approvals, [prev.activeParty]: nextVal } }
            : s
        ),
        activity: appendLog(
          prev,
          'approve',
          target.code,
          nextVal
            ? `Approvata proposta operativa "${target.title}".`
            : `Revocata approvazione su "${target.title}".`
        ),
      };
    });
  };

  const handleTogglePromoteSlot = (slotId: string) => {
    setState((prev) => {
      const target = prev.slots.find((s) => s.id === slotId);
      if (!target) return prev;
      const nextPromoted = !target.promotedToText;
      return {
        ...prev,
        slots: prev.slots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                promotedToText: nextPromoted,
                status: nextPromoted ? 'integrato' : 'bozza',
              }
            : s
        ),
        activity: appendLog(
          prev,
          'promote_slot',
          target.code,
          nextPromoted
            ? `Integrata nel Protocollo la clausola "${target.draftTitle || target.title}".`
            : `Rimossa dal testo consolidato "${target.draftTitle || target.title}".`
        ),
      };
    });
    notify('Aggiornata integrazione nel testo consolidato');
  };

  const handleAddSlotComment = (slotId: string, text: string, parentId?: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.slots.find((s) => s.id === slotId);
      const entry: CommentEntry = {
        id: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        author: prev.activeParty,
        text,
        createdAt: now,
        ...(parentId ? { parentId } : {}),
      };
      return {
        ...prev,
        updatedAt: now,
        slots: prev.slots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                comments: [...s.comments, entry],
              }
            : s
        ),
        activity: appendLog(prev, 'comment', target?.code || 'GUIDA', text),
      };
    });
  };

  const handleToggleResolveSlotComment = (slotId: string, commentId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.slots.find((s) => s.id === slotId);
      if (!target) return prev;
      const existing = target.comments.find((c) => c.id === commentId);
      if (!existing) return prev;
      const nextResolved = !existing.resolved;
      return {
        ...prev,
        updatedAt: now,
        slots: prev.slots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                comments: s.comments.map((c) =>
                  c.id === commentId
                    ? {
                        ...c,
                        resolved: nextResolved,
                        resolvedBy: nextResolved ? prev.activeParty : undefined,
                        resolvedAt: nextResolved ? now : undefined,
                      }
                    : c
                ),
              }
            : s
        ),
        activity: appendLog(
          prev,
          'comment',
          target.code,
          nextResolved
            ? `Risolta discussione in "${target.title}".`
            : `Riaperta discussione in "${target.title}".`
        ),
      };
    });
  };

  const handleCreateCustomSlot = (payload: {
    anchorSectionId: string;
    archetype: GuidanceArchetype;
    priority: GuidancePriority;
    title: string;
    subtitle: string;
    description: string;
    legalBasis: string[];
    draftContent: string;
  }) => {
    setState((prev) => {
      const customCount = prev.slots.filter((s) => s.isCustom).length + 1;
      const newSlot: GuidanceSlot = {
        id: `slot-custom-${Date.now()}`,
        anchorSectionId: payload.anchorSectionId,
        archetype: payload.archetype,
        priority: payload.priority,
        code: `USR-0${customCount}`,
        title: payload.title,
        subtitle: payload.subtitle,
        description: payload.description,
        legalBasis: payload.legalBasis,
        ownerSuggestion: [prev.activeParty],
        guidingQuestions: [],
        suggestedDraft: '',
        isCustom: true,
        createdBy: prev.activeParty,
        createdAt: new Date().toISOString(),
        draftContent: payload.draftContent,
        lastEditedBy: payload.draftContent ? prev.activeParty : undefined,
        lastEditedAt: payload.draftContent ? new Date().toISOString() : undefined,
        status: payload.draftContent ? 'bozza' : 'vuoto',
        approvals: { startup: false, unione: false, regione: false },
        promotedToText: false,
        comments: [],
      };
      return {
        ...prev,
        slots: [...prev.slots, newSlot],
        activity: appendLog(
          prev,
          'add_slot',
          newSlot.code,
          `Aperto nuovo spazio guida "${newSlot.title}" sotto ${payload.anchorSectionId.toUpperCase()}.`
        ),
      };
    });
    notify('Nuovo spazio guida creato');
  };

  const handleDeleteCustomSlot = (slotId: string) => {
    setState((prev) => ({
      ...prev,
      slots: prev.slots.filter((s) => s.id !== slotId),
    }));
    notify('Spazio guida eliminato');
  };

  const handleResetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
    notify('Lavagna ripristinata alla bozza V4 originale');
  };

  const handleJumpToSection = (sectionId: string, switchToBoard?: boolean) => {
    if (switchToBoard && viewMode === 'clean') {
      setViewMode('board');
    } else if (viewMode === 'audit') {
      setViewMode('board');
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handlePrintClean = () => {
    setExportModalOpen(false);
    const prevMode = viewMode;
    setViewMode('clean');
    setTimeout(() => {
      window.print();
      setViewMode(prevMode);
    }, 180);
  };

  /* Computed Metrics */
  const completionStats = useMemo(() => {
    const totalFields = Object.keys(PLACEHOLDER_DEFS).length;
    const filledFields = Object.keys(PLACEHOLDER_DEFS).filter((id) =>
      Boolean(state.placeholders[id]?.value?.trim())
    ).length;

    const activeSlots = state.slots.filter((s) => s.status !== 'archiviato');
    const totalSlots = activeSlots.length;
    const draftedSlots = activeSlots.filter(
      (s) => s.draftContent.trim().length > 0 || s.status === 'integrato'
    ).length;

    const editRevisionsList = Object.values(state.edits).filter((revs) => revs.length > 0);
    const editConsensus = editRevisionsList.filter((revs) => {
      const eff = getEffectiveClauseEdit(revs);
      return eff ? hasClauseConsensus(eff) : false;
    }).length;
    const slotConsensus = activeSlots.filter((s) =>
      PARTY_ORDER.every((p) => s.approvals[p])
    ).length;

    const annexATargets = state.annexA.filter((r) => r.targetPilot.trim()).length;
    const annexDThresholds = state.annexD.filter((s) => s.threshold.trim()).length;

    const denom = totalFields * 2 + totalSlots * 2 + state.annexA.length + state.annexD.length;
    const num =
      filledFields * 2 +
      draftedSlots * 1.5 +
      slotConsensus * 0.5 +
      annexATargets +
      annexDThresholds;

    const percent = denom > 0 ? Math.min(100, Math.round((num / denom) * 100)) : 0;

    return {
      percent,
      filledFields,
      totalFields,
      draftedSlots,
      totalSlots,
      consensusCount: editConsensus + slotConsensus,
      redlineCount: editRevisionsList.length,
    };
  }, [state]);

  const openAlertsCount = useMemo(
    () =>
      state.slots.filter(
        (s) =>
          (s.archetype === 'alert' || s.priority === 'critica') &&
          s.status !== 'integrato' &&
          s.status !== 'archiviato'
      ).length,
    [state.slots]
  );

  const sectionCodeMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const s of PROTOCOL_SECTIONS) m[s.id] = s.code;
    return m;
  }, []);

  const filteredAuditSlots = useMemo(() => {
    return state.slots.filter((sl) => {
      if (auditArchetypeFilter === 'all') return true;
      if (auditArchetypeFilter === 'empty') return sl.draftContent.trim().length === 0;
      if (auditArchetypeFilter === 'done')
        return sl.status === 'integrato' || PARTY_ORDER.every((p) => sl.approvals[p]);
      return sl.archetype === auditArchetypeFilter;
    });
  }, [state.slots, auditArchetypeFilter]);

  const archetypeCounts = useMemo(
    () => ({
      alert: state.slots.filter((s) => s.archetype === 'alert').length,
      gap: state.slots.filter((s) => s.archetype === 'gap').length,
      field: state.slots.filter((s) => s.archetype === 'field').length,
      tax_reg: state.slots.filter((s) => s.archetype === 'tax_reg').length,
    }),
    [state.slots]
  );

  const activePartyMeta = PARTIES[state.activeParty];

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#141413]">
      {/* Sticky Minimalist Header */}
      <TopBar
        activeParty={state.activeParty}
        onSelectParty={handleSelectParty}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onOpenDesignSystem={() => setDesignDrawerOpen(true)}
        onOpenExport={() => setExportModalOpen(true)}
        onOpenActivity={() => setActivityDrawerOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
        onToggleMobileIndex={() => setMobileIndexOpen(true)}
        activityCount={state.activity.length}
        openAlertsCount={openAlertsCount}
      />

      {/* Main Split Editorial Layout */}
      <div className="mx-auto flex max-w-[1440px]">
        {/* Left Navigation Spine */}
        <IndexRail
          activeSectionId={activeSectionId}
          filter={indexFilter}
          onChangeFilter={setIndexFilter}
          edits={state.edits}
          slots={state.slots}
          placeholders={state.placeholders}
          onSelectSection={(sid) => handleJumpToSection(sid, false)}
          onAddSlot={(sid) => setAddSlotModal({ open: true, sectionId: sid })}
          mobileOpen={mobileIndexOpen}
          onCloseMobile={() => setMobileIndexOpen(false)}
          completionStats={completionStats}
        />

        {/* Center Scrolling Editorial Canvas */}
        <main className="print-full min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-9 lg:px-12">
          <div className="mx-auto max-w-[840px]">
            {/* Executive Context Strip (Board mode) */}
            {viewMode === 'board' && (
              <div className="no-print mb-7 rounded-[4px] border border-[#E5E3DA] bg-white px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.09em] text-[#7C7A70]">
                      <span>Skill: Protocollo_dIntesa_Pilota_SharedValue_V4</span>
                      <span>·</span>
                      <span className="text-[#9A5B13]">Stato: Bozza di co-redazione</span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#4D4C45]">
                      Lavagna editoriale collaborativa. Stai operando come{' '}
                      <strong
                        className="inline-flex items-center gap-1 rounded px-1.5 py-[1px] font-medium text-white text-[11.5px]"
                        style={{ backgroundColor: activePartyMeta.color }}
                      >
                        {activePartyMeta.shortName}
                      </strong>
                      : clicca su qualsiasi comma per proporre una <strong>modifica redline</strong>{' '}
                      oppure compila gli <strong>spazi vuoti di perfezionamento</strong> separati dal
                      testo originario.
                    </p>
                  </div>
                </div>

                {/* Minimalist 2-Plane Visual Key */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EEE7] pt-3 text-[11px]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[#3A3934]">
                      <span className="h-3.5 w-5 rounded-[2px] border border-solid border-[#141413]/40 bg-white" />
                      <span className="font-treaty text-[12.5px]">Carta solida · Skill V4</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#57564F]">
                      <span className="h-3.5 w-5 rounded-[2px] border border-dashed border-[#9A5B13] bg-[#FBF7F0]" />
                      <span className="font-mono text-[10px]">Tratteggiato · Guida operativa esterna</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setDesignDrawerOpen(true)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[#1D4E89] underline underline-offset-2 hover:text-[#0F2C50]"
                    >
                      <BookOpen className="h-3 w-3" /> Leggi DESIGN.md
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setShowGuidesKey((prev) => ({
                          version: prev.version + 1,
                          expanded: !prev.expanded,
                        }))
                      }
                      className="rounded border border-[#E5E3DA] bg-[#FBFBF9] px-2 py-1 font-mono text-[10px] text-[#4D4C45] hover:border-[#141413] hover:text-[#141413]"
                    >
                      {showGuidesKey.expanded ? 'Comprimi guide' : 'Espandi tutte le guide'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Clean Treaty Mode Notice */}
            {viewMode === 'clean' && (
              <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#E5E3DA] bg-[#F4F3EE] px-4 py-3 text-[12px]">
                <div className="text-[#3A3934]">
                  <strong>Modalità Testo Puro V4</strong> — Visualizzazione pulita pronta per la
                  stampa. Include campi <code>[•]</code> compilati, redline e clausole promosse nel
                  testo.
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('board')}
                    className="rounded border border-[#D5D2C6] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#3A3934] hover:border-[#141413]"
                  >
                    Torna alla Lavagna
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 rounded bg-[#141413] px-2.5 py-1 text-[11.5px] font-medium text-white hover:bg-[#2D2C28]"
                  >
                    <Printer className="h-3.5 w-3.5" /> Stampa / PDF
                  </button>
                </div>
              </div>
            )}

            {/* AUDIT & GAP MODE */}
            {viewMode === 'audit' ? (
              <div className="space-y-6">
                {/* Executive Legal Audit Header */}
                <div className="rounded-[4px] border border-[#E5E3DA] bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="mb-1 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9E2A2B]">
                        <Sparkles className="h-3 w-3" /> Matrice di Perfezionamento Giuridico
                      </div>
                      <h1 className="font-treaty text-[26px] font-semibold leading-tight text-[#141413]">
                        Audit Operativo & Spazi Vuoti — Bozza V4 → V5
                      </h1>
                      <p className="mt-1 text-[13px] text-[#57564F]">
                        Revisione sistematica a cura del giurista di partnership innovative. Tutti
                        gli spazi sottostanti sono <strong>esterni e separati</strong> dal testo
                        canonico finché le Parti non decidono di integrarli.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAddSlotModal({ open: true, sectionId: 'art-1' })}
                      className="inline-flex items-center gap-1.5 rounded bg-[#141413] px-3 py-2 text-[12px] font-medium text-white hover:bg-[#2C2C2A]"
                    >
                      <Plus className="h-3.5 w-3.5" /> Aggiungi spazio
                    </button>
                  </div>

                  {/* 4 Archetype Metric Tiles */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        {
                          id: 'alert' as const,
                          icon: AlertTriangle,
                          count: archetypeCounts.alert,
                          label: 'Antinomie / Critici',
                        },
                        {
                          id: 'gap' as const,
                          icon: FilePlus2,
                          count: archetypeCounts.gap,
                          label: 'Clausole mancanti',
                        },
                        {
                          id: 'field' as const,
                          icon: TextCursorInput,
                          count: archetypeCounts.field,
                          label: 'Schede campi [•]',
                        },
                        {
                          id: 'tax_reg' as const,
                          icon: ShieldCheck,
                          count: archetypeCounts.tax_reg,
                          label: 'Fiscali / GDPR / UE',
                        },
                      ]
                    ).map((tile) => {
                      const sp = ARCHETYPE_SPECS[tile.id];
                      const Icon = tile.icon;
                      const active = auditArchetypeFilter === tile.id;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() =>
                            setAuditArchetypeFilter(active ? 'all' : tile.id)
                          }
                          className={`rounded-[4px] p-3 text-left transition-all ${sp.outerBorder} ${
                            active ? 'ring-2 ring-[#141413]' : 'hover:opacity-90'
                          }`}
                          style={{ backgroundColor: sp.softBg }}
                        >
                          <div className="flex items-center justify-between">
                            <span style={{ color: sp.accent }}>
                              <Icon className="h-4 w-4" strokeWidth={1.7} />
                            </span>
                            <span
                              className="font-mono text-[18px] font-semibold"
                              style={{ color: sp.accent }}
                            >
                              {tile.count}
                            </span>
                          </div>
                          <div className="mt-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#141413]">
                            {sp.code}
                          </div>
                          <div className="text-[11px] text-[#57564F]">{tile.label}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Secondary Filter Strip */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#F0EEE7] pt-3">
                    {(
                      [
                        { id: 'all', label: `Tutti (${state.slots.length})` },
                        {
                          id: 'empty',
                          label: `Ancora vuoti (${
                            state.slots.filter((s) => !s.draftContent.trim()).length
                          })`,
                        },
                        {
                          id: 'done',
                          label: `Integrati / Intesa 3/3 (${
                            state.slots.filter(
                              (s) =>
                                s.status === 'integrato' ||
                                PARTY_ORDER.every((p) => s.approvals[p])
                            ).length
                          })`,
                        },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAuditArchetypeFilter(f.id)}
                        className={`rounded px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                          auditArchetypeFilter === f.id
                            ? 'bg-[#141413] text-white'
                            : 'bg-[#F4F3EE] text-[#57564F] hover:text-[#141413]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filtered Guidance Slots */}
                <div className="space-y-4">
                  {filteredAuditSlots.length === 0 ? (
                    <div className="rounded-[4px] border border-dashed border-[#C9C6B9] bg-white p-10 text-center text-[13px] text-[#7C7A70]">
                      Nessuno spazio guida corrisponde al filtro selezionato.
                    </div>
                  ) : (
                    filteredAuditSlots.map((slot) => (
                      <div key={`${slot.id}-audit`} className="[&>div]:!ml-0">
                        <GuidanceSlotCard
                          slot={slot}
                          activeParty={state.activeParty}
                          defaultExpanded={slot.priority === 'critica' || slot.archetype === 'field'}
                          placeholders={state.placeholders}
                          sectionCodeLabel={sectionCodeMap[slot.anchorSectionId] || 'DOC'}
                          onJumpToSection={(sid) => handleJumpToSection(sid, true)}
                          onUpdateSlotDraft={handleUpdateSlotDraft}
                          onUpdateSlotStatus={handleUpdateSlotStatus}
                          onToggleSlotApproval={handleToggleSlotApproval}
                          onTogglePromoteSlot={handleTogglePromoteSlot}
                          onAddSlotComment={handleAddSlotComment}
                          onToggleResolveSlotComment={handleToggleResolveSlotComment}
                          onUpdatePlaceholder={handleUpdatePlaceholder}
                          onDeleteCustomSlot={handleDeleteCustomSlot}
                        />
                      </div>
                    ))
                  )}
                </div>

                {/* Annex workspace inside Audit view too */}
                <div className="pt-2">
                  <AnnexWorkspace
                    annexA={state.annexA}
                    annexB={state.annexB}
                    annexC={state.annexC}
                    annexD={state.annexD}
                    onChangeAnnexA={(rows) => setState((p) => ({ ...p, annexA: rows }))}
                    onChangeAnnexB={(items) => setState((p) => ({ ...p, annexB: items }))}
                    onChangeAnnexC={(rows) => setState((p) => ({ ...p, annexC: rows }))}
                    onChangeAnnexD={(stages) => setState((p) => ({ ...p, annexD: stages }))}
                  />
                </div>
              </div>
            ) : (
              /* BOARD & CLEAN MODES */
              <div
                className={
                  viewMode === 'clean'
                    ? 'rounded-[4px] border border-[#E5E3DA] bg-white shadow-[0_2px_12px_rgba(20,20,19,0.04)] divide-y divide-[#F2F0E9]'
                    : 'space-y-7'
                }
              >
                {PROTOCOL_SECTIONS.map((section) => {
                  const sectionSlots = state.slots.filter(
                    (s) => s.anchorSectionId === section.id
                  );
                  const promotedSlots = sectionSlots.filter(
                    (s) => s.promotedToText && s.draftContent.trim().length > 0
                  );

                  let widgetNode: React.ReactNode = null;
                  if (section.widget === 'benchmark') {
                    widgetNode = (
                      <BenchmarkComparator
                        events={state.benchmarkEvents}
                        onChangeEvents={(n) =>
                          setState((prev) => ({ ...prev, benchmarkEvents: n }))
                        }
                      />
                    );
                  } else if (section.widget === 'open_house') {
                    widgetNode = (
                      <OpenHouseChecker
                        checks={state.openHouseChecks}
                        onToggleCheck={(id) =>
                          setState((prev) => ({
                            ...prev,
                            openHouseChecks: {
                              ...prev.openHouseChecks,
                              [id]: !prev.openHouseChecks[id],
                            },
                          }))
                        }
                      />
                    );
                  } else if (section.widget === 'stage_gate') {
                    widgetNode = (
                      <StageGateBoard
                        rientroDays={state.placeholders['art15_rientro_gg']?.value || ''}
                        commDays={state.placeholders['art15_comunicazione_gg']?.value || ''}
                      />
                    );
                  }

                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      className={`scroll-anchor ${viewMode === 'board' ? 'space-y-3' : ''}`}
                    >
                      {/* Canonical V4 Skill Sheet */}
                      <ClauseCard
                        section={section}
                        activeParty={state.activeParty}
                        viewMode={viewMode}
                        edits={state.edits}
                        clauseComments={state.clauseComments}
                        placeholders={state.placeholders}
                        promotedSlots={promotedSlots}
                        onSaveEdit={handleSaveEdit}
                        onRevertEdit={handleRevertEdit}
                        onToggleEditApproval={handleToggleEditApproval}
                        onAddClauseComment={handleAddClauseComment}
                        onToggleResolveClauseComment={handleToggleResolveClauseComment}
                        onUpdatePlaceholder={handleUpdatePlaceholder}
                        onAddSlotForSection={(sid) =>
                          setAddSlotModal({ open: true, sectionId: sid })
                        }
                        onDemoteSlot={handleTogglePromoteSlot}
                        childrenWidget={widgetNode}
                      />

                      {/* Separated Operational Guide / Empty Perfection Slots */}
                      {viewMode === 'board' && sectionSlots.length > 0 && (
                        <div className="relative space-y-2.5 sm:before:content-[''] sm:before:absolute sm:before:left-0 sm:before:top-0 sm:before:bottom-6 sm:before:border-l sm:before:border-dashed sm:before:border-[#C9C6B9]">
                          {sectionSlots.map((slot) => (
                            <GuidanceSlotCard
                              key={`${slot.id}-${showGuidesKey.version}`}
                              slot={slot}
                              activeParty={state.activeParty}
                              forceExpanded={
                                showGuidesKey.version > 0 ? showGuidesKey.expanded : null
                              }
                              placeholders={state.placeholders}
                              onUpdateSlotDraft={handleUpdateSlotDraft}
                              onUpdateSlotStatus={handleUpdateSlotStatus}
                              onToggleSlotApproval={handleToggleSlotApproval}
                              onTogglePromoteSlot={handleTogglePromoteSlot}
                              onAddSlotComment={handleAddSlotComment}
                              onToggleResolveSlotComment={handleToggleResolveSlotComment}
                              onUpdatePlaceholder={handleUpdatePlaceholder}
                              onDeleteCustomSlot={handleDeleteCustomSlot}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* Interactive Annexes A, B, C, D Workspace */}
                {viewMode === 'board' && (
                  <AnnexWorkspace
                    annexA={state.annexA}
                    annexB={state.annexB}
                    annexC={state.annexC}
                    annexD={state.annexD}
                    onChangeAnnexA={(rows) => setState((p) => ({ ...p, annexA: rows }))}
                    onChangeAnnexB={(items) => setState((p) => ({ ...p, annexB: items }))}
                    onChangeAnnexC={(rows) => setState((p) => ({ ...p, annexC: rows }))}
                    onChangeAnnexD={(stages) => setState((p) => ({ ...p, annexD: stages }))}
                  />
                )}

                {/* Digital Signature Block */}
                <SignatureBlock
                  activeParty={state.activeParty}
                  viewMode={viewMode}
                  luogoData={state.placeholders['firma_luogo_data']?.value || ''}
                  onUpdateLuogoData={(val) => handleUpdatePlaceholder('firma_luogo_data', val)}
                  signatures={state.signatures}
                  onUpdateSignature={(party, patch) =>
                    setState((prev) => ({
                      ...prev,
                      signatures: {
                        ...prev.signatures,
                        [party]: { ...prev.signatures[party], ...patch },
                      },
                    }))
                  }
                />
              </div>
            )}

            {/* Discreet Editorial Colophon Footer */}
            <footer className="no-print mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E3DA] pt-5 pb-8 font-mono text-[10px] text-[#8A887E]">
              <span>
                Protocollo_dIntesa_Pilota_SharedValue_V4 · Salvataggio locale automatico attivo
              </span>
              <span>
                Startup · Unione Montana dei Monti Azzurri · Regione Marche
              </span>
            </footer>
          </div>
        </main>
      </div>

      {/* Modals & Drawers */}
      <DesignSystemDrawer
        open={designDrawerOpen}
        onClose={() => setDesignDrawerOpen(false)}
      />

      <ActivityDrawer
        open={activityDrawerOpen}
        activity={state.activity}
        onClose={() => setActivityDrawerOpen(false)}
        onResetAll={handleResetAll}
      />

      <ExportModal
        open={exportModalOpen}
        state={state}
        onClose={() => setExportModalOpen(false)}
        onImportJson={(imported) => {
          setState(normalizeBoardState(imported, createInitialState()));
          notify('Sessione JSON importata con successo');
        }}
        onPrintClean={handlePrintClean}
      />

      <AddSlotModal
        open={addSlotModal.open}
        defaultSectionId={addSlotModal.sectionId}
        activeParty={state.activeParty}
        onClose={() => setAddSlotModal({ open: false })}
        onCreate={handleCreateCustomSlot}
      />

      <SearchModal
        open={searchModalOpen}
        slots={state.slots}
        onClose={() => setSearchModalOpen(false)}
        onJumpToSection={handleJumpToSection}
      />

      {/* Minimalist Toast Notification */}
      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-md border border-[#141413]/15 bg-[#141413] px-3.5 py-2 text-[12px] font-medium text-[#FBFBF9] shadow-lg"
        >
          <Check className="h-3.5 w-3.5 text-[#7FD4BF]" strokeWidth={2.5} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
