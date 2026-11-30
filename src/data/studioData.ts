/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'residenziale' | 'commerciale' | 'topografia' | 'catasto';
  year: string;
  image: string;
  aspect: string;
  description: string;
  superficie: string;
  procedura: string;
  strumento: string;
  mappale: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'villa-castagnola',
    title: 'Ristrutturazione & Ampliamento Villa Liberty',
    location: 'Castagnola-Cassarate, Lugano',
    category: 'residenziale',
    year: '2025',
    image: '/src/assets/images/hero_architecture_lugano_1796033839161.jpg',
    aspect: '4:3',
    description: 'Rilievo laser scanner completo 3D, modellazione stato di fatto, allestimento domanda di costruzione per ampliamento volumetrico e posa modine sul fronte lago.',
    superficie: '480 m²',
    procedura: 'Domanda di costruzione ordinaria (art. 4 LE)',
    strumento: 'Leica RTC360 & Stazione totale TS16',
    mappale: 'RF 1482 Castagnola'
  },
  {
    id: 'residenza-collina-oro',
    title: 'Frazionamento Catastale & Picchettamento',
    location: 'Montagnola, Collina d’Oro',
    category: 'catasto',
    year: '2025',
    image: '/src/assets/images/renovated_ticino_residence_1796033840410.jpg',
    aspect: '16:9',
    description: 'Divisione particellare per compravendita immobiliare, definizione servitù di passo e allacciamento condotte, piano di mutazione registrato al Registro Fondiario di Lugano.',
    superficie: '2’340 m²',
    procedura: 'Atto di mutazione catastale (Ufficio Registro Fondiario Lugano)',
    strumento: 'GNSS Leica GS18 T & picchetti certificati',
    mappale: 'RF 891 Collina d’Oro'
  },
  {
    id: 'attico-lugano-centro',
    title: 'Riqualificazione Interna Attico con Terrazza',
    location: 'Riva Caccia, Lugano Centro',
    category: 'residenziale',
    year: '2024',
    image: '/src/assets/images/interior_renovation_oak_1796033842265.jpg',
    aspect: '16:9',
    description: 'Rilievo architettonico millimetrico per ridistribuzione spazi, verifica carichi su soletta con ingegnere civile e procedura di notifica cantonale.',
    superficie: '220 m²',
    procedura: 'Procedura di notifica (art. 6 RLE)',
    strumento: 'Disto S910 3D & Livellamento ottico',
    mappale: 'RF 324 Lugano'
  },
  {
    id: 'facciata-castagnola',
    title: 'Rilievo Conservativo & Nuova Facciata Lago',
    location: 'Sentiero di Gandria, Castagnola',
    category: 'residenziale',
    year: '2024',
    image: '/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg',
    aspect: '4:3',
    description: 'Scansione facciata prospiciente il lago con drone fotogrammetrico e laser scanner terrestre, calcolo pendenze rocciose e verifica vincolo paesaggistico.',
    superficie: '610 m²',
    procedura: 'Domanda di costruzione con vincolo cantonale RPP',
    strumento: 'DJI Matrice 300 RTK & Leica RTC360',
    mappale: 'RF 2012 Castagnola'
  },
  {
    id: 'cantiere-san-salvatore',
    title: 'Monitoraggio Deformometrico & Punti Fissi',
    location: 'Paradiso, Lugano',
    category: 'topografia',
    year: '2024',
    image: '/src/assets/images/surveyor_instrument_site_1796033839681.jpg',
    aspect: '3:4',
    description: 'Rilievo topografico delle scarpate e monitoraggio millimetrico delle berlinesi di micropali durante gli scavi per un nuovo autosilo interrato.',
    superficie: '1’850 m²',
    procedura: 'Monitoraggio strutturale continuo SIA 267',
    strumento: 'Stazione totale robotizzata Leica TS60',
    mappale: 'RF 550 Paradiso'
  },
  {
    id: 'spazio-commerciale-nassa',
    title: 'Riconversione Negozio & Galleria Storica',
    location: 'Via Nassa, Lugano',
    category: 'commerciale',
    year: '2023',
    image: '/src/assets/images/interior_renovation_oak_1796033842265.jpg',
    aspect: '16:9',
    description: 'Rilievo dei vincoli architettonici, sezioni trasversali volte in pietra e gestione autorizzazioni presso l’Ufficio dei beni culturali di Bellinzona.',
    superficie: '175 m²',
    procedura: 'Domanda edilizia con preavviso UBC Ticino',
    strumento: 'Laser scanner 3D ad alta densità',
    mappale: 'RF 112 Lugano'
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
