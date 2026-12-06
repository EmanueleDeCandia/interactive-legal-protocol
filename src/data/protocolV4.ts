import {
  AnnexARow,
  AnnexBItem,
  AnnexCRow,
  AnnexDStage,
  GuidanceArchetype,
  GuidanceSlot,
  OpenHouseCheck,
  PartyId,
  PartyMeta,
  PlaceholderDef,
  ProtocolSection,
  SlotStatus,
} from '../types/protocol';

export const PARTIES: Record<PartyId, PartyMeta> = {
  startup: {
    id: 'startup',
    shortName: 'Startup',
    label: 'Startup',
    fullName: 'La Startup Innovativa (Piattaforma Abilitatrice)',
    monogram: 'S',
    color: '#5B4B8A',
    softBg: '#F3F1F8',
    borderColor: '#D6CEE9',
    role: 'Partner Tecnologico · Gestore Piattaforma Abilitatrice',
  },
  unione: {
    id: 'unione',
    shortName: 'Unione Montana',
    label: 'Unione',
    fullName: 'Unione Montana dei Monti Azzurri',
    monogram: 'U',
    color: '#1F6B5C',
    softBg: '#EDF5F3',
    borderColor: '#C2DDD7',
    role: 'Ente Promotore · Gestore Elenco Aperto & Comuni',
  },
  regione: {
    id: 'regione',
    shortName: 'Regione Marche',
    label: 'Regione',
    fullName: 'Regione Marche',
    monogram: 'R',
    color: '#1D4E89',
    softBg: '#EEF3F9',
    borderColor: '#C3D5EB',
    role: 'Primo Partner Istituzionale · Valutazione FNLC',
  },
};

export const PARTY_ORDER: PartyId[] = ['startup', 'unione', 'regione'];

export interface ArchetypeDesignSpec {
  id: GuidanceArchetype;
  code: string;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  softBg: string;
  borderClass: string;
  outerBorder: string;
  badgeStyle: string;
  usageRule: string;
}

export const ARCHETYPE_SPECS: Record<GuidanceArchetype, ArchetypeDesignSpec> = {
  alert: {
    id: 'alert',
    code: 'ALERT',
    label: 'Antinomia / Rischio Critico',
    shortLabel: 'Critico',
    description:
      'Contraddizioni interne al testo V4, profili di nullità ex lege o rischi di rilievo Corte dei Conti / ANAC / AGCM.',
    accent: '#9E2A2B',
    softBg: '#FCF5F5',
    borderClass: 'border-l-solid-alert',
    outerBorder: 'border border-dashed border-[#DFB9B9]',
    badgeStyle: 'bg-[#F8E7E7] text-[#8E2526] border-[#E4C2C2]',
    usageRule: 'Da risolvere obbligatoriamente prima delle delibere di autorizzazione alla firma.',
  },
  gap: {
    id: 'gap',
    code: 'GAP',
    label: 'Lacuna / Clausola Mancante',
    shortLabel: 'Lacuna',
    description:
      'Spazio vuoto per integrare istituti assenti nella bozza V4 (es. Governance, IP, Exit Strategy, Sponsorizzazioni, Aiuti di Stato).',
    accent: '#9A5B13',
    softBg: '#FBF7F0',
    borderClass: 'border-l-dashed-gap',
    outerBorder: 'border border-dashed border-[#DFCCA8]',
    badgeStyle: 'bg-[#F6ECDA] text-[#854D0E] border-[#E4CFA8]',
    usageRule: 'Consigliato per trasformare la bozza programmatica in un accordo solido in fase attuativa.',
  },
  field: {
    id: 'field',
    code: 'FIELD',
    label: 'Campo Aperto [•]',
    shortLabel: 'Campo [•]',
    description:
      'Segnaposto formali non ancora compilati nel testo V4: compilando lo spazio si aggiorna in tempo reale la clausola ufficiale.',
    accent: '#1D4E89',
    softBg: '#F2F6FB',
    borderClass: 'border-l-solid-field',
    outerBorder: 'border border-dotted border-[#B6CBE4]',
    badgeStyle: 'bg-[#E5EEF9] text-[#184274] border-[#C1D4EB]',
    usageRule: 'Obbligatorio compilare ogni token [•] per passare dalla bozza V4 al testo firmabile V5.',
  },
  tax_reg: {
    id: 'tax_reg',
    code: 'TAX / REG',
    label: 'Profilo Fiscale · GDPR · Regolatorio',
    shortLabel: 'Normativo',
    description:
      'Presidi specialistici su TUIR art. 51 (welfare), ACN cloud PA, PSD2, privacy GDPR, tracciabilità CIG e Reg. UE FNLC.',
    accent: '#3E5A47',
    softBg: '#F2F6F3',
    borderClass: 'border-l-double-tax',
    outerBorder: 'border border-dashed border-[#BDCEBF]',
    badgeStyle: 'bg-[#E6EFE8] text-[#2F4837] border-[#C1D4C5]',
    usageRule: 'Richiede verifica congiunta di ufficio legale, ragioneria, DPO e consulente fiscale.',
  },
  annex: {
    id: 'annex',
    code: 'ANNEX',
    label: 'Scheda Allegato Operativo',
    shortLabel: 'Allegato',
    description:
      'Strumenti tabellari e checklist strutturate per costruire gli Allegati A, B, C e D richiamati dall’art. 18.',
    accent: '#4B4A44',
    softBg: '#F4F3EE',
    borderClass: 'border-l-solid-annex',
    outerBorder: 'border border-dashed border-[#C9C6B9]',
    badgeStyle: 'bg-[#EAE8DF] text-[#3A3934] border-[#CECBBE]',
    usageRule: 'Costituiscono parte integrante del Protocollo ai sensi dell’art. 18, comma 3.',
  },
};

export const STATUS_META: Record<
  SlotStatus,
  { label: string; dotColor: string; chipClass: string }
> = {
  vuoto: {
    label: 'Spazio vuoto',
    dotColor: '#B5B2A6',
    chipClass: 'bg-[#F0EFE9] text-[#66645C] border-[#DCD9CE]',
  },
  discussione: {
    label: 'In discussione',
    dotColor: '#9A5B13',
    chipClass: 'bg-[#FBF3E4] text-[#854D0E] border-[#E7D3AD]',
  },
  bozza: {
    label: 'Bozza inserita',
    dotColor: '#1D4E89',
    chipClass: 'bg-[#EAF1FA] text-[#1D4E89] border-[#C3D5EB]',
  },
  integrato: {
    label: 'Integrato',
    dotColor: '#1F6B5C',
    chipClass: 'bg-[#E8F4F1] text-[#1F6B5C] border-[#BBDAD3]',
  },
  archiviato: {
    label: 'Non applicabile',
    dotColor: '#8A887E',
    chipClass: 'bg-[#F3F2EE] text-[#7C7A70] border-[#E0DDD3] line-through',
  },
};

export const PLACEHOLDER_DEFS: Record<string, PlaceholderDef> = {
  art15_rientro_gg: {
    id: 'art15_rientro_gg',
    label: 'Termine piano di rientro (Art. 15, co. 4 lett. b)',
    sectionId: 'art-15',
    defaultDisplay: '[•]',
    suggestedValue: '30',
    helperNote: 'Giorni naturali e consecutivi entro cui predisporre e attuare il piano di rientro in caso di "stop e revisione". Consigliato: 30 o 45 giorni.',
    inputType: 'text',
    unit: 'giorni',
  },
  art15_comunicazione_gg: {
    id: 'art15_comunicazione_gg',
    label: 'Termine comunicazione atto motivato (Art. 15, co. 6)',
    sectionId: 'art-15',
    defaultDisplay: '[•]',
    suggestedValue: '15',
    helperNote: 'Giorni dalla valutazione congiunta per notificare via PEC l’atto scritto motivato di avanzamento, revisione o terminazione. Consigliato: 10 o 15 giorni.',
    inputType: 'text',
    unit: 'giorni',
  },
  art17_recesso_gg: {
    id: 'art17_recesso_gg',
    label: 'Preavviso scritto per recesso (Art. 17, co. 1)',
    sectionId: 'art-17',
    defaultDisplay: '[•]',
    suggestedValue: '60',
    helperNote: 'Giorni di preavviso PEC per recedere tutelando Eventi programmati e Voucher già erogati. Consigliato: 45 o 60 giorni.',
    inputType: 'text',
    unit: 'giorni',
  },
  art17_foro: {
    id: 'art17_foro',
    label: 'Foro competente (Art. 17, co. 2)',
    sectionId: 'art-17',
    defaultDisplay: '[•]',
    suggestedValue: 'Ancona (fatta salva la giurisdizione esclusiva del TAR Marche ai sensi dell’art. 133 c.p.a.)',
    helperNote: 'Attenzione: per gli accordi ex artt. 11 e 15 L. 241/1990 la giurisdizione è esclusiva del Giudice Amministrativo (TAR Marche).',
    inputType: 'text',
  },
  firma_luogo_data: {
    id: 'firma_luogo_data',
    label: 'Luogo e data di sottoscrizione',
    sectionId: 'firma',
    defaultDisplay: '[•]',
    suggestedValue: 'Ancona / San Ginesio, data dell’ultima firma digitale apposta',
    helperNote: 'In caso di firma digitale asincrona tra tre Parti, indicare che il Protocollo si perfeziona alla data dell’ultima sottoscrizione digitale.',
    inputType: 'text',
  },
};

/**
 * Canonical Verbatim Text of Skill: Protocollo_dIntesa_Pilota_SharedValue_V4
 */
export const PROTOCOL_SECTIONS: ProtocolSection[] = [
  {
    id: 'epigrafe',
    code: 'EPIGRAFE',
    shortTitle: 'Titolo & Parti',
    title: "PROTOCOLLO D'INTESA",
    subtitle:
      'per la sperimentazione pilota di un modello di valorizzazione della destinazione locale mediante Eventi di Spettacolo, Voucher di Welfare Aziendale e Matching Grant',
    group: 'header',
    introText: 'Tra:',
    items: [
      {
        id: 'epi-1',
        kind: 'bullet',
        marker: '—',
        originalText:
          'la Startup, in persona del legale rappresentante pro tempore (di seguito, «la Startup»);',
      },
      {
        id: 'epi-2',
        kind: 'bullet',
        marker: '—',
        originalText:
          "l'Unione Montana dei Monti Azzurri, in persona del Presidente pro tempore (di seguito, «l'Unione»);",
      },
      {
        id: 'epi-3',
        kind: 'bullet',
        marker: '—',
        originalText:
          'la Regione Marche, in persona del Presidente pro tempore (di seguito, «la Regione»);',
      },
      {
        id: 'epi-4',
        kind: 'paragraph',
        originalText: '(di seguito, congiuntamente, «le Parti»)',
      },
    ],
  },
  {
    id: 'premesse',
    code: 'PREMESSE',
    shortTitle: 'Premesso che (a–h)',
    title: 'PREMESSO CHE',
    group: 'premesse',
    widget: 'benchmark',
    items: [
      {
        id: 'prem-a',
        kind: 'letter',
        marker: 'a)',
        originalText:
          "la Startup innovativa ha valutato le sinergie di partnership con l'Unione per un intervento di shared value esteso, mettendo a disposizione la propria infrastruttura tecnologica (la «Piattaforma Abilitatrice») per valorizzare in modo innovativo la destinazione locale attraverso Eventi di Spettacolo, configurandosi come primo pilota sperimentale;",
      },
      {
        id: 'prem-b',
        kind: 'letter',
        marker: 'b)',
        originalText:
          "l'Unione, in qualità di promotrice, propone alla Regione di aderire al progetto pilota mediante il presente Protocollo d'Intesa, al fine di validare un Modello di Intervento che accresce il valore locale;",
      },
      {
        id: 'prem-c',
        kind: 'letter',
        marker: 'c)',
        originalText:
          "l'iniziativa regionale «MarcheStorie» costituisce il benchmark di riferimento: il modello pilota da validare consente di coprire, con lo stesso costo per ogni Evento realizzato nell'Unione (3.000 € di co-finanziamento per Evento, comprensivo degli Eventi e Spettacoli del giorno precedente e degli Eventi ancillari del giorno successivo — unico aspetto equiparabile a MarcheStorie) e molto ridotto per la Regione Marche (2.100 € invece che 10.000 €), molteplici servizi aggiuntivi, tra cui: 1) canalizzazione di Voucher di Welfare Aziendale di Enti Pubblici, Aziende Pubbliche e Imprese private nella destinazione locale; 2) campagne di advertising con imprese partner private; 3) tool e servizi digitali per massimizzare l'impatto turistico della destinazione e la filiera corta dei produttori locali;",
      },
      {
        id: 'prem-d',
        kind: 'letter',
        marker: 'd)',
        originalText:
          "i servizi erogati tramite la Piattaforma Abilitatrice (Welfare Aziendale e servizi digitali collegati) sono gratuiti per la Regione Marche, in qualità di primo partner del Protocollo, e per ogni altro Ente Pubblico o Impresa Pubblica che intenda valorizzare la destinazione locale, ai sensi dell'art. 13, comma 2, del D.Lgs. 36/2023 (contratti a titolo gratuito esclusi dall'ambito di applicazione del Codice);",
      },
      {
        id: 'prem-e',
        kind: 'letter',
        marker: 'e)',
        originalText:
          "l'Unione utilizza i servizi della Startup come esperimento pilota per validare la fattibilità del progetto; la Regione potrà utilizzare i risultati del pilota per definire un innovativo schema di finanziamento non collegato ai costi (FNLC) ai sensi dell'art. 95 del Regolamento (UE) 2021/1060;",
      },
      {
        id: 'prem-f',
        kind: 'letter',
        marker: 'f)',
        originalText:
          "gli Operatori Locali (Hotel e Ristoranti) sono individuati mediante Elenco Aperto in forma di qualificazione «open-house», in conformità alla giurisprudenza dell'Unione europea (C-410/14, Falk Pharma; C-9/17, Tirkkonen), evitando procedure di appalto dei servizi;",
      },
      {
        id: 'prem-g',
        kind: 'letter',
        marker: 'g)',
        originalText:
          'la Startup non intermedia flussi finanziari tra utilizzatori e Operatori Locali, non svolge il ruolo di emittente di crediti di welfare aziendale e non fornisce servizi cloud per la Pubblica Amministrazione;',
      },
      {
        id: 'prem-h',
        kind: 'letter',
        marker: 'h)',
        originalText:
          "le Parti intendono disciplinare, con il presente Protocollo, i rispettivi ruoli e impegni per l'attuazione del pilota;",
      },
    ],
  },
  {
    id: 'art-1',
    code: 'ART. 01',
    shortTitle: 'Oggetto e finalità',
    title: 'Art. 1 — Oggetto e finalità',
    group: 'articoli',
    items: [
      {
        id: 'a1-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Il presente Protocollo disciplina la sperimentazione pilota, della durata di dodici mesi, di un modello di valorizzazione della destinazione locale basato su: (a) Eventi di Spettacolo; (b) Voucher di Welfare Aziendale (Hotel e Aperitivo-Cena); (c) Matching Grant per i biglietti degli Eventi; (d) servizi aggiuntivi digitali collegati alla Piattaforma ed (e) servizi locali nella destinazione quali eventi pre e post spettacoli ed eventi ancillari del giorno successivo.',
      },
      {
        id: 'a1-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Finalità del pilota: validare la fattibilità del Modello di Intervento, misurarne i risultati e l'impatto locale rispetto ai benchmark di MarcheStorie e di altre iniziative europee sulla Cultura, Turismo e Imprese locali, fornire alla Regione una base conoscitiva per l'eventuale definizione di schemi di finanziamento non collegato ai costi (FNLC).",
      },
    ],
  },
  {
    id: 'art-2',
    code: 'ART. 02',
    shortTitle: 'Natura giuridica',
    title: 'Art. 2 — Natura giuridica del Protocollo',
    group: 'articoli',
    items: [
      {
        id: 'a2-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Il Protocollo ha natura programmatica e non vincolante, salvo le clausole espressamente indicate come vincolanti (in particolare gli artt. 10, 11, 13, 15, 16 e 17).',
      },
      {
        id: 'a2-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          'Gli effetti giuridici pieni discendono dagli atti attuativi adottati da ciascuna Parte (delibere, regolamenti, contratti nazionali e decentrati, convenzioni con gli Operatori Locali).',
      },
    ],
  },
  {
    id: 'art-3',
    code: 'ART. 03',
    shortTitle: 'Definizioni',
    title: 'Art. 3 — Definizioni',
    group: 'articoli',
    introText: 'Ai fini del presente Protocollo si intende per:',
    items: [
      {
        id: 'a3-1',
        kind: 'definition',
        term: '«Piattaforma Abilitatrice»',
        originalText:
          "l'infrastruttura tecnologica messa a disposizione dalla Startup per l'erogazione e la gestione dei servizi del pilota;",
      },
      {
        id: 'a3-2',
        kind: 'definition',
        term: '«Voucher di Welfare Aziendale»',
        originalText:
          "il titolo, finanziato dall'Ente Pubblico o dall'Impresa datrice di lavoro, utilizzabile per il pernottamento (Hotel) e per l'Aperitivo-Cena (Ristoranti);",
      },
      {
        id: 'a3-3',
        kind: 'definition',
        term: '«Matching Grant»',
        originalText:
          "il buono, coperto dalla Startup e da altri promotori, per i biglietti dell'Evento Spettacolo;",
      },
      {
        id: 'a3-4',
        kind: 'definition',
        term: '«Elenco Aperto»',
        originalText:
          "l'elenco degli Operatori Locali qualificati in forma «open-house», gestito dall'Unione;",
      },
      {
        id: 'a3-5',
        kind: 'definition',
        term: '«Operatori Locali»',
        originalText:
          "Hotel, Ristoranti e operatori della Filiera Prodotti Km 0 convenzionati, iscritti all'Elenco Aperto;",
      },
      {
        id: 'a3-6',
        kind: 'definition',
        term: '«Evento Spettacolo»',
        originalText:
          "l'evento culturale/spettacolistico che funge da leva di attrazione della destinazione;",
      },
      {
        id: 'a3-7',
        kind: 'definition',
        term: '«Evento»',
        originalText:
          "l'insieme degli Eventi e Spettacoli del giorno precedente, dell'Evento Spettacolo principale e degli Eventi ancillari del giorno successivo, realizzato nell'Unione;",
      },
      {
        id: 'a3-8',
        kind: 'definition',
        term: '«Benchmark MarcheStorie ed Altre Iniziative Europee su Cultura, Turismo e Imprese locali»',
        originalText:
          "il riferimento di costo e di risultati dell'iniziativa regionale MarcheStorie (3.000 € per Evento, comprensivo degli Eventi e Spettacoli del giorno precedente e degli Eventi ancillari del giorno successivo) e di altre iniziative trainate da Cultura, incentivi al Turismo e Digitalizzazione delle Imprese;",
      },
      {
        id: 'a3-9',
        kind: 'definition',
        term: '«Servizi Digitali collegati»',
        originalText:
          "i tool e i servizi digitali forniti tramite la Piattaforma Abilitatrice (campagne di advertising, referral marketing, Digital Hub della Destinazione, siti web con strumenti di conversione integrati), destinati a tutti gli Operatori Locali (Hotel, Ristoranti e Filiera Prodotti Km 0) e a tutti i Comuni dell'Unione, al fine di aggregare in modo congiunto la visibilità di piccoli operatori locali e piccoli Comuni;",
      },
      {
        id: 'a3-10',
        kind: 'definition',
        term: '«Digital Hub della Destinazione»',
        originalText:
          "l'infrastruttura digitale che aggrega e capitalizza la visibilità della destinazione e degli Operatori Locali, integrando siti web con strumenti di conversione, campagne di advertising e referral marketing, e che valorizza ogni nuovo evento o iniziativa;",
      },
      {
        id: 'a3-11',
        kind: 'definition',
        term: '«Referral marketing»',
        originalText:
          'le attività di promozione basate sulla raccomandazione e sulla rete di contatti di utilizzatori e Operatori Locali, finalizzate ad aumentare la notorietà della destinazione;',
      },
      {
        id: 'a3-12',
        kind: 'definition',
        term: '«FNLC»',
        originalText:
          "il finanziamento non collegato ai costi di cui all'art. 95 del Reg. (UE) 2021/1060.",
      },
    ],
  },
  {
    id: 'art-4',
    code: 'ART. 04',
    shortTitle: 'Ruolo Startup',
    title: 'Art. 4 — Ruolo e impegni della Startup',
    group: 'articoli',
    introText: 'La Startup si impegna a:',
    items: [
      {
        id: 'a4-1',
        kind: 'bullet',
        marker: '•',
        originalText:
          "mettere a disposizione la Piattaforma Abilitatrice per l'erogazione e la gestione dei Voucher di Welfare Aziendale (Hotel e Aperitivo-Cena) e dei servizi aggiuntivi locali;",
      },
      {
        id: 'a4-2',
        kind: 'bullet',
        marker: '•',
        originalText:
          'non intermediare alcun flusso finanziario nei confronti delle Parti, degli utilizzatori e degli Operatori Locali;',
      },
      {
        id: 'a4-3',
        kind: 'bullet',
        marker: '•',
        originalText:
          "non svolgere il ruolo di emittente di crediti di welfare aziendale (il budget welfare resta gestito dall'Ente Pubblico datore di lavoro);",
      },
      {
        id: 'a4-4',
        kind: 'bullet',
        marker: '•',
        originalText:
          'non fornire servizi cloud per la Pubblica Amministrazione (nessuna qualificazione ACN richiesta);',
      },
      {
        id: 'a4-5',
        kind: 'bullet',
        marker: '•',
        originalText:
          'garantire la copertura dei costi dei propri servizi e del Matching Grant tramite sponsor, monetizzazione delle attività di advertising e commissioni eque a carico degli Operatori Locali, senza alterare il livello dei prezzi applicato dagli Operatori, aumentando il valore della domanda aggiuntiva per ogni impresa partner (art. 11);',
      },
      {
        id: 'a4-6',
        kind: 'bullet',
        marker: '•',
        originalText:
          'garantire la selezione di sponsor e partner finanziatori secondo criteri di trasparenza, riconoscendo a ciascuno la possibilità di rendere visibile il proprio apporto nell’ambito di attività di Corporate Social Responsibility (CSR);',
      },
      {
        id: 'a4-7',
        kind: 'bullet',
        marker: '•',
        originalText:
          'fornire a ciascun Operatore Locale un sito web con integrati tutti gli strumenti di conversione, nell’ambito dei Servizi Digitali collegati;',
      },
      {
        id: 'a4-8',
        kind: 'bullet',
        marker: '•',
        originalText:
          'fornire supporto tecnico, monitoraggio dei dati e rendicontazione dei risultati del pilota.',
      },
    ],
  },
  {
    id: 'art-5',
    code: 'ART. 05',
    shortTitle: 'Ruolo Unione Montana',
    title: "Art. 5 — Ruolo e impegni dell'Unione Montana dei Monti Azzurri",
    group: 'articoli',
    introText: "L'Unione si impegna a:",
    items: [
      {
        id: 'a5-1',
        kind: 'bullet',
        marker: '•',
        originalText:
          "promuovere il progetto pilota e proporre alla Regione l'adesione mediante il presente Protocollo;",
      },
      {
        id: 'a5-2',
        kind: 'bullet',
        marker: '•',
        originalText:
          'provvedere ai convenzionamenti con gli Operatori Locali (Hotel e Ristoranti);',
      },
      {
        id: 'a5-3',
        kind: 'bullet',
        marker: '•',
        originalText:
          "gestire l'Elenco Aperto degli Operatori Locali (art. 9);",
      },
      {
        id: 'a5-4',
        kind: 'bullet',
        marker: '•',
        originalText:
          'utilizzare i servizi della Startup come esperimento pilota per validare il Modello di Intervento che accresce il valore locale;',
      },
      {
        id: 'a5-5',
        kind: 'bullet',
        marker: '•',
        originalText:
          "coordinare i Comuni dell'Unione aderenti e facilitare l'organizzazione degli Eventi Spettacolo.",
      },
      {
        id: 'a5-6',
        kind: 'bullet',
        marker: '•',
        originalText:
          'definire il calendario degli Eventi ancillari pre e post Evento e Spettacolo principale.',
      },
      {
        id: 'a5-7',
        kind: 'bullet',
        marker: '•',
        originalText:
          "coordinare con la Startup e fornire alla Regione, nelle fasi di avvio, avanzamento e conclusione e per gruppi di Comuni, i dati di monitoraggio e i dati dei risultati del pilota (relativi agli indicatori: Voucher, pernottamenti, Eventi, presenze) definiti nel Framework di Misurazione dell'Impatto (Allegato D).",
      },
    ],
  },
  {
    id: 'art-6',
    code: 'ART. 06',
    shortTitle: 'Ruolo Regione Marche',
    title: 'Art. 6 — Ruolo e impegni della Regione Marche',
    group: 'articoli',
    introText: 'La Regione si impegna a:',
    items: [
      {
        id: 'a6-1',
        kind: 'bullet',
        marker: '•',
        originalText:
          'aderire al progetto pilota in qualità di primo partner del Protocollo;',
      },
      {
        id: 'a6-2',
        kind: 'bullet',
        marker: '•',
        originalText:
          "mettere a disposizione dei propri funzionari l'infrastruttura tecnologica per l'erogazione e la gestione dei Voucher di Welfare Aziendale (Hotel e Aperitivo-Cena);",
      },
      {
        id: 'a6-3',
        kind: 'bullet',
        marker: '•',
        originalText:
          "recepire e utilizzare l'Elenco Aperto con propri atti (regolamento, contratto nazionale e contratto decentrato);",
      },
      {
        id: 'a6-4',
        kind: 'bullet',
        marker: '•',
        originalText:
          "definire, con l'Unione e la Startup, gli obiettivi quantitativi del pilota nell'Allegato tecnico A.",
      },
      {
        id: 'a6-5',
        kind: 'bullet',
        marker: '•',
        originalText:
          "valutare con l'Unione i risultati del pilota e definire con la Commissione Europea vincoli e opportunità emersi per l'attuazione dello schema FNLC ai sensi dell'art. 95 del Reg. (UE) 2021/1060.",
      },
    ],
  },
  {
    id: 'art-7',
    code: 'ART. 07',
    shortTitle: 'Gratuità e no gara',
    title: 'Art. 7 — Gratuità dei servizi e assenza di procedure di gara',
    group: 'articoli',
    items: [
      {
        id: 'a7-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          "I servizi erogati tramite la Piattaforma Abilitatrice sono gratuiti per la Regione Marche, in qualità di primo partner, e per ogni altro Ente Pubblico o Impresa Pubblica che intenda valorizzare la destinazione locale, ai sensi dell'art. 13, comma 2, del D.Lgs. 36/2023.",
      },
      {
        id: 'a7-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Nella fase pilota non è richiesta alcuna procedura di gara, né per l'Unione — che utilizza i servizi della Startup come esperimento pilota per validare la fattibilità del progetto — né per la Regione o per qualsiasi altro operatore beneficiario.",
      },
      {
        id: 'a7-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Le Parti si impegnano comunque a garantire i principi di trasparenza, motivazione, verifica dei requisiti dell'operatore e assenza di conflitti di interesse (art. 13, comma 5, e artt. 1, 2 e 3 del D.Lgs. 36/2023), documentando la motivazione dell'affidamento gratuito negli atti propedeutici, anche ai fini dell'art. 8, comma 2, del medesimo decreto.",
      },
    ],
  },
  {
    id: 'art-8',
    code: 'ART. 08',
    shortTitle: 'Voucher e Matching Grant',
    title: 'Art. 8 — Voucher di Welfare Aziendale e Matching Grant',
    group: 'articoli',
    items: [
      {
        id: 'a8-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          "Il Voucher di Welfare Aziendale copre il pernottamento (Hotel) e l'Aperitivo-Cena (Ristoranti) nella destinazione locale.",
      },
      {
        id: 'a8-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Il Matching Grant, coperto dalla Startup e da altri promotori, è un buono per 2 persone per l'Evento Spettacolo, erogato a condizione che il Voucher (Hotel) sia utilizzato con un accompagnatore; in assenza di accompagnatore, copre un singolo biglietto.",
      },
      {
        id: 'a8-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Il meccanismo valorizza ed estende al giorno successivo la visita locale (eventi ancillari), trasformando l'Evento Spettacolo in turismo della destinazione.",
      },
    ],
  },
  {
    id: 'art-9',
    code: 'ART. 09',
    shortTitle: 'Elenco Aperto',
    title: 'Art. 9 — Elenco Aperto degli Operatori Locali (open-house)',
    group: 'articoli',
    widget: 'open_house',
    items: [
      {
        id: 'a9-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          "Gli Operatori Locali sono individuati mediante Elenco Aperto, gestito dall'Unione Montana dei Monti Azzurri.",
      },
      {
        id: 'a9-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "L'Elenco è aperto in via permanente: ogni operatore che possieda i requisiti di qualificazione di cui all'Allegato B può aderirvi in qualsiasi momento, senza selezione comparativa tra operatori, in conformità alla giurisprudenza dell'Unione europea (C-410/14, Falk Pharma; C-9/17, Tirkkonen).",
      },
      {
        id: 'a9-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Le condizioni di adesione sono fissate in anticipo, uguali per tutti gli operatori e non negoziabili; l'Elenco è oggetto di adeguata pubblicità.",
      },
      {
        id: 'a9-4',
        kind: 'numbered',
        marker: '4.',
        originalText:
          "La Regione Marche provvede, con propri atti (regolamento, contratto nazionale e contratto decentrato), a recepire e utilizzare l'Elenco Aperto.",
      },
    ],
  },
  {
    id: 'art-10',
    code: 'ART. 10',
    shortTitle: 'Flussi, tracciabilità e CIG',
    title: 'Art. 10 — Separazione dei flussi, tracciabilità e CIG',
    group: 'articoli',
    binding: true,
    items: [
      {
        id: 'a10-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'La Startup non intermedia alcun flusso finanziario nei confronti delle Parti, degli utilizzatori e degli Operatori Locali.',
      },
      {
        id: 'a10-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          'È garantita la separazione amministrativa e contabile tra i riscatti dei Voucher di Welfare Aziendale e tutti gli altri servizi non compresi nel Voucher, sia con gli stessi Operatori Locali (Hotel e Ristoranti) sia con altri operatori.',
      },
      {
        id: 'a10-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          'La necessità di un CIG unico per i saldi del Voucher sarà definita successivamente, ferma restando la separazione amministrativa e contabile di cui al comma 2.',
      },
    ],
  },
  {
    id: 'art-11',
    code: 'ART. 11',
    shortTitle: 'Commissioni e prezzi',
    title: 'Art. 11 — Commissioni e invarianza dei prezzi',
    group: 'articoli',
    binding: true,
    items: [
      {
        id: 'a11-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'La Startup copre i costi dei propri servizi e il Matching Grant per i biglietti degli Eventi e Spettacoli tramite altre entrate da sponsor e partner privati e da commissioni eque a carico degli Operatori Locali (Hotel e Ristoranti).',
      },
      {
        id: 'a11-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Tali commissioni non alterano il prezzo applicato dagli Operatori Locali all'utilizzatore finale ed incrementano il valore aggiunto addizionale senza alcun costo fisso a carico degli Operatori Locali per ogni servizio di digitalizzazione fornito per ottenere la domanda aggiuntiva: a) da Voucher; b) da Advertising; c) per creare un Digital Hub della Destinazione che capitalizzi ogni nuovo evento o iniziativa (Allegato D — Framework di Misurazione dell'Impatto).",
      },
    ],
  },
  {
    id: 'art-12',
    code: 'ART. 12',
    shortTitle: 'Obiettivi e benchmark',
    title: 'Art. 12 — Obiettivi, indicatori e benchmark',
    group: 'articoli',
    items: [
      {
        id: 'a12-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          "Gli obiettivi quantitativi del pilota (numero di Voucher, pernottamenti, Eventi, presenze) sono definiti nell'Allegato tecnico A e nell'Allegato D — Framework di Misurazione dell'Impatto, con riferimento al benchmark delle altre Iniziative Nazionali, Europee e di MarcheStorie.",
      },
      {
        id: 'a12-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "In caso di validazione e obiettivi raggiunti, ogni Comune dell'Unione ottiene, a parità di costo per Evento (3.000 €), molteplici servizi aggiuntivi: a) canalizzazione di Voucher di Welfare Aziendale di Enti Pubblici, Aziende Pubbliche e Imprese private nella destinazione locale; b) campagne di advertising con accesso all'account per verificare reach, annunci visualizzati e conversioni; c) tool digitali e di referral marketing per aumentare la notorietà della destinazione in modo permanente.",
      },
      {
        id: 'a12-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Le campagne di advertising costituiscono risorse aggiuntive del Modello di Intervento, gestite dalla Startup con gli Operatori Locali; i flussi di dati verso la Regione e l'Unione concernono esclusivamente gli indicatori del pilota (Voucher, pernottamenti, Eventi, presenze). Il Voucher di Welfare Aziendale è la risorsa per cui è proposta l'adesione al presente Protocollo d'Intesa.",
      },
    ],
  },
  {
    id: 'art-13',
    code: 'ART. 13',
    shortTitle: 'GDPR e riservatezza',
    title: 'Art. 13 — Protezione dei dati personali e riservatezza',
    group: 'articoli',
    binding: true,
    items: [
      {
        id: 'a13-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Le Parti si impegnano al rispetto del Regolamento (UE) 2016/679 (GDPR) nel trattamento dei dati personali connessi al pilota.',
      },
      {
        id: 'a13-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          'I ruoli di titolare, responsabile e incaricato del trattamento e le relative modalità saranno definiti con apposito atto integrativo.',
      },
      {
        id: 'a13-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Le Parti si impegnano alla riservatezza sulle informazioni non pubbliche acquisite nell'esecuzione del Protocollo.",
      },
    ],
  },
  {
    id: 'art-14',
    code: 'ART. 14',
    shortTitle: 'Durata e monitoraggio',
    title: 'Art. 14 — Durata, monitoraggio e valutazione',
    group: 'articoli',
    items: [
      {
        id: 'a14-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Il Protocollo ha durata di dodici mesi dalla data di sottoscrizione, salvo rinnovo con accordo scritto delle Parti.',
      },
      {
        id: 'a14-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Le Parti effettuano un monitoraggio periodico del pilota, con report sui risultati rispetto agli indicatori dell'Allegato A e dell'Allegato D — Framework di Misurazione dell'Impatto, ai fini dell'avanzamento di cui all'art. 15.",
      },
      {
        id: 'a14-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "Al termine del periodo pilota, la Startup e l'Unione trasmettono alla Regione una relazione conclusiva sui risultati conseguiti.",
      },
    ],
  },
  {
    id: 'art-15',
    code: 'ART. 15',
    shortTitle: 'Avanzamento per fasi',
    title: 'Art. 15 — Avanzamento per fasi e criteri di successo',
    group: 'articoli',
    binding: true,
    widget: 'stage_gate',
    items: [
      {
        id: 'a15-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Il pilota è strutturato in fasi successive (Fase 0 — Preparazione; Fase 1 — Pilota; Fase 2 — Validazione; Fase 3 — Estensione/scala), secondo la sequenza del processo di innovazione.',
      },
      {
        id: 'a15-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Per ciascuna fase le Parti definiscono, nell'Allegato D — Framework di Misurazione dell'Impatto, obiettivi intermedi, indicatori e soglie minime di successo (es. numero di Voucher, pernottamenti, Eventi, presenze).",
      },
      {
        id: 'a15-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          'Al termine di ogni fase le Parti effettuano una valutazione congiunta dei risultati rispetto ai criteri di successo.',
      },
      {
        id: 'a15-4',
        kind: 'numbered',
        marker: '4.',
        originalText:
          'In base all\'esito della valutazione, le Parti decidono collegialmente: (a) avanzamento alla fase successiva, se i criteri di successo sono raggiunti; (b) stop e revisione, con sospensione temporanea e piano di rientro entro {{art15_rientro_gg}} giorni, se i criteri sono parzialmente raggiunti; (c) avanzamento con modifiche, con riduzione del perimetro (Comuni, operatori, servizi) o dei partner, se i risultati sono inferiori alle soglie ma con prospettive documentate; (d) terminazione del pilota senza penali, se i criteri non sono raggiunti e non vi sono prospettive ragionevoli.',
      },
      {
        id: 'a15-5',
        kind: 'numbered',
        marker: '5.',
        originalText:
          "L'ammissibilità alla fase successiva è subordinata al completamento soddisfacente della fase precedente.",
      },
      {
        id: 'a15-6',
        kind: 'numbered',
        marker: '6.',
        originalText:
          'La decisione di avanzamento, revisione o terminazione è adottata con atto scritto motivato e comunicata a tutte le Parti entro {{art15_comunicazione_gg}} giorni dalla valutazione.',
      },
    ],
  },
  {
    id: 'art-16',
    code: 'ART. 16',
    shortTitle: 'Invarianza della spesa',
    title: 'Art. 16 — Invarianza della spesa',
    group: 'articoli',
    binding: true,
    items: [
      {
        id: 'a16-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Nel pilota non è previsto alcun esborso a carico delle Parti pubbliche: la spesa pubblica è pari a zero (invarianza della spesa), in coerenza con la gratuità dei servizi di cui all’art. 7.',
      },
      {
        id: 'a16-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          'La copertura dei costi dei servizi della Startup e del Matching Grant avviene tramite commissioni eque a carico degli Operatori Locali, sponsor e monetizzazione delle attività di advertising, senza alterare il livello dei prezzi applicato dagli Operatori e senza costi fissi a carico degli Operatori Locali (art. 11).',
      },
      {
        id: 'a16-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          "L'eventuale prosecuzione del modello oltre il pilota è subordinata ad accordo scritto delle Parti.",
      },
    ],
  },
  {
    id: 'art-17',
    code: 'ART. 17',
    shortTitle: 'Recesso e controversie',
    title: 'Art. 17 — Recesso e controversie',
    group: 'articoli',
    binding: true,
    items: [
      {
        id: 'a17-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          'Ciascuna Parte può recedere dal Protocollo con preavviso scritto di {{art17_recesso_gg}} giorni, senza pregiudizio per le attività già avviate e per gli impegni assunti verso gli Operatori Locali e gli utilizzatori.',
      },
      {
        id: 'a17-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          "Le controversie derivanti dall'interpretazione e dall'esecuzione del Protocollo saranno risolte in via bonaria; in mancanza di accordo, sarà competente il foro di {{art17_foro}}.",
      },
    ],
  },
  {
    id: 'art-18',
    code: 'ART. 18',
    shortTitle: 'Disposizioni finali',
    title: 'Art. 18 — Disposizioni finali',
    group: 'articoli',
    items: [
      {
        id: 'a18-1',
        kind: 'numbered',
        marker: '1.',
        originalText:
          "Il Protocollo è sottoscritto con firma digitale, ai sensi dell'art. 15, comma 2-bis, della L. 241/1990.",
      },
      {
        id: 'a18-2',
        kind: 'numbered',
        marker: '2.',
        originalText:
          'Eventuali modifiche al Protocollo devono essere concordate per iscritto tra le Parti.',
      },
      {
        id: 'a18-3',
        kind: 'numbered',
        marker: '3.',
        originalText:
          'Costituiscono parte integrante del Protocollo i seguenti Allegati:',
      },
      {
        id: 'a18-a',
        kind: 'bullet',
        marker: '—',
        originalText:
          'Allegato A — Indicatori, obiettivi quantitativi e formula di calcolo (benchmark MarcheStorie);',
      },
      {
        id: 'a18-b',
        kind: 'bullet',
        marker: '—',
        originalText:
          "Allegato B — Requisiti di qualificazione dell'Elenco Aperto (open-house);",
      },
      {
        id: 'a18-c',
        kind: 'bullet',
        marker: '—',
        originalText:
          'Allegato C — Flussi informativi e separazione amministrativa/contabile.',
      },
      {
        id: 'a18-d',
        kind: 'bullet',
        marker: '—',
        originalText:
          "Allegato D — Framework di Misurazione dell'Impatto ai fini dello schema di finanziamento FNLC.",
      },
    ],
  },
];

/**
 * 18 Juridical Operational Guidance Slots ("Spazi Vuoti di Perfezionamento")
 * Each starts EMPTY (draftContent: '') so the Parties have clean operational workspaces
 * clearly separated from the canonical V4 skill prose.
 */
export const INITIAL_GUIDANCE_SLOTS: GuidanceSlot[] = [
  {
    id: 'slot-epi-id',
    anchorSectionId: 'epigrafe',
    archetype: 'gap',
    priority: 'alta',
    code: 'GAP-01',
    title: 'Identificazione formale delle Parti e poteri di firma',
    subtitle: 'Mancano estremi anagrafici, C.F./P.IVA, PEC, iscrizione sezione Startup Innovativa e delibere autorizzative.',
    description:
      'Prima della sottoscrizione digitale occorre individuare compiutamente la Startup (denominazione sociale, sede, C.F./P.IVA, numero REA, estremi di iscrizione nella sezione speciale ex art. 25 D.L. 179/2012, PEC) e gli estremi degli atti di autorizzazione alla stipula (Delibera di Giunta Regionale Marche, Delibera di Giunta dell’Unione Montana) per prevenire vizi di legittimazione rappresentativa.',
    legalBasis: ['D.L. 179/2012 art. 25', 'TUEL D.Lgs. 267/2000 art. 48/107', 'L.R. Marche statuto'],
    ownerSuggestion: ['startup', 'unione', 'regione'],
    guidingQuestions: [
      'La Startup mantiene i requisiti di iscrizione nella sezione speciale per tutti i 12 mesi del pilota?',
      'Per Regione Marche e Unione firma l’organo politico (Presidente) o il Dirigente competente su delega di Giunta?',
      'Quali sono gli indirizzi PEC ufficiali validi per tutte le comunicazioni vincolanti (recesso, stage-gate)?',
    ],
    suggestedDraft:
      '— [Denominazione Startup S.r.l.], Startup innovativa iscritta alla sezione speciale del Registro Imprese di [•], con sede legale in [•], C.F./P.IVA [•], PEC [•], in persona del legale rappresentante pro tempore [Nome Cognome], munito dei necessari poteri;\n— Unione Montana dei Monti Azzurri, con sede in San Ginesio (MC), C.F. [•], PEC [•], in persona di [•], autorizzato con Deliberazione n. [•] del [•];\n— Regione Marche, con sede in Ancona, Via Gentile da Fabriano 9, C.F. 80008630420, PEC [•], in persona di [•], autorizzato con D.G.R. n. [•] del [•].',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-prem-costi',
    anchorSectionId: 'premesse',
    archetype: 'alert',
    priority: 'critica',
    code: 'ALERT-01',
    title: 'Antinomia finanziaria: Premessa c) vs Art. 16 (Invarianza spesa)',
    subtitle: 'Chiarire la coesistenza tra "3.000 € / 2.100 € per Evento" e "spesa pubblica pari a zero".',
    description:
      'La Premessa c) e l’Art. 12 co. 2 citano un costo di «3.000 € di co-finanziamento per Evento» e «2.100 € invece che 10.000 €» per la Regione Marche, mentre l’Art. 16 co. 1 sancisce perentoriamente che «la spesa pubblica è pari a zero (invarianza della spesa)». In sede di visto di regolarità contabile (Collegio dei Revisori / Ragioneria Regionale / Corte dei Conti), tale apparente contraddizione può bloccare l’adozione della delibera. Occorre esplicitare nettamente la distinzione tra: (i) gratuità della Piattaforma nel pilota; (ii) budget welfare già stanziato; (iii) costo teorico/benchmark degli Eventi eventualmente coperti su capitoli preesistenti o nella futura fase FNLC.',
    legalBasis: ['D.Lgs. 118/2011', 'TUEL art. 151 co. 4', 'Art. 81 Cost.'],
    ownerSuggestion: ['regione', 'unione'],
    guidingQuestions: [
      'Durante i 12 mesi del pilota i 2.100 €/Evento regionali e i 3.000 €/Evento locali sono effettivamente erogati o rappresentano solo il parametro benchmark ex post per il futuro FNLC?',
      'Gli Eventi Spettacolo del pilota usano calendari e fondi comunali già approvati a bilancio?',
      'Come è calcolata la riduzione da 10.000 € a 2.100 € (fonti storiche MarcheStorie)?',
    ],
    suggestedDraft:
      'Precisazione interpretativa alla Premessa c): «Gli importi di 3.000 € per Evento (Unione) e 2.100 € (Regione) rappresentano esclusivamente il parametro di riferimento comparativo rispetto al costo storico di MarcheStorie ai fini della valutazione di efficienza e della potenziale definizione del futuro schema FNLC, ferma restando l’invarianza della spesa pubblica nella fase pilota di cui all’art. 16. Eventuali eventi realizzati dai Comuni si avvalgono unicamente di stanziamenti ordinari già previsti nei rispettivi bilanci o di risorse di sponsor privati.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-prem-acn',
    anchorSectionId: 'premesse',
    archetype: 'tax_reg',
    priority: 'alta',
    code: 'REG-01',
    title: 'Verifica sostanziale perimetro ACN (Cloud PA) e PSD2',
    subtitle: 'Le esclusioni in Premessa g) devono reggere sul piano dell’architettura tecnica, non solo lessicale.',
    description:
      'Dichiarare che la Startup non fornisce servizi cloud per la PA e non intermedia flussi finanziari non è sufficiente se, nei fatti, l’infrastruttura ospita dati personali di dipendenti regionali (es. SSO aziendale, anagrafiche, codici fiscali) o raccoglie somme per conto di terzi. In sede di audit AgID/ACN o Banca d’Italia prevale la sostanza tecnica (substance over form). Documentare un’architettura "zero-PII / token anonimizzati" e pagamenti diretti Ente→Operatore.',
    legalBasis: ['Determina ACN n. 307/2022 (Reg. Cloud PA)', 'D.Lgs. 11/2010 (PSD2)', 'D.L. 82/2021'],
    ownerSuggestion: ['startup', 'regione'],
    guidingQuestions: [
      'L’accesso dei dipendenti regionali alla Piattaforma avviene con codici voucher anonimi (senza importare database del personale)?',
      'Il pagamento del saldo Voucher avviene con bonifico/SDI diretto dalla PA (o dal dipendente a rimborso) all’Hotel/Ristorante?',
      'La Startup applica la propria commissione con fattura separata B2B emessa verso l’Operatore Locale?',
    ],
    suggestedDraft:
      'Specifica tecnica da inserire in Allegato C e richiamare in Premessa g): «La Piattaforma Abilitatrice non ospita banche dati della Pubblica Amministrazione né tratta dati anagrafici identificativi dei dipendenti pubblici in fase di erogazione del budget, operando mediante codici alfanumerici tokenizzati generati autonomamente dall’Ente. Nessuna somma riferita ai Voucher transita su conti correnti intestati o riconducibili alla Startup (esclusione attività di pagamento ex art. 1 D.Lgs. 11/2010).»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a1-perimetro',
    anchorSectionId: 'art-1',
    archetype: 'gap',
    priority: 'media',
    code: 'GAP-02',
    title: 'Perimetro territoriale e decorrenza effettiva dei 12 mesi',
    subtitle: 'Precisare i Comuni aderenti dell’Unione e se la durata decorre dalla firma o dall’avvio Fase 1.',
    description:
      'L’Art. 1 richiama una durata di dodici mesi ma, considerato il tempo tecnico necessario in Fase 0 (adozione atti regionali, contrattazione decentrata per il welfare, apertura dell’Elenco Aperto ex art. 9), far decorrere i 12 mesi dalla sottoscrizione rischia di comprimere la sperimentazione sul campo a pochi mesi. Inoltre conviene elencare i 15 Comuni dell’Unione Montana dei Monti Azzurri (o i cluster iniziali aderenti) per garantire certezza territoriale al pilota.',
    legalBasis: ['Art. 14 Protocollo V4', 'Statuto Unione Montana dei Monti Azzurri'],
    ownerSuggestion: ['unione'],
    guidingQuestions: [
      'Tutti i 15 Comuni dell’Unione partecipano fin dall’avvio o per gruppi/cluster progressivi (come citato all’art. 5)?',
      'I 12 mesi includono la Fase 0 o decorrono dal completamento degli atti propedeutici?',
    ],
    suggestedDraft:
      'Integrazione Art. 1, co. 1-bis: «La sperimentazione si svolge nel territorio dei Comuni aderenti all’Unione Montana dei Monti Azzurri elencati nell’Allegato A, eventualmente organizzati in cluster territoriali. La Fase 0 di preparazione non può superare 90 giorni dalla sottoscrizione; la durata operativa di dodici (12) mesi decorre dalla formale attivazione della Fase 1 attestata dalla Cabina di Regia.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a2-base-giuridica',
    anchorSectionId: 'art-2',
    archetype: 'alert',
    priority: 'alta',
    code: 'ALERT-02',
    title: 'Qualificazione trilaterale (PA–PA–Privato) e completezza clausole vincolanti',
    subtitle: 'Art. 15 L. 241/1990 riguarda solo accordi tra PA; includere Art. 18 tra le clausole vincolanti.',
    description:
      'L’Art. 18 richiama l’art. 15, co. 2-bis, L. 241/1990, che però disciplina gli accordi esclusivamente tra Pubbliche Amministrazioni. Poiché la Startup è un soggetto privato, l’innesto trilaterale va qualificato correttamente (es. protocollo di intesa misto: cooperazione ex art. 15 L. 241/1990 tra Regione e Unione + adesione del partner privato mediante contratto atipico gratuito / accordo sperimentale ex art. 13 co. 2 D.Lgs. 36/2023 e art. 1322 c.c.). Inoltre l’elenco di clausole vincolanti all’Art. 2 co. 1 omette l’Art. 18 (forma scritta modifiche e allegati) e la clausola di manleva/responsabilità.',
    legalBasis: ['L. 241/1990 artt. 11 e 15', 'D.Lgs. 36/2023 art. 13 co. 2', 'Codice Civile art. 1322'],
    ownerSuggestion: ['regione', 'unione', 'startup'],
    guidingQuestions: [
      'Le Parti intendono includere anche gli artt. 7 (gratuità), 18 (forma scritta/allegati) e la futura clausola IP/Responsabilità tra le disposizioni vincolanti?',
      'Occorre esplicitare la separazione tra cooperazione inter-istituzionale Regione–Unione e prestazione gratuita della Startup?',
    ],
    suggestedDraft:
      'Integrazione Art. 2: «1. Il Protocollo costituisce intesa programmatica trilaterale: nei rapporti tra Regione e Unione è inquadrato quale collaborazione inter-istituzionale ai sensi dell’art. 15 della L. 241/1990; nei rapporti con la Startup quale sperimentazione a titolo gratuito esclusa dal Codice ai sensi dell’art. 13, comma 2, del D.Lgs. 36/2023. Hanno efficacia immediatamente vincolante gli artt. 7, 10, 11, 13, 15, 16, 17 e 18 (nonché le clausole su proprietà intellettuale e responsabilità).»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a3-definizioni',
    anchorSectionId: 'art-3',
    archetype: 'gap',
    priority: 'media',
    code: 'GAP-03',
    title: 'Definizioni mancanti nel glossario (Art. 3)',
    subtitle: 'Integrare nozioni chiave: Utilizzatore, Accompagnatore, Commissione equa, Filiera Km 0, Sponsor, Cabina di Regia.',
    description:
      'Diversi termini richiamati con effetti operativi o fiscali negli articoli successivi risultano privi di definizione: «Accompagnatore» (cruciale ex art. 8 e TUIR art. 51 per sapere se può essere un soggetto non familiare), «Commissione equa» (per evitare indeterminabilità dell’obbligazione ex art. 1346 c.c.), «Filiera Prodotti Km 0» (richiamo a L. 61/2022), «Sponsor», «Utilizzatore» e «Cabina di Regia».',
    legalBasis: ['C.c. art. 1346', 'L. 17 maggio 2022 n. 61 (Km 0)', 'TUIR art. 12 e art. 51'],
    ownerSuggestion: ['startup', 'unione'],
    guidingQuestions: [
      'L’«Accompagnatore» che attiva il Matching Grant doppio (art. 8) può essere chiunque o solo un familiare ex art. 12 TUIR?',
      'Quale percentuale massima definisce la «Commissione equa» (es. non superiore al [•]% sul transato netto)?',
      'Anche i produttori Km 0 entrano nell’Elenco Aperto con requisiti dedicati in Allegato B?',
    ],
    suggestedDraft:
      '— «Utilizzatore»: il dipendente o funzionario dell’Ente Pubblico (o impresa aderente) titolare del Voucher di Welfare Aziendale;\n— «Accompagnatore»: la persona fisica che fruisce congiuntamente del pernottamento con l’Utilizzatore, fermo restando che l’eventuale esenzione fiscale del Voucher resta disciplinata dall’art. 51 TUIR;\n— «Commissione equa»: il corrispettivo percentuale, senza costi fissi e comunque entro il tetto massimo trasparente del [•]% IVA esclusa, riconosciuto dall’Operatore Locale alla Startup sulla domanda generata;\n— «Cabina di Regia»: il comitato paritetico di coordinamento e monitoraggio composto dai referenti designati da ciascuna Parte.',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a4-sponsor-aiuti',
    anchorSectionId: 'art-4',
    archetype: 'gap',
    priority: 'alta',
    code: 'GAP-04',
    title: 'Sponsorizzazioni CSR (Art. 134 Codice) e verifica Aiuti di Stato (Art. 107 TFUE)',
    subtitle: 'Disciplinare codice etico sponsor, uso dei loghi istituzionali e siti web gratuiti per le PMI.',
    description:
      'Due profili distinti: (1) se gli sponsor privati selezionati dalla Startup associano il proprio marchio ai loghi di Regione Marche o Unione Montana, occorre prevenire elusioni dell’art. 134 D.Lgs. 36/2023 (sponsorizzazioni pubbliche) e prevedere cause di esclusione etiche (es. gioco d’azzardo, armi, tabacco, contenziosi pendenti con la PA, cause artt. 94–98 D.Lgs. 36/2023); (2) la fornitura gratuita di un sito web e di advertising agli Operatori Locali è estranea agli aiuti di Stato (art. 107 TFUE) solo se finanziata integralmente con risorse private senza imputabilità allo Stato. Se in futuro confluiranno risorse FNLC, andrà verificato il regime de minimis.',
    legalBasis: ['D.Lgs. 36/2023 art. 134 e artt. 94–98', 'TFUE art. 107', 'Reg. (UE) 2023/2831 (De Minimis)'],
    ownerSuggestion: ['startup', 'regione'],
    guidingQuestions: [
      'Regione e Unione hanno diritto di veto preventivo sugli sponsor che espongono il brand accanto agli stemmi istituzionali?',
      'La proprietà del dominio web e dei contenuti del sito fornito all’Operatore Locale resta all’Operatore alla scadenza del pilota?',
      'Serve una dichiarazione espressa di esclusiva provenienza privata delle risorse per i siti web nella fase pilota?',
    ],
    suggestedDraft:
      'Clausola aggiuntiva Art. 4: «Gli accordi di sponsorizzazione sono stipulati in via autonoma dalla Startup nel rispetto dei requisiti morali di cui agli artt. 94–98 D.Lgs. 36/2023 ed escludono settori incompatibili con la missione istituzionale (gioco d’azzardo, tabacco, contenuti lesivi della dignità umana, soggetti in conflitto d’interessi o contenzioso con le Parti pubbliche). L’eventuale abbinamento con i loghi ufficiali di Regione e Unione richiede preventivo nulla osta scritto. I siti web e i servizi digitali sono integralmente finanziati da risorse private della Startup, senza impiego di risorse statali ai sensi dell’art. 107 TFUE.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a5-governance',
    anchorSectionId: 'art-5',
    archetype: 'gap',
    priority: 'alta',
    code: 'GAP-05',
    title: 'Governance assente: Cabina di Regia, Referenti e RUP',
    subtitle: 'Istituire un organo paritetico per adottare le decisioni "collegiali" previste dall’Art. 15.',
    description:
      'Il Protocollo menziona decisioni «collegiali» (Art. 15 co. 4) e attività di coordinamento continuo, ma non istituisce alcun organo di governance né indica i referenti operativi/RUP di ciascuna Parte. Inoltre, negli artt. 5 e 6 conviene armonizzare la punteggiatura degli elenchi puntati (alcuni punti chiudono con punto fermo, altri con punto e virgola) e allineare il coinvolgimento dei Comuni mediante convenzione o delega all’Unione.',
    legalBasis: ['D.Lgs. 36/2023 art. 15 (RUP)', 'L. 241/1990 art. 5', 'Art. 15 co. 4 Protocollo V4'],
    ownerSuggestion: ['unione', 'regione', 'startup'],
    guidingQuestions: [
      'Chi compone la Cabina di Regia (es. 1 referente titolare + 1 supplente per ciascuna Parte, senza gettoni di presenza)?',
      'Con quale cadenza si riunisce ordinariamente (es. mensile in Fase 0–1, trimestrale in Fase 2)?',
      'Le decisioni di stage-gate richiedono l’unanimità o la maggioranza con voto favorevole degli Enti pubblici?',
    ],
    suggestedDraft:
      'Proposta Art. 6-bis — Cabina di Regia e Referenti operativi: «1. Entro 15 giorni dalla sottoscrizione è istituita una Cabina di Regia paritetica composta da un referente designato da ciascuna Parte, senza alcun compenso, indennità o gettone di presenza. 2. La Cabina di Regia coordina il calendario operativo, valida i report di monitoraggio e istruisce le valutazioni di fase di cui all’art. 15. 3. Le deliberazioni sono adottate all’unanimità e risultano da apposito verbale sottoscritto dai referenti.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a6-fnlc',
    anchorSectionId: 'art-6',
    archetype: 'tax_reg',
    priority: 'media',
    code: 'REG-02',
    title: 'Requisiti europei per il dialogo FNLC (Reg. UE 2021/1060 art. 95)',
    subtitle: 'Precisare che i dati del pilota preparano la metodologia equa, verificabile e priva di doppio finanziamento.',
    description:
      'Ai sensi dell’art. 95 del Regolamento (UE) 2021/1060 (CPR), un finanziamento non collegato ai costi (FNLC) può essere attivato nei programmi FESR/FSE+ solo previa approvazione della Commissione Europea (modifica del Programma / Appendice 1 o atto delegato) basata su: condizioni di adempimento o risultati misurabili, metodo di calcolo trasparente degli importi, pista di controllo (audit trail) e meccanismo di verifica che escluda il doppio finanziamento. Precisare che la Regione non assume alcun obbligo di approvare lo schema né di affidarlo alla Startup senza futura gara.',
    legalBasis: ['Reg. (UE) 2021/1060 art. 95', 'Reg. Finanziario UE (doppio finanziamento)', 'Orientamenti CE FNLC'],
    ownerSuggestion: ['regione'],
    guidingQuestions: [
      'A quale Programma Regionale (PR Marche FESR o FSE+ 2021–2027) potrebbe riferirsi l’eventuale futuro schema FNLC?',
      'È chiarito che la partecipazione al pilota non attribuisce alcun diritto di prelazione o esclusiva alla Startup nella fase post-pilota?',
    ],
    suggestedDraft:
      'Integrazione Art. 6: «Resta espressamente inteso che la partecipazione della Startup alla fase pilota non attribuisce alcun diritto di esclusiva, prelazione o affidamento automatico per l’eventuale fase successiva di messa a sistema o di attuazione dello schema FNLC, per la quale la Regione applicherà integralmente la normativa vigente in materia di contratti pubblici e aiuti di Stato.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a7-gratuita',
    anchorSectionId: 'art-7',
    archetype: 'alert',
    priority: 'critica',
    code: 'ALERT-03',
    title: 'Onerosità indiretta, equo compenso (Art. 8 co. 2) e motivazione rafforzata',
    subtitle: 'La gratuità verso la PA va blindata rispetto ai ricavi indiretti della Startup (commissioni/sponsor/dati).',
    description:
      'L’Art. 7 esclude la gara invocando l’art. 13, co. 2, D.Lgs. 36/2023 (contratti a titolo gratuito). Tuttavia, la giurisprudenza amministrativa (Cons. Stato) qualifica un contratto come "oneroso" anche quando il privato ottiene un’utilità economica indiretta apprezzabile (es. accesso privilegiato alla platea dei dipendenti regionali, commissioni sugli esercenti, ritorno pubblicitario, valorizzazione dati). Inoltre, l’art. 8 co. 2 del Codice vieta prestazioni d’opera intellettuale gratuite salvo «casi eccezionali» con «adeguata motivazione». Serve preparare fin d’ora la scheda di motivazione rafforzata e prevedere una forma di pubblicità preventiva (avviso di manifestazione d’interesse/trasparenza ex ante) se la platea può interessare altri operatori di mercato.',
    legalBasis: ['D.Lgs. 36/2023 art. 13 co. 2 e 5', 'D.Lgs. 36/2023 art. 8 co. 2', 'D.Lgs. 36/2023 artt. 1–3', 'CGUE C-385/02 / Cons. Stato'],
    ownerSuggestion: ['regione', 'unione'],
    guidingQuestions: [
      'L’Unione o la Regione intendono pubblicare un avviso esplorativo / di trasparenza ex ante (15–30 gg) per verificare l’assenza di altri operatori disposti a offrire una sperimentazione analoga a titolo gratuito?',
      'Quali elementi oggettivi fondano il "caso eccezionale" richiesto dall’art. 8 co. 2 D.Lgs. 36/2023?',
      'La clausola vieta alla Startup l’utilizzo esclusivo della qualifica di fornitore ufficiale della Regione Marche?',
    ],
    suggestedDraft:
      'Integrazione Art. 7, co. 3-bis: «Ai fini degli artt. 1, 2, 3, 8 co. 2 e 13 co. 5 del D.Lgs. 36/2023, la natura eccezionale e non esclusiva del pilota è motivata dal carattere temporaneo (12 mesi), sperimentale e non oneroso per la finanza pubblica, finalizzato esclusivamente alla raccolta di evidenze empiriche per l’interesse pubblico regionale. Il presente Protocollo non conferisce alla Startup alcuna esclusiva; le Parti pubbliche si riservano di valutare proposte sperimentali analoghe di altri operatori in condizioni di parità e trasparenza.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a8-fiscale',
    anchorSectionId: 'art-8',
    archetype: 'tax_reg',
    priority: 'critica',
    code: 'TAX-01',
    title: 'Regime fiscale Voucher Welfare (TUIR art. 51) & Matching Grant (D.P.R. 62/2013)',
    subtitle: 'Hotel + Aperitivo-Cena nel pubblico impiego: verificare soglie fringe benefit, CCNL Funzioni Locali e regali/utilità.',
    description:
      'Due verifiche indispensabili con la Direzione Risorse Umane e il consulente fiscale:\n1) Nel comparto Funzioni Locali (CCNL 16.11.2022 art. 82 — Welfare integrativo), il pernottamento alberghiero e la somministrazione (aperitivo-cena) non sempre rientrano tra i servizi ricreativi esenti senza limiti ex art. 51 co. 2 lett. f) TUIR (spesso richiedono finalità culturale/ricreativa unitaria e offerta alla generalità/categorie di dipendenti), altrimenti concorrono al tetto annuo di esenzione dei fringe benefit (art. 51 co. 3 TUIR) o a tassazione ordinaria.\n2) Il Matching Grant (2 biglietti gratuiti offerti dalla Startup/sponsor a dipendenti pubblici) va verificato rispetto al Codice di comportamento dei dipendenti pubblici (D.P.R. 62/2013 art. 4 — soglia modico valore 150 €/anno per regali/altre utilità) e alla disciplina delle operazioni a premio (D.P.R. 430/2001).',
    legalBasis: ['D.P.R. 917/1986 (TUIR) art. 51 co. 2 lett. f) e co. 3', 'CCNL Funzioni Locali art. 82', 'D.P.R. 62/2013 art. 4', 'D.P.R. 430/2001'],
    ownerSuggestion: ['regione', 'startup'],
    guidingQuestions: [
      'Qual è il valore unitario stimato del Voucher (Hotel + Aperitivo-Cena) e del Matching Grant (2 biglietti)?',
      'Il Matching Grant è offerto alla generalità dei dipendenti aderenti in base a convenzione istituzionale (evitando profili di regalìa individuale ex D.P.R. 62/2013)?',
      'Il Voucher viene imputato come pacchetto ricreativo-culturale unitario (art. 51 co. 2 lett. f) o nel plafond fringe benefit (art. 51 co. 3)?',
      'Cosa accade se l’Utilizzatore annulla la prenotazione o l’Evento Spettacolo viene rinviato per maltempo?',
    ],
    suggestedDraft:
      'Integrazione Art. 8, co. 4: «La qualificazione fiscale e contributiva del Voucher di Welfare Aziendale è determinata da ciascun Ente datore di lavoro nei propri atti regolamentari e di contrattazione integrativa nel rispetto dell’art. 51 TUIR e del CCNL vigente. Il Matching Grant costituisce agevolazione promozionale generalizzata rivolta a tutti gli aventi diritto nell’ambito del pilota, di valore unitario comunque inferiore alle soglie di cui all’art. 4 del D.P.R. 62/2013, non convertibile in denaro e non cedibile a terzi. In caso di annullamento dell’Evento Spettacolo, il Matching Grant è riutilizzabile per altra data del calendario pilota.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a9-openhouse',
    anchorSectionId: 'art-9',
    archetype: 'tax_reg',
    priority: 'alta',
    code: 'REG-03',
    title: 'Neutralità algoritmica e chiarimento lessicale «open-house»',
    subtitle: 'Distinguere da "in-house providing" e garantire che la Piattaforma non faccia ranking a pagamento.',
    description:
      'Nella giurisprudenza UE (Falk Pharma C-410/14 e Tirkkonen C-9/17), il modello "open-house" esula dagli appalti pubblici solo se l’amministrazione NON opera alcuna scelta o graduatoria e l’utilizzatore finale sceglie liberamente tra tutti gli operatori qualificati. Se la Piattaforma Abilitatrice mostrasse gli Hotel/Ristoranti con ordinamenti preferenziali a pagamento (boost/sponsored listing) sui Voucher pubblici, salterebbe il presupposto della neutralità! Inoltre, chiarire la distinzione dall’istituto dell’«in-house providing» (art. 7 D.Lgs. 36/2023) per evitare equivoci con gli organi di controllo.',
    legalBasis: ['CGUE C-410/14 (Falk Pharma)', 'CGUE C-9/17 (Tirkkonen)', 'D.Lgs. 36/2023 art. 13', 'Reg. (UE) 2019/1150 (P2B)'],
    ownerSuggestion: ['unione', 'startup'],
    guidingQuestions: [
      'Con quale criterio neutro (es. alfabetico, distanza dall’Evento, rotazione casuale, disponibilità) sono ordinati gli Operatori nell’Elenco Aperto?',
      'Entro quanti giorni l’Unione iscrive un nuovo Operatore che presenta domanda completa (es. 10 gg lavorativi)?',
      'Dove è pubblicato permanentemente l’avviso (Albo Pretorio, Amministrazione Trasparente, sito Unione e Digital Hub)?',
    ],
    suggestedDraft:
      'Integrazione Art. 9, co. 3-bis: «L’Elenco Aperto opera quale sistema non selettivo di accreditamento (c.d. modello "open-house" secondo la giurisprudenza UE, distinto dall’affidamento in-house). La scelta dell’Operatore Locale spetta esclusivamente e liberamente all’Utilizzatore finale. All’interno della sezione dedicata al riscatto dei Voucher, la Piattaforma Abilitatrice espone tutti gli Operatori iscritti secondo criteri oggettivi, trasparenti e non discriminatori (es. prossimità geografica, disponibilità o rotazione), con espresso divieto di posizionamenti prioritari a pagamento.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a10-cig',
    anchorSectionId: 'art-10',
    archetype: 'tax_reg',
    priority: 'alta',
    code: 'TAX-02',
    title: 'Tracciabilità flussi (L. 136/2010), CIG ANAC, DURC e Fatturazione SDI',
    subtitle: 'Precisare le modalità operative per i pagamenti dell’Ente agli Operatori prima dell’avvio Fase 1.',
    description:
      'L’Art. 10 co. 3 rinvia la decisione sul «CIG unico». Alla luce della Delibera ANAC n. 585/2023 (aggiornamento linee guida tracciabilità ex L. 136/2010 per il nuovo Codice), per i contratti esclusi e i sistemi di accreditamento open-house occorre verificare se il saldo dell’Ente verso gli Operatori dell’Elenco Aperto richieda l’acquisizione di CIG tramite PCP/Piattaforme certificate, ovvero se si operi tramite rimborso diretto in busta paga al dipendente su giustificativo fiscale (in tal caso non vi è flusso PA→Operatore). Precisare anche verifica DURC e split payment (art. 17-ter D.P.R. 633/1972).',
    legalBasis: ['L. 136/2010 art. 3', 'Delibera ANAC n. 585/2023', 'D.M. 55/2013 (FatturaPA)', 'D.P.R. 633/1972 art. 17-ter'],
    ownerSuggestion: ['regione', 'unione'],
    guidingQuestions: [
      'Il modello prescelto dalla Regione è il pagamento diretto Regione→Hotel/Ristorante (con fattura PA) oppure il rimborso/credito al dipendente?',
      'Se c’è pagamento diretto, l’Operatore deve possedere DURC regolare al momento dell’iscrizione e del saldo?',
      'Entro quale termine (prima dell’avvio della Fase 1) sarà sciolta la riserva sul CIG?',
    ],
    suggestedDraft:
      'Integrazione Art. 10, co. 3: «Prima dell’avvio della Fase 1, le Parti pubbliche definiscono nell’Allegato C, nel rispetto della L. 136/2010 e della Delibera ANAC n. 585/2023, il modello di liquidazione dei Voucher (pagamento diretto dietro fattura elettronica e verifica di regolarità contributiva DURC con acquisizione dei relativi CIG, oppure rimborso documentato all’Utilizzatore), garantendo in ogni caso piena tracciabilità e separazione contabile rispetto ad ogni servizio accessorio.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a11-parity',
    anchorSectionId: 'art-11',
    archetype: 'alert',
    priority: 'critica',
    code: 'ALERT-04',
    title: 'Rischio NULLITÀ Antitrust: divieto di Parity Rate alberghiera (L. 124/2017)',
    subtitle: 'Riformulare "non alterano il prezzo applicato" come divieto di sovrapprezzo sul Voucher, NON parità tariffaria.',
    description:
      'L’art. 1, comma 166, della Legge n. 124/2017 (Legge Concorrenza) dichiara NULLO ogni patto con il quale un’impresa turistico-ricettiva si obbliga a non praticare alla clientela finale prezzi e condizioni migliori rispetto a quelli pubblicati su piattaforme di intermediazione (c.d. clausole di parity rate, strette o ampie). Per evitare la nullità dell’Art. 11 co. 2 [clausola vincolante], la previsione va formulata rigorosamente come **divieto di applicare maggiorazioni discriminatorie (surcharge)** ai possessori di Voucher rispetto alla tariffa pubblica di listino del giorno, lasciando l’Hotel sempre libero di praticare prezzi inferiori sui propri canali diretti. Occorre inoltre indicare un **tetto percentuale massimo** alle «commissioni eque».',
    legalBasis: ['L. 4 agosto 2017 n. 124 art. 1 co. 166', 'L. 287/1990 (Antitrust)', 'TFUE art. 101', 'Reg. (UE) 2019/1150'],
    ownerSuggestion: ['startup', 'unione', 'regione'],
    guidingQuestions: [
      'Qual è il cap percentuale massimo della commissione su Voucher vs domanda da Advertising?',
      'L’Operatore Locale può modificare liberamente la propria tariffa di listino in bassa/alta stagione e offrire sconti diretti?',
      'Come è definito il divieto di costi fissi in caso di recesso dell’Operatore dall’Elenco Aperto?',
    ],
    suggestedDraft:
      'Proposta di riformulazione Art. 11, co. 2: «Le commissioni applicate dalla Startup, contenute entro la misura massima trasparente stabilita nelle condizioni generali non negoziabili dell’Allegato B e prive di qualsiasi costo fisso o canone ricorrente, non possono comportare l’applicazione di sovrapprezzi discriminatori a carico dell’Utilizzatore del Voucher rispetto alla tariffa ordinaria esposta al pubblico dall’Operatore per la medesima data e tipologia di servizio. Resta pienamente impregiudicata la libertà dell’Operatore Locale di praticare prezzi e condizioni migliori sui propri canali diretti o su altre piattaforme, nel pieno rispetto dell’art. 1, comma 166, della L. 124/2017.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a12-adv-audit',
    anchorSectionId: 'art-12',
    archetype: 'gap',
    priority: 'media',
    code: 'GAP-08',
    title: 'Accesso agli account advertising e verifica indipendente dei KPI',
    subtitle: 'Precisare titolarità degli account adv, privilegi read-only e separazione dai dati FNLC.',
    description:
      'L’Art. 12 co. 2 lett. b) riconosce ai Comuni l’accesso all’account pubblicitario per verificare reach, visualizzazioni e conversioni. Occorre chiarire: (1) la modalità tecnica di accesso (ruolo «sola lettura / analista» per evitare responsabilità amministrative dei Comuni su creatività o spese adv); (2) la conformità delle creatività istituzionali alla normativa sulla comunicazione pubblica (L. 150/2000) e sulla par condicio in periodi elettorali; (3) il divieto di utilizzare metriche pubblicitarie autoreferenziali (impression) come unico parametro per il futuro schema FNLC, privilegiando KPI verificabili ex post (pernottamenti, fatture Voucher, biglietti emessi).',
    legalBasis: ['L. 7 giugno 2000 n. 150 (Comunicazione PA)', 'L. 28/2000 (Par condicio)', 'Reg. (UE) 2021/1060 art. 95'],
    ownerSuggestion: ['startup', 'unione'],
    guidingQuestions: [
      'L’accesso dei Comuni agli account adv è configurato in modalità "sola lettura" tramite dashboard o Business Manager?',
      'Le campagne che recano loghi di Comuni/Unione vengono sospese o adeguate in periodo di par condicio elettorale?',
    ],
    suggestedDraft:
      'Integrazione Art. 12, co. 3-bis: «L’accesso agli account pubblicitari riconosciuto all’Unione e ai Comuni avviene esclusivamente con profilo di sola lettura (read-only) a fini di trasparenza e verifica. Le campagne che impiegano segni distintivi istituzionali rispettano la L. 150/2000 e i vincoli vigenti in periodo elettorale (L. 28/2000). Ai fini dell’eventuale schema FNLC rilevano esclusivamente gli indicatori oggettivi e verificabili documentati nell’Allegato D.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a13-gdpr',
    anchorSectionId: 'art-13',
    archetype: 'tax_reg',
    priority: 'alta',
    code: 'REG-04',
    title: 'GDPR: termine obbligatorio per nomina art. 26/28, Referral Marketing e DPIA',
    subtitle: 'Imporre la firma dell’atto privacy PRIMA del go-live Fase 1 e regolare il consenso per referral/advertising.',
    description:
      'L’Art. 13 co. 2 usa un termine obsoleto («incaricato» — oggi «soggetto autorizzato» ex art. 2-quaterdecies D.Lgs. 196/2003) e rinvia l’atto integrativo senza indicare una scadenza: nessun dato personale può essere trattato legalmente prima della sottoscrizione dell’accordo di contitolarità (art. 26 GDPR) o nomina a responsabile (art. 28 GDPR). Inoltre, il **referral marketing** e il **retargeting/advertising** richiedono consenso espresso e separato dell’interessato (art. 6.1.a GDPR e art. 130 Codice Privacy), mai subordinabile all’ottenimento del Voucher welfare!',
    legalBasis: ['Reg. (UE) 2016/679 artt. 6, 7, 26, 28, 32, 35', 'D.Lgs. 196/2003 artt. 2-quaterdecies e 130', 'Linee guida Garante Privacy'],
    ownerSuggestion: ['regione', 'startup', 'unione'],
    guidingQuestions: [
      'I dati dei dipendenti pubblici sono assolutamente segregati e vietati per finalità di marketing verso gli sponsor?',
      'L’adesione al referral marketing è puramente facoltativa (opt-in separato)?',
      'È necessaria una Valutazione d’Impatto (DPIA ex art. 35 GDPR) in caso di incrocio dati tra comportamenti d’acquisto e campagne adv?',
    ],
    suggestedDraft:
      'Integrazione Art. 13, co. 2-bis: «L’atto integrativo di cui al comma 2 (accordo di contitolarità ex art. 26 o designazione a responsabile ex art. 28 GDPR) è sottoscritto inderogabilmente prima dell’avvio della Fase 1. I dati personali degli Utilizzatori non possono in alcun caso essere ceduti a sponsor o terzi né trattati per finalità promozionali, di advertising o di referral marketing senza previo consenso espresso, libero, specifico e revocabile dell’interessato, il cui mancato rilascio non pregiudica in alcun modo la fruizione del Voucher né del Matching Grant.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a14-ip-exit',
    anchorSectionId: 'art-14',
    archetype: 'gap',
    priority: 'alta',
    code: 'GAP-06',
    title: 'Clausola mancante: Proprietà Intellettuale, Dati Aggregati & Exit Strategy',
    subtitle: 'Disciplinare titolarità del software, riuso dei dati FNLC e sorte del Digital Hub a fine pilota.',
    description:
      'Il testo V4 non contiene alcuna disciplina su: (a) titolarità della Piattaforma Abilitatrice e del know-how pregresso della Startup (background IP); (b) titolarità e licenza d’uso dei report, dataset anonimizzati e metodologia FNLC generati dal pilota (foreground IP — la Regione deve poterli pubblicare e usare per future gare aperte senza lock-in!); (c) destino dei domini web, account advertising, recensioni e siti degli Operatori Locali alla scadenza o recesso (portabilità anti lock-in). Manca inoltre la clausola di **responsabilità, manleva e polizza RC**.',
    legalBasis: ['D.Lgs. 30/2005 (CPI)', 'L. 633/1941', 'Reg. (UE) 2023/2854 (Data Act)', 'CAD art. 50/69'],
    ownerSuggestion: ['startup', 'regione', 'unione'],
    guidingQuestions: [
      'A chi resta intestato il dominio del «Digital Hub della Destinazione» se il pilota termina dopo 12 mesi?',
      'La Regione può pubblicare in formato open data gli indicatori aggregati e la metodologia FNLC verso la Commissione Europea?',
      'La Startup dispone di una polizza RC professionale/cyber per i rischi tecnologici legati alla Piattaforma?',
    ],
    suggestedDraft:
      'Proposta Art. 14-bis — Proprietà intellettuale, portabilità ed exit strategy: «1. Restano di esclusiva titolarità della Startup il codice sorgente, gli algoritmi e il know-how della Piattaforma Abilitatrice (background IP). 2. I dati aggregati e anonimizzati di monitoraggio, i report e gli esiti metodologici funzionali allo schema FNLC sono liberamente utilizzabili e pubblicabili da Regione e Unione, con licenza irrevocabile e gratuita, anche ai fini di future procedure selettive aperte. 3. Alla cessazione del pilota, la Startup assicura per 60 giorni l’esportazione gratuita dei contenuti redazionali e dei dati di titolarità dei Comuni e degli Operatori Locali (portabilità), escluso ogni vincolo di lock-in.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a15-fields',
    anchorSectionId: 'art-15',
    archetype: 'field',
    priority: 'critica',
    code: 'FIELD-01',
    title: 'Compilazione termini Stage-Gate [•] e quorum decisionale',
    subtitle: '2 segnaposto [•] aperti nell’Art. 15 (piano di rientro e notifica motivata) + regola di voto.',
    description:
      'L’Art. 15 [clausola vincolante] presenta due campi aperti [•] nei commi 4 lett. b) e 6. Compilandoli qui sotto il testo ufficiale del Protocollo si aggiorna automaticamente. Inoltre conviene specificare: (i) cosa accade in caso di stallo ("deadlock") nella decisione collegiale; (ii) la salvaguardia dei Voucher e dei Matching Grant già emessi ma non ancora riscattati in caso di sospensione o terminazione anticipata.',
    legalBasis: ['Art. 15 co. 4 lett. b) e co. 6 Protocollo V4', 'C.c. art. 1373'],
    ownerSuggestion: ['unione', 'regione', 'startup'],
    guidingQuestions: [
      'Il termine per il piano di rientro (co. 4 lett. b) è congruo rispetto al calendario stagionale degli eventi?',
      'In caso di disaccordo tra le Parti sull’avanzamento, prevale la sospensione cautelativa?',
      'Quale finestra temporale (run-off) tutela i Voucher già assegnati ai dipendenti in caso di terminazione?',
    ],
    suggestedDraft:
      'Integrazione Art. 15, co. 4-bis: «In caso di mancato raggiungimento dell’unanimità entro 15 giorni dalla valutazione congiunta, la fase successiva rimane sospesa. In ogni ipotesi di stop o terminazione resta comunque garantita, per un periodo di run-off di 90 giorni, la fruizione dei Voucher di Welfare Aziendale e dei Matching Grant già validamente emessi e prenotati.»',
    linkedPlaceholderIds: ['art15_rientro_gg', 'art15_comunicazione_gg'],
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a16-budget',
    anchorSectionId: 'art-16',
    archetype: 'gap',
    priority: 'alta',
    code: 'GAP-07',
    title: 'Clausola di raccordo sul Budget Welfare già stanziato',
    subtitle: 'Chiarire che l’utilizzo del fondo welfare del personale non costituisce "nuova o maggiore spesa".',
    description:
      'In contabilità pubblica, la formula standard di invarianza finanziaria recita che dall’attuazione dell’atto «non derivano nuovi o maggiori oneri a carico della finanza pubblica». Poiché la Regione mette a disposizione dei propri funzionari i Voucher di Welfare Aziendale (Art. 6), precisare che tali Voucher attingono esclusivamente alle risorse già stanziate nei fondi della contrattazione integrativa vigente evita contestazioni sul fatto che il Voucher sia comunque una "spesa pubblica".',
    legalBasis: ['L. 196/2009 art. 17', 'D.Lgs. 165/2001 art. 40', 'D.Lgs. 118/2011'],
    ownerSuggestion: ['regione', 'unione'],
    guidingQuestions: [
      'Qual è il capitolo di bilancio / fondo CCNL regionale che copre i Voucher dei dipendenti nella fase pilota?',
      'Sono inclusi eventuali costi indiretti di comunicazione istituzionale e personale (coperti con risorse umane/strumentali disponibili a legislazione vigente)?',
    ],
    suggestedDraft:
      'Integrazione Art. 16, co. 1-bis: «Le Parti pubbliche provvedono agli adempimenti amministrativi e organizzativi con le risorse umane, strumentali e finanziarie già disponibili a legislazione vigente, senza nuovi o maggiori oneri a carico dei rispettivi bilanci. La provvista dei Voucher di Welfare Aziendale eventualmente erogati ai dipendenti deriva esclusivamente dalle risorse già allocate nei fondi contrattuali vigenti per il welfare integrativo.»',
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a17-fields',
    anchorSectionId: 'art-17',
    archetype: 'field',
    priority: 'critica',
    code: 'FIELD-02',
    title: 'Compilazione Recesso [•] e Foro Competente [•] (Giurisdizione TAR Marche!)',
    subtitle: '2 segnaposto [•] aperti + avvertenza sulla giurisdizione esclusiva amministrativa ex art. 133 c.p.a.',
    description:
      'ATTENZIONE GIURIDICA: L’Art. 17 co. 2 rimanda a un «foro competente» come nei contratti civilistici ordinari. Tuttavia, le controversie in materia di formazione, conclusione ed esecuzione di accordi integrativi/sostitutivi o tra PA (artt. 11 e 15 L. 241/1990) appartengono alla **giurisdizione esclusiva inderogabile del Giudice Amministrativo** (TAR Marche, con sede in Ancona) ai sensi dell’art. 133, co. 1, lett. a), n. 2, D.Lgs. 104/2010 (c.p.a.). La clausola di foro ordinario (es. Tribunale di Ancona) opera solo per le controversie meramente privatistiche/patrimoniali estranee al perimetro dell’art. 133 c.p.a. Valutare anche un termine espresso (es. 30 gg) per il tentativo bonario.',
    legalBasis: ['D.Lgs. 104/2010 (c.p.a.) art. 133 co. 1 lett. a) n. 2', 'L. 241/1990 art. 15', 'C.p.c. art. 25 (Foro erariale)'],
    ownerSuggestion: ['regione', 'unione'],
    guidingQuestions: [
      'Il preavviso di recesso (es. 60 giorni) è sufficiente per non interrompere un Evento Spettacolo già promosso?',
      'Occorre prevedere anche una causa di recesso immediato per giusta causa / sopravvenuti motivi di pubblico interesse (art. 11 co. 4 L. 241/1990)?',
      'Si prevede un termine massimo (es. 30 gg) per la composizione bonaria in Cabina di Regia?',
    ],
    suggestedDraft:
      'Proposta integrazione Art. 17, co. 2: «Le Parti si impegnano a comporre in via bonaria ogni controversia entro 30 giorni dalla formale contestazione mediante convocazione della Cabina di Regia. In difetto di accordo, ferme restando le ipotesi di giurisdizione esclusiva del Tribunale Amministrativo Regionale per le Marche ai sensi dell’art. 133, comma 1, lett. a), n. 2, del D.Lgs. 104/2010, per ogni altra controversia sarà competente in via esclusiva il Foro di Ancona.»',
    linkedPlaceholderIds: ['art17_recesso_gg', 'art17_foro'],
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
  {
    id: 'slot-a18-firma',
    anchorSectionId: 'art-18',
    archetype: 'field',
    priority: 'alta',
    code: 'FIELD-03',
    title: 'Firma digitale CAD, imposta di bollo, registrazione e luogo/data [•]',
    subtitle: 'Integrare il richiamo al D.Lgs. 82/2005 (CAD), il regime fiscale dell’atto e il campo Luogo/Data.',
    description:
      'Poiché tra i firmatari figura un soggetto privato (Startup), oltre all’art. 15 co. 2-bis L. 241/1990 conviene richiamare gli artt. 20 e 24 del D.Lgs. 82/2005 (Codice dell’Amministrazione Digitale — firma PAdES/CAdES). È buona prassi inserire anche la clausola su **imposta di bollo** (D.P.R. 642/1972 — esenzione o assolvimento virtuale a carico Startup) e **registrazione solo in caso d’uso** (D.P.R. 131/1986 art. 5 e Tariffa Parte II), nonché la clausola di **trasparenza e anticorruzione** (D.Lgs. 33/2013 e pantouflage art. 53 co. 16-ter D.Lgs. 165/2001).',
    legalBasis: ['D.Lgs. 82/2005 (CAD) artt. 20 e 24', 'D.P.R. 642/1972 (Bollo)', 'D.P.R. 131/1986 (Registro)', 'D.Lgs. 33/2013', 'D.Lgs. 165/2001 art. 53 co. 16-ter'],
    ownerSuggestion: ['regione', 'unione', 'startup'],
    guidingQuestions: [
      'La Startup beneficia di esenzione dal bollo o lo assolve in modo virtuale (16 € ogni 4 facciate / 100 righe)?',
      'Il Protocollo è soggetto a pubblicazione in "Amministrazione Trasparente" (sezione Provvedimenti / Accordi con altre PA ex art. 23 D.Lgs. 33/2013)?',
      'Occorre inserire la dichiarazione anti-pantouflage della Startup (art. 53 co. 16-ter D.Lgs. 165/2001)?',
    ],
    suggestedDraft:
      'Integrazione Art. 18, co. 1-bis e 4: «Il presente Protocollo è sottoscritto digitalmente ai sensi degli artt. 20 e 24 del D.Lgs. 82/2005 (CAD) e si perfeziona alla data dell’ultima firma digitale apposta. È soggetto a registrazione solo in caso d’uso ai sensi del D.P.R. 131/1986, con spese a carico della parte richiedente. L’imposta di bollo è assolta secondo la normativa vigente. Le Parti prendono atto degli obblighi di pubblicazione ex D.Lgs. 33/2013 e la Startup attesta l’insussistenza delle cause di incompatibilità di cui all’art. 53, comma 16-ter, D.Lgs. 165/2001 (pantouflage).»',
    linkedPlaceholderIds: ['firma_luogo_data'],
    draftContent: '',
    status: 'vuoto',
    approvals: { startup: false, unione: false, regione: false },
    promotedToText: false,
    comments: [],
  },
];

export const INITIAL_ANNEX_A: AnnexARow[] = [
  {
    id: 'aa-1',
    indicator: 'Numero Eventi realizzati nel pilota',
    unit: 'n. Eventi',
    benchmark: 'MarcheStorie: 10.000 €/Evento (Reg.)',
    targetPilot: '',
    source: 'Calendario Unione + verbali',
    note: 'Include pre-evento e giorno successivo',
  },
  {
    id: 'aa-2',
    indicator: 'Voucher Welfare Aziendale erogati e riscattati',
    unit: 'n. Voucher',
    benchmark: 'Baseline: 0 (nuovo canale)',
    targetPilot: '',
    source: 'Report aggregato Piattaforma',
    note: 'Hotel + Aperitivo-Cena',
  },
  {
    id: 'aa-3',
    indicator: 'Pernottamenti generati nella destinazione',
    unit: 'n. notti / presenze',
    benchmark: 'Da inserire (dati ISTAT/DMS Marche)',
    targetPilot: '',
    source: 'Flussi strutture ricettive / Alloggiati',
    note: 'Distingue Utilizzatore + Accompagnatore',
  },
  {
    id: 'aa-4',
    indicator: 'Matching Grant convertiti (biglietti spettacolo)',
    unit: 'n. biglietti (doppi/singoli)',
    benchmark: 'Rapporto conversione target [•]%',
    targetPilot: '',
    source: 'Ticketing Evento Spettacolo',
    note: 'Verifica estensione al giorno successivo',
  },
  {
    id: 'aa-5',
    indicator: 'Operatori Locali iscritti all’Elenco Aperto',
    unit: 'n. Hotel / Ristoranti / Km 0',
    benchmark: 'Copertura minima Comuni aderenti',
    targetPilot: '',
    source: 'Registro Elenco Aperto Unione',
    note: 'Suddivisi per categoria e Comune',
  },
  {
    id: 'aa-6',
    indicator: 'Costo pubblico unitario per Evento (regime FNLC)',
    unit: '€/Evento',
    benchmark: '3.000 € Unione / 2.100 € Regione',
    targetPilot: '0 € in fase pilota (art. 16)',
    source: 'Relazione conclusiva art. 14',
    note: 'Formula comparativa da definire',
  },
];

export const INITIAL_ANNEX_B: AnnexBItem[] = [
  {
    id: 'ab-1',
    category: 'Idoneità',
    requirement: 'Sede operativa in uno dei Comuni dell’Unione Montana dei Monti Azzurri e iscrizione CCIAA (ATECO ricettivo / ristorazione / produttori Km 0)',
    mandatory: true,
    verifiedBy: 'Unione',
    checked: true,
  },
  {
    id: 'ab-2',
    category: 'Abilitazioni',
    requirement: 'Possesso di CIN (Codice Identificativo Nazionale ex D.L. 145/2023), SCIA/licenza attiva e rispetto norme igienico-sanitarie (HACCP)',
    mandatory: true,
    verifiedBy: 'Unione',
    checked: true,
  },
  {
    id: 'ab-3',
    category: 'Integrità',
    requirement: 'Assenza di cause di esclusione di cui agli artt. 94–95 D.Lgs. 36/2023 (autocertificazione D.P.R. 445/2000 con controlli a campione)',
    mandatory: true,
    verifiedBy: 'Unione',
    checked: false,
  },
  {
    id: 'ab-4',
    category: 'Regolarità',
    requirement: 'Regolarità contributiva (DURC) e tracciabilità conto corrente dedicato ai sensi della L. 136/2010',
    mandatory: true,
    verifiedBy: 'Unione / Regione',
    checked: false,
  },
  {
    id: 'ab-5',
    category: 'Trasparenza',
    requirement: 'Accettazione delle condizioni standard non negoziabili: divieto di surcharge su Voucher, libertà tariffaria ex L. 124/2017, cap commissione [•]%',
    mandatory: true,
    verifiedBy: 'Unione + Startup',
    checked: false,
  },
  {
    id: 'ab-6',
    category: 'Qualità',
    requirement: 'Disponibilità ad emettere fattura elettronica PA (SDI) o ricevuta fiscale conforme ai requisiti dell’art. 51 TUIR',
    mandatory: true,
    verifiedBy: 'Unione',
    checked: false,
  },
];

export const INITIAL_ANNEX_C: AnnexCRow[] = [
  {
    id: 'ac-1',
    flowType: 'Valore Voucher Welfare (Pernottamento + Aperitivo-Cena)',
    origin: 'Ente Pubblico datore di lavoro (o Dipendente a rimborso)',
    destination: 'Operatore Locale iscritto ad Elenco Aperto',
    startupRole: 'Nessun transito monetario (solo token tecnico)',
    document: 'Fattura elettronica SDI / Ricevuta fiscale',
    cigRequired: 'Da definire pre-Fase 1 (Del. ANAC 585/2023)',
  },
  {
    id: 'ac-2',
    flowType: 'Servizi extra fuori Voucher (es. notti aggiuntive, bevande extra)',
    origin: 'Utilizzatore finale / Accompagnatore',
    destination: 'Operatore Locale',
    startupRole: 'Estraneo al pagamento (separazione contabile art. 10.2)',
    document: 'Documento commerciale / Fattura al privato',
    cigRequired: 'No (rapporto privato)',
  },
  {
    id: 'ac-3',
    flowType: 'Commissione equa B2B (senza costi fissi)',
    origin: 'Operatore Locale',
    destination: 'Startup',
    startupRole: 'Fatturazione diretta B2B per servizi digitali/domanda',
    document: 'Fattura B2B privata con aliquota IVA ordinaria',
    cigRequired: 'No (rapporto B2B privato)',
  },
  {
    id: 'ac-4',
    flowType: 'Copertura Matching Grant & Sponsorizzazioni CSR',
    origin: 'Startup / Sponsor privati selezionati',
    destination: 'Biglietteria / Organizzatore Evento Spettacolo',
    startupRole: 'Contratti privati di sponsorizzazione / promozione',
    document: 'Contratto sponsorizzazione + fattura',
    cigRequired: 'No (salvo art. 134 D.Lgs. 36/2023 se ente pubblico)',
  },
];

export const INITIAL_ANNEX_D: AnnexDStage[] = [
  {
    id: 'ad-0',
    phase: 'Fase 0 — Preparazione',
    duration: 'Mesi 0–2 (da definire)',
    condition: 'Adozione atti attuativi, atto privacy GDPR (art. 26/28), apertura Elenco Aperto e nomina Cabina di Regia',
    threshold: '',
    auditEvidence: 'Delibere, pubblicazione Avviso Elenco Aperto, verbale insediamento',
    fnlcRelevance: 'Verifica prerequisiti di conformità ex ante',
  },
  {
    id: 'ad-1',
    phase: 'Fase 1 — Pilota',
    duration: 'Mesi 3–7 (da definire)',
    condition: 'Primi Eventi Spettacolo, attivazione Voucher Welfare dipendenti e Matching Grant su cluster iniziale Comuni',
    threshold: '',
    auditEvidence: 'Log token riscattati (anonimi), fatture/quietanze, presenze biglietteria',
    fnlcRelevance: 'Raccolta dati reali per calibrazione costi/risultati unitari',
  },
  {
    id: 'ad-2',
    phase: 'Fase 2 — Validazione',
    duration: 'Mesi 8–10 (da definire)',
    condition: 'Confronto KPI con benchmark MarcheStorie, audit trail indipendente, verifica assenza doppio finanziamento',
    threshold: '',
    auditEvidence: 'Report comparativo, scheda statistica ISTAT/DMS, verifica campione',
    fnlcRelevance: 'Costruzione metodologia "equa, giusta e verificabile" art. 95 CPR',
  },
  {
    id: 'ad-3',
    phase: 'Fase 3 — Estensione / Scala',
    duration: 'Mesi 11–12 (da definire)',
    condition: 'Relazione conclusiva, dossier tecnico per interlocuzione Commissione Europea e valutazione continuità',
    threshold: '',
    auditEvidence: 'Relazione finale art. 14 co. 3 + proposta Appendice Programma PR',
    fnlcRelevance: 'Eventuale attivazione schema FNLC (previa procedura competitiva se dovuta)',
  },
];

export const OPEN_HOUSE_CHECKS: OpenHouseCheck[] = [
  {
    id: 'oh-1',
    title: 'Apertura permanente senza termini di chiusura',
    caseLaw: 'CGUE C-410/14 (Falk Pharma), §38–42',
    description:
      'Ogni Hotel, Ristorante o produttore Km 0 con i requisiti dell’Allegato B può aderire in qualsiasi momento durante i 12 mesi.',
    verified: true,
  },
  {
    id: 'oh-2',
    title: 'Assenza di selezione comparativa e graduatoria',
    caseLaw: 'CGUE C-9/17 (Tirkkonen), §30–35',
    description:
      'L’Unione non compara né limita il numero di operatori ammessi: tutti i soggetti qualificati sono convenzionati automaticamente.',
    verified: true,
  },
  {
    id: 'oh-3',
    title: 'Condizioni predeterminate, uguali e non negoziabili',
    caseLaw: 'Art. 9, comma 3, Protocollo V4',
    description:
      'Cap commissioni, standard di servizio e regole di riscatto Voucher sono identici per tutti e pubblicati preventivamente.',
    verified: true,
  },
  {
    id: 'oh-4',
    title: 'Scelta esclusiva dell’Utilizzatore & neutralità algoritmica',
    caseLaw: 'Profilo da integrare (GAP REG-03)',
    description:
      'La Piattaforma non deve applicare boost o posizionamenti a pagamento nella vetrina di riscatto dei Voucher pubblici.',
    verified: false,
  },
];
