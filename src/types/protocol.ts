export type PartyId = 'startup' | 'unione' | 'regione';

export interface PartyMeta {
  id: PartyId;
  shortName: string;
  label: string;
  fullName: string;
  monogram: string;
  color: string;
  softBg: string;
  borderColor: string;
  role: string;
}

export type ViewMode = 'board' | 'clean' | 'audit';

export type GuidanceArchetype = 'alert' | 'gap' | 'field' | 'tax_reg' | 'annex';

export type GuidancePriority = 'critica' | 'alta' | 'media';

export type SlotStatus = 'vuoto' | 'discussione' | 'bozza' | 'integrato' | 'archiviato';

export interface PlaceholderDef {
  id: string;
  label: string;
  sectionId: string;
  defaultDisplay: string;
  suggestedValue: string;
  helperNote: string;
  inputType?: 'text' | 'number' | 'date';
  unit?: string;
}

export interface ClauseItem {
  id: string;
  kind: 'paragraph' | 'numbered' | 'bullet' | 'letter' | 'definition';
  marker?: string; // e.g., "1.", "a)", "•", "«FNLC»:"
  term?: string;   // For definition lists
  originalText: string; // Supports {{placeholder_id}} tokens that render as [•] or compiled value
}

export interface ProtocolSection {
  id: string;
  code: string;        // e.g., "EPIGRAFE", "PREMESSE", "ART. 01"
  shortTitle: string;  // For left index rail
  title: string;       // Full heading
  subtitle?: string;
  group: 'header' | 'premesse' | 'articoli' | 'allegati' | 'firma';
  binding?: boolean;   // [clausola vincolante]
  introText?: string;
  items: ClauseItem[];
  widget?: 'benchmark' | 'open_house' | 'stage_gate';
}

export interface ClauseEdit {
  id: string;
  itemId: string;
  proposedText: string;
  rationale: string;
  author: PartyId;
  createdAt: string;
  updatedAt: string;
  approvals: Record<PartyId, boolean>;
}

export interface CommentEntry {
  id: string;
  author: PartyId;
  text: string;
  createdAt: string;
  parentId?: string;
  resolved?: boolean;
  resolvedBy?: PartyId;
  resolvedAt?: string;
}

export interface GuidanceSlot {
  id: string;
  anchorSectionId: string; // Which section this slot is placed under
  archetype: GuidanceArchetype;
  priority: GuidancePriority;
  code: string;            // e.g., "G-01", "A-02"
  title: string;
  subtitle: string;        // Crisp one-liner summarizing what needs to be refined
  description: string;     // Deep juridical analysis / operational note
  legalBasis: string[];    // e.g., ["D.Lgs. 36/2023 art. 13 co. 2", "L. 241/1990 art. 15"]
  ownerSuggestion: PartyId[]; // Suggested lead party(ies)
  guidingQuestions: string[];
  suggestedDraft: string;  // Optional helper template the user can insert with 1 click
  linkedPlaceholderIds?: string[]; // If archetype === 'field' or syncs with inline [•]
  isCustom?: boolean;
  createdBy?: PartyId;
  createdAt?: string;
  // Mutable user-facing operational draft area (starts EMPTY by default!)
  draftTitle?: string;
  draftContent: string;
  lastEditedBy?: PartyId;
  lastEditedAt?: string;
  status: SlotStatus;
  approvals: Record<PartyId, boolean>;
  promotedToText: boolean; // If true, renders as an integrated addendum in Clean & Export views
  comments: CommentEntry[];
}

export interface AnnexARow {
  id: string;
  indicator: string;
  unit: string;
  benchmark: string;
  targetPilot: string;
  source: string;
  note: string;
}

export interface AnnexBItem {
  id: string;
  category: string;
  requirement: string;
  mandatory: boolean;
  verifiedBy: string;
  checked: boolean;
}

export interface AnnexCRow {
  id: string;
  flowType: string;
  origin: string;
  destination: string;
  startupRole: string;
  document: string;
  cigRequired: string;
}

export interface AnnexDStage {
  id: string;
  phase: string;
  duration: string;
  condition: string;
  threshold: string;
  auditEvidence: string;
  fnlcRelevance: string;
}

export interface OpenHouseCheck {
  id: string;
  title: string;
  caseLaw: string;
  description: string;
  verified: boolean;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  party: PartyId;
  action: 'edit_clause' | 'revert_clause' | 'fill_slot' | 'promote_slot' | 'approve' | 'comment' | 'placeholder' | 'add_slot' | 'annex';
  targetLabel: string;
  summary: string;
}

export interface BoardState {
  schemaVersion?: number;
  updatedAt?: string;
  activeParty: PartyId;
  edits: Record<string, ClauseEdit[]>;
  clauseComments: Record<string, CommentEntry[]>;
  placeholders: Record<string, { value: string; updatedBy?: PartyId; updatedAt?: string }>;
  slots: GuidanceSlot[];
  annexA: AnnexARow[];
  annexB: AnnexBItem[];
  annexC: AnnexCRow[];
  annexD: AnnexDStage[];
  openHouseChecks: Record<string, boolean>;
  benchmarkEvents: number;
  activity: ActivityItem[];
  signatures: Record<PartyId, { signerName: string; roleTitle: string; deliberaRef: string; signed: boolean }>;
}
