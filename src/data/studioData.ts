/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MilestoneProgress {
  stage: 'Rilievo' | 'Domanda' | 'Istruttoria' | 'Tracciamento' | 'Direzione Lavori';
  status: 'completato' | 'in_corso' | 'programmato';
  date: string;
  deliverable: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'residenziale' | 'commerciale' | 'topografia' | 'catasto';
  projectType: 'nuova_costruzione' | 'ristrutturazione' | 'frazionamento';
  year: string;
  image: string;
  aspect: string;
  description: string;
  superficie: string;
  procedura: string;
  strumento: string;
  mappale: string;
  currentMilestone: string;
  milestones: MilestoneProgress[];
}

export interface MilestoneDefinition {
  id: string;
  number: string;
  title: string;
  slug: string;
  tempoStimato: string;
  deliverablePrincipale: string;
  riferimentoNormativo: string;
  descrizione: string;
  chiaviControllo: string[];
}

export interface ProjectTypeDefinition {
  id: 'tutti_tipi' | 'nuova_costruzione' | 'ristrutturazione' | 'frazionamento';
  label: string;
  descrizione: string;
  durataMedia: string;
  milestoneInEvidenza: string[];
}

export const TIMELINE_MILESTONES: MilestoneDefinition[] = [
  {
    id: 'rilievo',
    number: '01',
    title: 'Rilievo',
    slug: 'Rilievo',
    tempoStimato: '1–2 settimane',
    deliverablePrincipale: 'Nuvola di punti 3D (.e57) e piante vettoriali stato di fatto',
    riferimentoNormativo: 'Norme Misurazione Ufficiale Svizzera (MU)',
    descrizione: 'Campagna topografica sul terreno con laser scanner 3D e stazione totale. Riscontro esatto dei confini al Registro Fondiario e georeferenziazione capisaldi CH1903+/LV95.',
    chiaviControllo: [
      'Scansione laser scanner 3D ad alta densità (±1.2 mm)',
      'Verifica limiti di proprietà con estratto RF Lugano',
      'Planimetrie quotate, sezioni del terreno naturale e DTM',
      'Riconoscimento vincoli di allineamento e servitù'
    ]
  },
  {
    id: 'domanda',
    number: '02',
    title: 'Domanda',
    slug: 'Domanda',
    tempoStimato: '3–4 settimane',
    deliverablePrincipale: 'Dossier formale LE/RLE completo di calcolo indici IS/IO',
    riferimentoNormativo: 'Legge Edilizia Cantonale (art. 4 LE / RLE Ticino)',
    descrizione: 'Allestimento dei documenti tecnici, relazioni d’impatto, conformità al Piano Regolatore Comunale e deposito della domanda presso l’Ufficio Tecnico.',
    chiaviControllo: [
      'Calcolo analitico Indice di Sfruttamento (IS) e Occupazione (IO)',
      'Verifica distanze da confine (art. 32 PR)',
      'Formulari cantonali per preavvisi (RPP, UBC, Protezione Acque)',
      'Piano smaltimento acque meteoriche e canalizzazioni'
    ]
  },
  {
    id: 'istruttoria',
    number: '03',
    title: 'Istruttoria & Modine',
    slug: 'Istruttoria',
    tempoStimato: '4–6 settimane',
    deliverablePrincipale: 'Verbale ufficiale di posa modine e licenza edilizia',
    riferimentoNormativo: 'Art. 8 LE (Tracciamento e modinatura obbligatoria)',
    descrizione: 'Materializzazione delle sagome massime dell’edificio mediante modine metalliche certificate. Periodo di pubblicazione comunale di 30 giorni e risoluzione osservazioni.',
    chiaviControllo: [
      'Posa e collaudo modine con stazione totale',
      'Pubblicazione di 30 giorni all’Albo Comunale del Luganese',
      'Esame preavvisi dipartimentali cantonali',
      'Rilascio formale della licenza edilizia dal Municipio'
    ]
  },
  {
    id: 'tracciamento',
    number: '04',
    title: 'Tracciamento',
    slug: 'Tracciamento',
    tempoStimato: '1–2 settimane',
    deliverablePrincipale: 'Picchettamento esecutivo assi strutturali e mutazione RF',
    riferimentoNormativo: 'Art. 668 Codice Civile Svizzero (CCS) / MU',
    descrizione: 'Trasferimento sul terreno dei riferimenti progettuali esatti prima degli scavi: battitura degli assi portanti, quote di fondazione e formalizzazione di eventuali atti di mutazione particellare.',
    chiaviControllo: [
      'Battitura capisaldi di quota per fondazioni',
      'Picchettamento assi pilastri e muri di sostegno',
      'Allestimento piani di mutazione per Registro Fondiario',
      'Verifica interferenze con sottoservizi interrati'
    ]
  },
  {
    id: 'direzione_lavori',
    number: '05',
    title: 'Direzione Lavori',
    slug: 'Direzione Lavori',
    tempoStimato: 'Intera durata cantiere',
    deliverablePrincipale: 'Certificato di conformità, contabilità opere e permesso di abitabilità',
    riferimentoNormativo: 'Norma SIA 102 & RLE Ticino',
    descrizione: 'Supervisione geometrica e contabile dell’avanzamento delle opere. Controllo periodico delle quote in c.a., computi metrici secondo codice eCCC-B e collaudo finale per il permesso d’uso.',
    chiaviControllo: [
      'Verbali settimanali di controllo quote esecutive',
      'Contabilità cantiere e liquidazione stati d’avanzamento',
      'Rilievo as-built finale dello stato realizzato',
      'Certificato finale di conformità per permesso di abitabilità'
    ]
  }
];

export const PROJECT_TYPES: ProjectTypeDefinition[] = [
  {
    id: 'tutti_tipi',
    label: 'Tutti i progetti',
    descrizione: 'Panoramica completa degli interventi attivi e conclusi nel comprensorio del Luganese.',
    durataMedia: 'Variabile in base all’opera',
    milestoneInEvidenza: ['rilievo', 'domanda', 'istruttoria', 'tracciamento', 'direzione_lavori']
  },
  {
    id: 'ristrutturazione',
    label: 'Ristrutturazioni & Interni',
    descrizione: 'Iter snello per riqualificazioni interne, rustici e ampliamenti su edifici esistenti.',
    durataMedia: '2–5 mesi di iter autorizzativo',
    milestoneInEvidenza: ['rilievo', 'domanda', 'direzione_lavori']
  },
  {
    id: 'nuova_costruzione',
    label: 'Nuove Costruzioni & Ville',
    descrizione: 'Percorso completo con posa modine formale, istruttoria approfondita e picchettamento assi di scavo.',
    durataMedia: '6–14 mesi complessivi',
    milestoneInEvidenza: ['rilievo', 'domanda', 'istruttoria', 'tracciamento', 'direzione_lavori']
  },
  {
    id: 'frazionamento',
    label: 'Frazionamenti & Catasto RF',
    descrizione: 'Procedura di divisione particellare, rettifica confini e registrazione atti notarili a Lugano.',
    durataMedia: '1–2 mesi per atto di mutazione',
    milestoneInEvidenza: ['rilievo', 'tracciamento']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'villa-castagnola',
    title: 'Ristrutturazione & Ampliamento Villa Liberty',
    location: 'Castagnola-Cassarate, Lugano',
    category: 'residenziale',
    projectType: 'nuova_costruzione',
    year: '2025',
    image: '/src/assets/images/hero_architecture_lugano_1796033839161.jpg',
    aspect: '4:3',
    description: 'Rilievo laser scanner completo 3D, modellazione stato di fatto, allestimento domanda di costruzione per ampliamento volumetrico e posa modine sul fronte lago.',
    superficie: '480 m²',
    procedura: 'Domanda di costruzione ordinaria (art. 4 LE)',
    strumento: 'Leica RTC360 & Stazione totale TS16',
    mappale: 'RF 1482 Castagnola',
    currentMilestone: 'Direzione Lavori',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Gennaio 2025', deliverable: 'Nuvola di punti Leica RTC360 (4.2M punti)' },
      { stage: 'Domanda', status: 'completato', date: 'Marzo 2025', deliverable: 'Dossier LE e calcolo IS/IO approvato' },
      { stage: 'Istruttoria', status: 'completato', date: 'Maggio 2025', deliverable: 'Posa modine e licenza edilizia n. 2025/114' },
      { stage: 'Tracciamento', status: 'completato', date: 'Giugno 2025', deliverable: 'Picchettamento assi portanti e scavi' },
      { stage: 'Direzione Lavori', status: 'in_corso', date: 'In corso 2025/2026', deliverable: 'Verifica quote pilastri e collaudo' }
    ]
  },
  {
    id: 'residenza-collina-oro',
    title: 'Frazionamento Catastale & Picchettamento',
    location: 'Montagnola, Collina d’Oro',
    category: 'catasto',
    projectType: 'frazionamento',
    year: '2025',
    image: '/src/assets/images/renovated_ticino_residence_1796033840410.jpg',
    aspect: '16:9',
    description: 'Divisione particellare per compravendita immobiliare, definizione servitù di passo e allacciamento condotte, piano di mutazione registrato al Registro Fondiario di Lugano.',
    superficie: '2’340 m²',
    procedura: 'Atto di mutazione catastale (Ufficio Registro Fondiario Lugano)',
    strumento: 'GNSS Leica GS18 T & picchetti certificati',
    mappale: 'RF 891 Collina d’Oro',
    currentMilestone: 'Tracciamento',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Febbraio 2025', deliverable: 'Rilievo termini di confine con GNSS GS18' },
      { stage: 'Domanda', status: 'completato', date: 'Marzo 2025', deliverable: 'Piano di frazionamento e attestazione RF' },
      { stage: 'Istruttoria', status: 'completato', date: 'Aprile 2025', deliverable: 'Verbale conciliazione parti confinanti' },
      { stage: 'Tracciamento', status: 'completato', date: 'Maggio 2025', deliverable: 'Posa termini in granito e picchetti' },
      { stage: 'Direzione Lavori', status: 'completato', date: 'Maggio 2025', deliverable: 'Registrazione ufficiale RF Lugano' }
    ]
  },
  {
    id: 'attico-lugano-centro',
    title: 'Riqualificazione Interna Attico con Terrazza',
    location: 'Riva Caccia, Lugano Centro',
    category: 'residenziale',
    projectType: 'ristrutturazione',
    year: '2024',
    image: '/src/assets/images/interior_renovation_oak_1796033842265.jpg',
    aspect: '16:9',
    description: 'Rilievo architettonico millimetrico per ridistribuzione spazi, verifica carichi su soletta con ingegnere civile e procedura di notifica cantonale.',
    superficie: '220 m²',
    procedura: 'Procedura di notifica (art. 6 RLE)',
    strumento: 'Disto S910 3D & Livellamento ottico',
    mappale: 'RF 324 Lugano',
    currentMilestone: 'Direzione Lavori',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Settembre 2024', deliverable: 'Rilievo geometrico millimetrico Disto 3D' },
      { stage: 'Domanda', status: 'completato', date: 'Ottobre 2024', deliverable: 'Notifica formale art. 6 RLE depositata' },
      { stage: 'Istruttoria', status: 'completato', date: 'Novembre 2024', deliverable: 'Nulla osta Municipio di Lugano' },
      { stage: 'Tracciamento', status: 'completato', date: 'Novembre 2024', deliverable: 'Allineamenti pareti in cartongesso' },
      { stage: 'Direzione Lavori', status: 'completato', date: 'Dicembre 2024', deliverable: 'Collaudo finale e certificato d’uso' }
    ]
  },
  {
    id: 'facciata-castagnola',
    title: 'Rilievo Conservativo & Nuova Facciata Lago',
    location: 'Sentiero di Gandria, Castagnola',
    category: 'residenziale',
    projectType: 'nuova_costruzione',
    year: '2024',
    image: '/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg',
    aspect: '4:3',
    description: 'Scansione facciata prospiciente il lago con drone fotogrammetrico e laser scanner terrestre, calcolo pendenze rocciose e verifica vincolo paesaggistico.',
    superficie: '610 m²',
    procedura: 'Domanda di costruzione con vincolo cantonale RPP',
    strumento: 'DJI Matrice 300 RTK & Leica RTC360',
    mappale: 'RF 2012 Castagnola',
    currentMilestone: 'Direzione Lavori',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Maggio 2024', deliverable: 'Volo drone RTK e ortofoto prospetti' },
      { stage: 'Domanda', status: 'completato', date: 'Luglio 2024', deliverable: 'Dossier perizia paesaggistica RPP' },
      { stage: 'Istruttoria', status: 'completato', date: 'Settembre 2024', deliverable: 'Posa modine e approvazione Cantone' },
      { stage: 'Tracciamento', status: 'completato', date: 'Ottobre 2024', deliverable: 'Tracciamento fondazioni su roccia' },
      { stage: 'Direzione Lavori', status: 'completato', date: 'Novembre 2024', deliverable: 'Collaudo finale opere esterne' }
    ]
  },
  {
    id: 'cantiere-san-salvatore',
    title: 'Monitoraggio Deformometrico & Punti Fissi',
    location: 'Paradiso, Lugano',
    category: 'topografia',
    projectType: 'nuova_costruzione',
    year: '2024',
    image: '/src/assets/images/surveyor_instrument_site_1796033839681.jpg',
    aspect: '3:4',
    description: 'Rilievo topografico delle scarpate e monitoraggio millimetrico delle berlinesi di micropali durante gli scavi per un nuovo autosilo interrato.',
    superficie: '1’850 m²',
    procedura: 'Monitoraggio strutturale continuo SIA 267',
    strumento: 'Stazione totale robotizzata Leica TS60',
    mappale: 'RF 550 Paradiso',
    currentMilestone: 'Direzione Lavori',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Marzo 2024', deliverable: 'Rete vertici topografici di precisione' },
      { stage: 'Domanda', status: 'completato', date: 'Maggio 2024', deliverable: 'Piano di monitoraggio approvato' },
      { stage: 'Istruttoria', status: 'completato', date: 'Giugno 2024', deliverable: 'Preavviso Ufficio dei pericoli naturali' },
      { stage: 'Tracciamento', status: 'completato', date: 'Luglio 2024', deliverable: 'Installazione prismi ottici sui micropali' },
      { stage: 'Direzione Lavori', status: 'in_corso', date: 'Attivo 2024/2025', deliverable: 'Report mensili spostamenti millimetrici' }
    ]
  },
  {
    id: 'spazio-commerciale-nassa',
    title: 'Riconversione Negozio & Galleria Storica',
    location: 'Via Nassa, Lugano',
    category: 'commerciale',
    projectType: 'ristrutturazione',
    year: '2023',
    image: '/src/assets/images/interior_renovation_oak_1796033842265.jpg',
    aspect: '16:9',
    description: 'Rilievo dei vincoli architettonici, sezioni trasversali volte in pietra e gestione autorizzazioni presso l’Ufficio dei beni culturali di Bellinzona.',
    superficie: '175 m²',
    procedura: 'Domanda edilizia con preavviso UBC Ticino',
    strumento: 'Laser scanner 3D ad alta densità',
    mappale: 'RF 112 Lugano',
    currentMilestone: 'Direzione Lavori',
    milestones: [
      { stage: 'Rilievo', status: 'completato', date: 'Gennaio 2023', deliverable: 'Scansione volumetrica volte storiche' },
      { stage: 'Domanda', status: 'completato', date: 'Marzo 2023', deliverable: 'Relazione conservativa per UBC Bellinzona' },
      { stage: 'Istruttoria', status: 'completato', date: 'Maggio 2023', deliverable: 'Licenza edilizia cambio di destinazione' },
      { stage: 'Tracciamento', status: 'completato', date: 'Giugno 2023', deliverable: 'Allineamento vetrine e soppalco' },
      { stage: 'Direzione Lavori', status: 'completato', date: 'Agosto 2023', deliverable: 'Certificato di abitabilità commerciale' }
    ]
  }
];

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  benefici: string;
  normativa: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Rilievi Topografici & Scansioni Laser 3D',
    subtitle: 'Nuvole di punti millimetriche e modelli CAD/BIM per edifici e terreni complessi',
    description: 'Acquisiamo la realtà geometrica di fabbricati esistenti, rustici, terreni scoscesi e lotti edificabili. La precisione evita contestazioni e sorprese durante la fase di progettazione e scavo.',
    deliverables: [
      'Nuvola di punti registrata (.e57, .rcp)',
      'Planimetrie, sezioni e prospetti vettoriali (.dwg / .dxf)',
      'Modello digitale del terreno (DTM) con curve di livello a 50 cm',
      'Ortofoto georeferenziate ad alta risoluzione'
    ],
    benefici: 'Eliminazione degli errori di cantiere e base certa per architetti e ingegneri.',
    normativa: 'Conforme alle norme topografiche della Misurazione Ufficiale Svizzera (MU).'
  },
  {
    number: '02',
    title: 'Domande di Costruzione & Pratiche Edilizie',
    subtitle: 'Iter autorizzativo completo secondo la Legge Edilizia Cantonale (LE / RLE)',
    description: 'Gestiamo l’intera procedura edilizia per nuove costruzioni, ristrutturazioni, cambi di destinazione e ampliamenti. Dalla verifica degli indici di Piano Regolatore al deposito degli atti all’Ufficio Tecnico.',
    deliverables: [
      'Allestimento dossier formale LE/RLE completo di formulari cantonali',
      'Calcolo certificato dell’Indice di Sfruttamento (IS) e Occupazione (IO)',
      'Posa e verifica delle modine di cantiere con verbale ufficiale',
      'Gestione osservazioni e coordinamento con i preavvisi cantonali'
    ],
    benefici: 'Iter fluido e approvazioni tempestive senza rimandi istruttori.',
    normativa: 'Legge Edilizia Cantonale (LE) e Regolamento di Applicazione (RLE Ticino).'
  },
  {
    number: '03',
    title: 'Perizie Estimative & Valutazioni Immobiliari',
    subtitle: 'Stime certificate del valore venale e di reddito per banche e privati',
    description: 'Perizie asseverate redatte secondo gli standard svizzeri (SVI / SECS). Fondamentali per richieste ipotecarie, compravendite, divisioni successorie o aggiornamenti fiscali.',
    deliverables: [
      'Relazione di stima con metodo del valore reale e del valore reddituale',
      'Analisi comparativa del mercato immobiliare del Luganese',
      'Verifica conformità edilizia e indici residui non sfruttati',
      'Documento asseverato riconosciuto da tutti gli istituti bancari svizzeri'
    ],
    benefici: 'Valutazione oggettiva che protegge il valore del vostro patrimonio.',
    normativa: 'Standard SVI (Associazione Svizzera degli Esperti Immobiliari).'
  },
  {
    number: '04',
    title: 'Frazionamenti & Catasto Terreni',
    subtitle: 'Mutazioni di registro fondiario, picchettamenti di confine e servitù',
    description: 'Risolviamo incertezze sui confini di proprietà, prepariamo i piani per divisioni ereditarie e vendite parziali di fondi, e formalizziamo le servitù di condotta o di passaggio.',
    deliverables: [
      'Picchettamento materiale dei termini di confine con testimoni',
      'Piano di mutazione ufficiale per il Registro Fondiario di Lugano',
      'Planimetrie con tracciamento esatto delle servitù prediali',
      'Verbale di conciliazione confini tra confinanti'
    ],
    benefici: 'Chiarezza giuridica definitiva e tutela dei diritti reali di proprietà.',
    normativa: 'Misurazione Ufficiale (MU) e Codice Civile Svizzero (CCS art. 668 e segg.).'
  },
  {
    number: '05',
    title: 'Direzione Lavori & Controllo Cantiere',
    subtitle: 'Verifica della rispondenza progettuale, computi metrici e contabilità opere',
    description: 'Affianchiamo il committente durante le fasi esecutive. Monitoriamo il rispetto dei costi, dei tempi e della qualità esecutiva degli artigiani locali, coordinando il collaudo finale.',
    deliverables: [
      'Capitolati e liquidazione secondo codice dei costi di costruzione (eCCC-B)',
      'Verbali di cantiere settimanali con documentazione fotografica',
      'Controllo quote esecutive e allineamento strutture in c.a.',
      'Richiesta del permesso di abitabilità / uso all’Ufficio Tecnico'
    ],
    benefici: 'Costi sotto controllo e tranquillità totale per il committente.',
    normativa: 'Norma SIA 102 (Prestazioni degli architetti e ingegneri civili).'
  }
];

export interface MunicipalityRule {
  id: string;
  name: string;
  district: string;
  zoneInfo: string;
  typicalIS: string;
  typicalIO: string;
  altezzaGronda: string;
  distanzaConfine: string;
  note: string;
}

export const MUNICIPALITIES: MunicipalityRule[] = [
  {
    id: 'lugano-centro',
    name: 'Lugano (Centro / Quartieri Urbani)',
    district: 'Luganese',
    zoneInfo: 'Zona intensiva residenziale-commerciale R7 / R8',
    typicalIS: '1.20 – 1.60',
    typicalIO: '40% – 50%',
    altezzaGronda: 'Max 19.50 m',
    distanzaConfine: 'Metà altezza fabbricato (min. 4.00 m)',
    note: 'Soggetto a vincoli ISOS per il centro storico e preavviso beni culturali.'
  },
  {
    id: 'castagnola',
    name: 'Lugano (Castagnola - Gandria - Ruvigliana)',
    district: 'Luganese',
    zoneInfo: 'Zona collinare residenziale estensiva R2 / R3',
    typicalIS: '0.40 – 0.60',
    typicalIO: '25% – 30%',
    altezzaGronda: 'Max 7.50 m / 10.50 m',
    distanzaConfine: 'Min. 4.00 m (muri di sostegno h > 1.50m soggetti a licenza)',
    note: 'Vincoli paesaggistici lacustri rigorosi e pendenze da verificare con DTM.'
  },
  {
    id: 'collina-oro',
    name: 'Collina d’Oro (Montagnola, Gentilino, Agra)',
    district: 'Luganese',
    zoneInfo: 'Zona residenziale paesaggistica R2',
    typicalIS: '0.35 – 0.50',
    typicalIO: '20% – 25%',
    altezzaGronda: 'Max 7.00 m',
    distanzaConfine: 'Min. 5.00 m dal confine di proprietà',
    note: 'Tutela dell’alberatura monumentale e norme sul verde privato.'
  },
  {
    id: 'paradiso',
    name: 'Paradiso',
    district: 'Luganese',
    zoneInfo: 'Zona mista urbana intensiva',
    typicalIS: '1.00 – 1.80',
    typicalIO: '35% – 45%',
    altezzaGronda: 'Max 16.00 m – 24.00 m',
    distanzaConfine: 'Min. 4.00 m',
    note: 'Zona a forte densità con elevata attenzione a parcheggi ed emissioni foniche.'
  },
  {
    id: 'massagno',
    name: 'Massagno & Savosa',
    district: 'Luganese',
    zoneInfo: 'Zona residenziale medio-intensiva R3 / R4',
    typicalIS: '0.60 – 0.90',
    typicalIO: '30% – 35%',
    altezzaGronda: 'Max 10.50 m – 13.50 m',
    distanzaConfine: 'Min. 4.00 m',
    note: 'Verifica allacciamenti canalizzazioni e smaltimento acque meteoriche.'
  },
  {
    id: 'capriasca',
    name: 'Capriasca & Val Colla',
    district: 'Luganese',
    zoneInfo: 'Zone nuclei tradizionali NV e zone R2',
    typicalIS: '0.40 – 0.50 (libero nei nuclei)',
    typicalIO: '30%',
    altezzaGronda: 'Max 7.50 m',
    distanzaConfine: 'Min. 4.00 m (nuclei: mantenimento allineamenti storici)',
    note: 'Riqualificazione rustici: prescrizioni speciali per tetti in piode e pietra a vista.'
  }
];
