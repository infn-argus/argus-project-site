const translations = {
  it: {
    snapWatch: "Guarda nel corso · capitolo",
    snapDemo: "DATI DIMOSTRATIVI",
    heroDemoCaption: "Un edificio dell’acceleratore in 3D. I cerchi rossi sono le segnalazioni aperte.",
    altFacility: "Vista 3D animata del piano terra di un acceleratore dimostrativo, con le segnalazioni aperte sugli apparati",
    beamTitle: "Dal modello del fascio all’apparato installato.",
    beamDesc: "Scegli un quadrupolo sulla linea. ARGUS mostra i dati di fisica, il magnete montato in quel punto, che cosa lo alimenta e i documenti che lo riguardano.",
    altBeam: "Modello del fascio con il quadrupolo QUA03 selezionato: dati di fisica, magnete installato, alimentatore e documenti",
    rackTitle: "Un armadio, da una fotografia.",
    rackDesc: "L’AI legge le unità nella foto e prepara le schede. Tu le controlli una per una, e le correggi, prima di salvare. Nell’immagine l’armadio salvato, con i posti occupati e quelli liberi.",
    altRack: "Disegno dell’armadio R-07 salvato: quattro apparati sul fronte, 6 unità occupate su 12",
    fieldTitle: "E accanto alla macchina, sul telefono.",
    fieldDesc: "Con ARGUS Field inquadri l’etichetta di un apparato e trovi la scheda, la posizione in 3D e il contenuto dell’armadio. Quello che fai senza rete non si perde: parte quando torna il collegamento.",
    altFieldRecord: "Scheda della pompa ionica IP-3 sul telefono, con una segnalazione aperta",
    altField3d: "La stessa pompa evidenziata nella vista 3D sul telefono",
    altFieldRack: "Un armadio sul telefono, unità per unità",
    basicsTitle: "Alla base, il lavoro di ogni giorno.",
    impactCaption: "Nel laboratorio dimostrativo gli apparati colpiti sono 50: 26 si fermano, 24 funzionano solo in parte.",
    altImpact: "Grafo delle conseguenze del guasto di un gruppo frigorifero, con il conto degli apparati colpiti",
    askCaption: "Tre alimentatori non rispondono. ARGUS trova la porta seriale che hanno in comune e prepara la segnalazione: si apre solo se una persona la conferma.",
    altAsk: "Chiedi ad ARGUS propone una segnalazione, in attesa della conferma di una persona",
    skip: 'Vai al contenuto',
    navVision: 'Visione', navPlatform: 'Piattaforma', navAi: 'AI responsabile', navScenarios: 'Scenari', navControl: 'Sala controllo', navNatural: 'Interfacce future', navCourse: 'Corso', navAccess: 'Accedi', navContact: 'Scopri ARGUS', orgHome: 'Home ARGUS',
    heroEyebrow: 'PROGETTO ARGUS · INFN CSN5', heroTitle1: 'La conoscenza', heroTitle2: 'dietro ogni macchina.', heroLead: 'Dalle infrastrutture scientifiche ai servizi complessi: ARGUS collega ciò che esiste, ciò che accade e ciò che sappiamo. Per trasformare informazioni disperse in decisioni migliori.', heroPrimary: 'Esplora Knowledge Hub', heroSecondary: 'Il progetto ARGUS', heroFootnote: 'AI · KNOWLEDGE GRAPH · OPERAZIONI', 
    
    proofIntro: 'UNA BASE DI CONOSCENZA OPERATIVA PER', proofProjects: 'PROGETTI',
    sectionVision: 'LA VISIONE', visionTitle: 'La complessità non dovrebbe significare frammentazione.', visionLead: "In un'infrastruttura complessa, una risposta è raramente in un solo posto.", visionSub: 'È nei componenti, nei documenti, negli interventi e nelle persone che li conoscono.', visionBody1: 'ARGUS nasce per dare continuità a questa conoscenza: rende navigabili le relazioni tra sistemi, eventi e documentazione, così che un problema possa essere compreso nel suo contesto.', visionBody2: 'Il progetto unisce una base di conoscenza strutturata, ricerca semantica e strumenti di AI per supportare analisi, operazioni e trasferimento del sapere.', visionLink: 'Scopri la piattaforma', pill1: 'Contesto verificabile', pill2: 'Conoscenza connessa', pill3: 'Decisioni informate', objectivesLabel: 'PROGETTO NAZIONALE INFN CSN5', objectivesTitle: 'Gli obiettivi di ARGUS', objectivesBody: 'ARGUS sviluppa e valida un’AI sicura e affidabile per le infrastrutture scientifiche. Il progetto mira a collegare apparati, documenti, incidenti e competenze; supportare gli operatori con diagnosi basate su fonti verificabili e strumenti di ottimizzazione delle macchine; e aiutare gli scienziati a preparare e svolgere esperimenti con fasci di test. Queste capacità saranno validate in diverse infrastrutture INFN, mantenendo le persone responsabili delle decisioni e delle azioni.',
    sectionPlatform: 'LA PIATTAFORMA', platformLead: 'Il livello operativo di ARGUS: un unico spazio per organizzare asset, documentazione, ticket e conoscenza di progetto.', assetTitle: 'Asset, in relazione.', assetDesc: "Dall'inventario alla topologia funzionale: componenti, posizioni, installazioni e dipendenze diventano una rete navigabile.", docsTitle: 'Documenti affidabili.', docsDesc: 'Procedure, specifiche e report con revisioni, approvazione e collegamenti agli oggetti a cui si applicano.', ticketsTitle: 'Ticket con contesto.', ticketsDesc: 'Incidenti, richieste e attività restano collegati agli asset coinvolti e alla conoscenza che aiuta a risolverli.', workspacesTitle: 'Workspace su misura.', workspacesDesc: 'Domini e team diversi convivono nella stessa piattaforma, con tipi, flussi e permessi adatti al proprio lavoro.',
    sectionConnections: 'IL VALORE DELLE RELAZIONI', connectionTitle: 'Non solo dati.<br /><em>Connessioni utili.</em>', connectionLead: "Un gruppo frigorifero si guasta: che cosa si ferma? ARGUS segue i collegamenti e mostra, passo dopo passo, tutto ciò che ne dipende.", 
    sectionAi: 'AI RESPONSABILE', aiTitle: "Un'AI che aiuta a capire. E sa quando fermarsi.", aiLead: 'Ask ARGUS ricerca nella conoscenza del workspace, combina parole e significato, e restituisce risposte con riferimenti ai record consultabili.', aiRuleTitle: "L'AI propone. Le persone decidono.", aiRuleBody: 'Suggerimenti, classificazioni e modifiche sono verificabili e passano attraverso permessi e revisione umana.', aiLink: 'Parliamo di ARGUS', 
    controlEyebrow: 'ARGUS IN SALA CONTROLLO', controlTitle: "Un'anomalia. Tutto il contesto. Una decisione informata.", controlLead: "Segui un caso illustrativo ispirato ai casi d'uso ARGUS: dai segnali EPICS alla conoscenza tecnica, fino alla scelta dell'operatore.", controlConcept: 'SCENARIO ILLUSTRATIVO', controlStep1: 'Segnalazione', controlStep2: 'Dati EPICS', controlStep3: 'Log IOC', controlStep4: 'Topologia', controlStep5: 'Verifica', controlStep6: 'Decisione', controlPause: 'Pausa', controlPlay: 'Riprendi', controlNext: 'Passo successivo', controlEvidence: 'EVIDENZE COLLEGATE', controlIllustrative: 'DATI DI ESEMPIO', controlOperator: 'OPERATORE', controlQuestion: '«Il magnete QUATB102 non va al setpoint.»', controlGraph: 'KNOWLEDGE GRAPH', controlApproved: 'TEST AUTORIZZATO', controlPing: 'Ping dimostrativo: 3 inviati, 0 ricevuti.', controlLocation: 'CONTESTO OPERATIVO', controlSpare: 'Rack 11 · ricambio NPort disponibile', controlDisclaimer: 'Animazione concettuale basata su uno scenario illustrativo. Valori, risultati e posizioni sono di esempio; nessun test viene eseguito dal sito. Le verifiche attive e gli interventi richiedono autorizzazione e giudizio umano.', controlEpik8s: 'Scopri EPIK8s',
    controlDemoLabel: 'DEMO OPERATIVA', controlDemoTitle: 'ARGUS in sala controllo: SPARC_LAB e DAΦNE BTF', controlDemoIntro: "Una dimostrazione di ARGUS Knowledge Hub nell'uso di sala controllo, con esempi da SPARC_LAB e dalla Beam Test Facility di DAΦNE.", controlDemoWatch: 'Guarda la demo su YouTube',
    naturalLabel: 'UNO SGUARDO AL FUTURO', naturalTitle: 'Nuove interfacce naturali stanno arrivando nelle nostre infrastrutture.', naturalIntro: 'Il prossimo passo è un dialogo più naturale con sistemi complessi: porre domande, esplorare il contesto e mantenere le persone al centro delle decisioni. Questo breve video presenta la direzione che stiamo immaginando per ARGUS.', naturalWatch: 'Guarda il video · 32 secondi', naturalVideoLabel: 'CONCEPT VIDEO / ARGUS', naturalVideoTitle: 'Future Natural User Interfaces',
    sectionScenarios: 'DOVE CREA VALORE', scenariosTitle: 'Nato per la ricerca.<br />Pronto per sistemi complessi.', scenariosLead: 'ARGUS Knowledge Hub può descrivere domini diversi con workspace e schemi dedicati. Due ambienti dimostrativi mostrano come cambia il contesto, non il principio.', scenarioDemo: 'DEMO', itTitle: 'Servizi IT', itBody: 'Infrastruttura, applicazioni, dispositivi, richieste e interventi: il servizio si vede insieme ai componenti che lo sostengono.', itTag1: 'Inventario', itTag2: 'Servizi', accTitle: 'Infrastruttura acceleratore', accBody: 'Un linac sintetico collega impianti, edifici, sicurezza, IT, documenti e problemi in un quadro operativo coerente.', accTag1: 'Acceleratore', accTag2: 'Edifici', accTag3: 'Sicurezza', scenarioNote: 'Le demo utilizzano dati sintetici per illustrare i flussi della piattaforma.', demoVideosLabel: 'VIDEO DIMOSTRATIVI', demoVideosTitle: 'Guarda ARGUS Knowledge Hub in azione.', demoVideosIntro: 'Quattro dimostrazioni: servizi IT, un datacenter da zero, infrastrutture di acceleratori e service desk. Ogni video è disponibile anche in inglese.', demoServices: 'ARGUS per i servizi IT', demoDatacenter: 'Un datacenter IT da zero', demoAccelerator: 'ARGUS per gli acceleratori', demoDesk: 'Il service desk ripensato', demoOther: 'Versione inglese', demoAll: 'Tutti i video ARGUS su YouTube', demoDatacenterType: 'DATACENTER IT', demoItType: 'SERVIZI IT', demoAccType: 'ACCELERATORI', demoDeskType: 'SERVICE DESK', demoWatch: 'Guarda su YouTube',
    sectionCourse: 'IMPARA ARGUS', courseTitle: 'Il corso completo, in 20 capitoli.', courseLead: 'Dal primo apparato al telefono: ogni capitolo dura pochi minuti e mostra un lavoro vero, passo dopo passo. Tutti i dati sono inventati.', coursePlayerLabel: 'CORSO IN ITALIANO', coursePlayerTitle: 'Inizia dal capitolo 1.', coursePlayerBody: 'Il player prosegue da un capitolo al successivo. Puoi anche aprire la playlist su YouTube o guardare tutto in un solo video.', coursePlaylist: 'Apri la playlist', courseFull: 'Il corso in un solo video · 1 h 22 min', courseOther: 'Corso in inglese', courseChapters: 'Scegli un capitolo',
    sectionWorkflow: 'DAL DATO ALLA DECISIONE', workflowTitle: 'Una conoscenza che resta in movimento.', workflowLead: 'Dal campo alla revisione, fino alla ricerca e all’analisi: ogni passaggio aggiunge contesto e mantiene una traccia.', step1Title: 'Raccogli', step1Body: 'Importa dati, registra asset e cattura osservazioni dal lavoro quotidiano.', step2Title: 'Collega', step2Body: 'Rendi esplicite relazioni fra oggetti, documenti, ticket e persone.', step3Title: 'Verifica', step3Body: 'Revisioni, provenienza e permessi mantengono il dato affidabile.', step4Title: 'Comprendi', step4Body: 'Ricerca, Knowledge Graph e AI portano il contesto dove serve.',
    sectionAccess: 'PROVA ARGUS', accessTitle: 'Dal browser.<br />Sul campo.', accessLead: 'Due modi per entrare nell’ecosistema ARGUS. Scansiona il codice con il telefono o apri il collegamento.', webBadge: 'WEB APP', webAccessBody: 'Asset, ticket, documenti, Knowledge Graph e Ask ARGUS nel browser.', openWeb: 'Apri la web app', webAccessFoot: 'L’accesso richiede un account abilitato.', androidTitle: 'L’app per il lavoro sul campo.', androidAccessBody: 'Consulta asset e attività sul posto. La distribuzione Android è riservata ai tester autorizzati.', openAndroid: 'Apri ARGUS Field su Google Play', androidAccessFoot: 'Per essere incluso nel test, scrivi a', accessNote: 'Prima di installare l’app da Google Play, chiedi di essere incluso fra i tester autorizzati.',
    sectionContact: 'IL PROSSIMO PASSO', contactTitle: 'Mettiamo in connessione la conoscenza.', contactLead: 'Scopri il progetto ARGUS e come Knowledge Hub può rendere più leggibili sistemi, interventi e documentazione.', responsibleLabel: 'Responsabile', contactButton: 'Contatta il progetto', sourceButton: 'Esplora il repository', footerTag: 'Knowledge in motion.', footerInstitution: 'Progetto ARGUS · INFN Commissione Scientifica Nazionale 5', backTop: 'TORNA SU ↑',
    
  },
  en: {
    snapWatch: "Watch in the course · chapter",
    snapDemo: "EXAMPLE DATA",
    heroDemoCaption: "An accelerator building in 3D. The red circles are open tickets.",
    altFacility: "Animated 3D view of the ground floor of an example accelerator, with open tickets shown on the equipment",
    beamTitle: "From the beam model to the installed device.",
    beamDesc: "Pick a quadrupole on the line. ARGUS shows its physics data, the magnet installed at that point, what powers it and the documents about it.",
    altBeam: "Beam model with quadrupole QUA03 selected: physics data, installed magnet, power supply and documents",
    rackTitle: "A rack, from a photograph.",
    rackDesc: "The AI reads the units in the photo and prepares their records. You check them one by one, and correct them, before saving. The picture shows the saved rack, with the taken and the free places.",
    altRack: "Drawing of the saved rack R-07: four units on the front, 6 of 12 U used",
    fieldTitle: "And next to the machine, on the phone.",
    fieldDesc: "With ARGUS Field you scan the label on a device and find its record, its position in 3D and what is inside the rack. What you do without a network is not lost: it is sent when the connection returns.",
    altFieldRecord: "Record of ion pump IP-3 on the phone, with one open ticket",
    altField3d: "The same pump highlighted in the 3D view on the phone",
    altFieldRack: "A rack on the phone, unit by unit",
    basicsTitle: "Underneath, the everyday work.",
    impactCaption: "In the example laboratory 50 assets are affected: 26 stop working, 24 work only in part.",
    altImpact: "Graph of what a chiller failure affects, with a count of the affected assets",
    askCaption: "Three power supplies stop answering. ARGUS finds the serial port they share and prepares the ticket: it is opened only if a person confirms it.",
    altAsk: "Ask ARGUS proposes a ticket, waiting for a person to confirm it",
    skip: 'Skip to content',
    navVision: 'Vision', navPlatform: 'Platform', navAi: 'Responsible AI', navScenarios: 'Use cases', navControl: 'Control room', navNatural: 'Future interfaces', navCourse: 'Course', navAccess: 'Get access', navContact: 'Discover ARGUS', orgHome: 'ARGUS home',
    heroEyebrow: 'ARGUS PROJECT · INFN CSN5', heroTitle1: 'The knowledge', heroTitle2: 'behind every machine.', heroLead: 'From scientific infrastructure to complex services, ARGUS connects what exists, what happens and what we know. Turning scattered information into better decisions.', heroPrimary: 'Explore Knowledge Hub', heroSecondary: 'The ARGUS project', heroFootnote: 'AI · KNOWLEDGE GRAPH · OPERATIONS', 
    
    proofIntro: 'AN OPERATIONAL KNOWLEDGE BASE FOR', proofProjects: 'PROJECTS',
    sectionVision: 'THE VISION', visionTitle: 'Complexity should not mean fragmentation.', visionLead: 'In a complex facility, an answer rarely lives in one place.', visionSub: 'It lives in components, documents, interventions and the people who understand them.', visionBody1: 'ARGUS gives this knowledge continuity. It makes relationships among systems, events and documentation navigable, so a problem can be understood in context.', visionBody2: 'The project brings together a structured knowledge base, semantic search and AI tools to support analysis, operations and knowledge transfer.', visionLink: 'Discover the platform', pill1: 'Verifiable context', pill2: 'Connected knowledge', pill3: 'Informed decisions', objectivesLabel: 'NATIONAL INFN CSN5 PROJECT', objectivesTitle: 'ARGUS project objectives', objectivesBody: 'ARGUS aims to develop and validate secure, trustworthy AI for scientific facility operations. It will connect equipment, documents, incidents and expertise; support operators with source-grounded diagnostics and machine optimization tools; and help scientists prepare and conduct test-beam experiments. The project will validate these capabilities across INFN facilities, with people retaining control of decisions and actions.',
    sectionPlatform: 'THE PLATFORM', platformLead: 'The operational layer of ARGUS: one place to organize assets, documentation, tickets and project knowledge.', assetTitle: 'Assets, connected.', assetDesc: 'From inventory to functional topology: components, positions, installations and dependencies become a navigable network.', docsTitle: 'Trusted documents.', docsDesc: 'Procedures, specifications and reports with revisions, approval and links to the objects they describe.', ticketsTitle: 'Tickets with context.', ticketsDesc: 'Incidents, requests and activities remain linked to affected assets and the knowledge that helps resolve them.', workspacesTitle: 'Tailored workspaces.', workspacesDesc: 'Different domains and teams share one platform, with types, workflows and permissions suited to their work.',
    sectionConnections: 'THE VALUE OF RELATIONSHIPS', connectionTitle: 'More than data.<br /><em>Useful connections.</em>', connectionLead: "A chiller fails: what stops? ARGUS follows the connections and shows, step by step, everything that depends on it.", 
    sectionAi: 'RESPONSIBLE AI', aiTitle: 'AI that helps you understand. And knows when to stop.', aiLead: 'Ask ARGUS searches workspace knowledge, combines keywords with meaning, and returns answers linked to records the user can access.', aiRuleTitle: 'AI proposes. People decide.', aiRuleBody: 'Suggestions, classifications and changes can be checked and pass through permissions and human review.', aiLink: "Let's talk about ARGUS", 
    controlEyebrow: 'ARGUS IN THE CONTROL ROOM', controlTitle: 'One anomaly. The full context. An informed decision.', controlLead: 'Follow an illustrative case inspired by ARGUS use cases: from EPICS signals to technical knowledge and the operator’s decision.', controlConcept: 'ILLUSTRATIVE SCENARIO', controlStep1: 'Report', controlStep2: 'EPICS data', controlStep3: 'IOC log', controlStep4: 'Topology', controlStep5: 'Check', controlStep6: 'Decision', controlPause: 'Pause', controlPlay: 'Resume', controlNext: 'Next step', controlEvidence: 'LINKED EVIDENCE', controlIllustrative: 'EXAMPLE DATA', controlOperator: 'OPERATOR', controlQuestion: '“Magnet QUATB102 is not reaching its setpoint.”', controlGraph: 'KNOWLEDGE GRAPH', controlApproved: 'AUTHORIZED TEST', controlPing: 'Illustrative ping: 3 sent, 0 received.', controlLocation: 'OPERATIONAL CONTEXT', controlSpare: 'Rack 11 · NPort spare available', controlDisclaimer: 'Concept animation based on an illustrative scenario. Values, results and locations are examples; this site performs no tests. Active checks and interventions require authorization and human judgment.', controlEpik8s: 'Explore EPIK8s',
    controlDemoLabel: 'OPERATIONAL DEMO', controlDemoTitle: 'ARGUS in the control room: SPARC_LAB and DAΦNE BTF', controlDemoIntro: 'An ARGUS Knowledge Hub control room demonstration with examples from SPARC_LAB and the DAΦNE Beam Test Facility.', controlDemoWatch: 'Watch the demo on YouTube',
    naturalLabel: 'A GLIMPSE OF WHAT IS NEXT', naturalTitle: 'New Natural Interfaces are coming in our facilities.', naturalIntro: 'The next step is a more natural dialogue with complex systems: asking questions, exploring context and keeping people at the centre of decisions. This short video offers a glimpse of the direction we envision for ARGUS.', naturalWatch: 'Watch the video · 32 seconds', naturalVideoLabel: 'CONCEPT VIDEO / ARGUS', naturalVideoTitle: 'Future Natural User Interfaces',
    sectionScenarios: 'WHERE IT CREATES VALUE', scenariosTitle: 'Built for research.<br />Ready for complex systems.', scenariosLead: 'ARGUS Knowledge Hub can describe different domains through dedicated workspaces and schemas. Two demo environments show how the context changes while the principle stays the same.', scenarioDemo: 'DEMO', itTitle: 'IT services', itBody: 'Infrastructure, applications, devices, requests and interventions: see the service together with the components that support it.', itTag1: 'Inventory', itTag2: 'Services', accTitle: 'Accelerator infrastructure', accBody: 'A synthetic linac connects plant systems, buildings, safety, IT, documents and issues into one coherent operational picture.', accTag1: 'Accelerator', accTag2: 'Buildings', accTag3: 'Safety', scenarioNote: 'The demos use synthetic data to illustrate platform workflows.', demoVideosLabel: 'VIDEO WALKTHROUGHS', demoVideosTitle: 'See ARGUS Knowledge Hub in action.', demoVideosIntro: 'Four walkthroughs: IT services, a datacenter built from scratch, accelerator infrastructure and the service desk. Each video is also available in Italian.', demoServices: 'ARGUS for IT services', demoDatacenter: 'An IT datacenter from scratch', demoAccelerator: 'ARGUS for accelerators', demoDesk: 'The service desk, redefined', demoOther: 'Italian version', demoAll: 'All ARGUS videos on YouTube', demoDatacenterType: 'IT DATACENTER', demoItType: 'IT SERVICES', demoAccType: 'ACCELERATORS', demoDeskType: 'SERVICE DESK', demoWatch: 'Watch on YouTube',
    sectionCourse: 'LEARN ARGUS', courseTitle: 'The full course, in 20 chapters.', courseLead: 'From the first piece of equipment to the phone: each chapter takes a few minutes and shows a real job, step by step. All the data is made up.', coursePlayerLabel: 'COURSE IN ENGLISH', coursePlayerTitle: 'Start with chapter 1.', coursePlayerBody: 'The player moves on from one chapter to the next. You can also open the playlist on YouTube, or watch everything in a single video.', coursePlaylist: 'Open the playlist', courseFull: 'The course in a single video · 1 h 24 min', courseOther: 'Course in Italian', courseChapters: 'Choose a chapter',
    sectionWorkflow: 'FROM DATA TO DECISIONS', workflowTitle: 'Knowledge that keeps moving.', workflowLead: 'From the field to review, search and analysis: every step adds context and preserves a trace.', step1Title: 'Collect', step1Body: 'Import data, register assets and capture observations from daily work.', step2Title: 'Connect', step2Body: 'Make relationships among objects, documents, tickets and people explicit.', step3Title: 'Verify', step3Body: 'Revisions, provenance and permissions keep information trustworthy.', step4Title: 'Understand', step4Body: 'Search, the Knowledge Graph and AI bring context where it is needed.',
    sectionAccess: 'TRY ARGUS', accessTitle: 'In your browser.<br />In the field.', accessLead: 'Two ways into the ARGUS ecosystem. Scan a code with your phone or open the link.', webBadge: 'WEB APP', webAccessBody: 'Assets, tickets, documents, the Knowledge Graph and Ask ARGUS in your browser.', openWeb: 'Open the web app', webAccessFoot: 'Access requires an enabled account.', androidTitle: 'The app for field work.', androidAccessBody: 'Look up assets and activities on site. Android distribution is limited to approved testers.', openAndroid: 'Open ARGUS Field on Google Play', androidAccessFoot: 'To join the test, email', accessNote: 'Before installing from Google Play, ask to be included among approved testers.',
    sectionContact: 'THE NEXT STEP', contactTitle: "Let's connect the knowledge.", contactLead: 'Discover the ARGUS project and how Knowledge Hub can make systems, interventions and documentation easier to understand.', responsibleLabel: 'Responsible', contactButton: 'Contact the project', sourceButton: 'Explore the repository', footerTag: 'Knowledge in motion.', footerInstitution: 'ARGUS project · INFN National Scientific Commission 5', backTop: 'BACK TO TOP ↑',
    
  }
};

// ARGUS Knowledge Hub course on YouTube: one full video and one 20-chapter playlist per language.
// `groups` holds the title and the last chapter number of each part of the course.
const courses = {
  it: {
    full: 'Y-AIx0JrmIk', playlist: 'PLG4vRmAPxZSk',
    groups: [['Per iniziare', 4], ['Il lavoro di ogni giorno', 7], ['Luoghi, impianti e macchina', 13], ['Domande, servizi e collaborazione', 17], ['Telefono e amministrazione', 20]],
    chapters: [
      ["ZEEOcc12Ui4", "Primi passi: dall'area di lavoro vuota", "5:37"],
      ["4PsZupcq79c", "I luoghi e il primo apparato", "6:28"],
      ["J9WBjSbNih4", "Importare un inventario da un foglio di calcolo", "4:29"],
      ["c4iH-KibDmA", "Le persone e i ruoli", "3:26"],
      ["D4NVhXsgX18", "Il primo documento: dagli appunti alla procedura", "4:31"],
      ["CLrpIY1ji3U", "Le segnalazioni: da un guasto alla soluzione", "4:13"],
      ["cRh_ez040LU", "Importare da altri sistemi", "3:07"],
      ["239uf1Xm7lY", "Un laboratorio completo, e la mappa", "3:16"],
      ["egM3nZZeB54", "Gli armadi, unità per unità", "4:37"],
      ["xHZi8W8Vnrw", "La pianta di un piano", "4:01"],
      ["QFxWJJ8VUOY", "L'impianto in tre dimensioni", "4:14"],
      ["GlEOx2Axumo", "Visite guidate e strade a piedi", "4:40"],
      ["L9lEolPu-10", "Il modello del fascio, e il tunnel", "2:51"],
      ["SFDPQA4lEm8", "Le domande: la rete dei collegamenti, e Chiedi ad ARGUS", "4:05"],
      ["dBnLtc4JGM8", "Un servizio informatico", "2:47"],
      ["M2lw5f13r8A", "La sede: lavorare insieme e condividere", "3:48"],
      ["o6gZjCnSyHY", "Il centro di assistenza", "3:53"],
      ["pR83C7sVSPs", "ARGUS sul telefono", "4:47"],
      ["eh3oN12A3N0", "Le impostazioni di un'area di lavoro", "3:46"],
      ["ALS19qXhGVw", "Un'installazione intera", "3:12"]
    ]
  },
  en: {
    full: 'Izz1ewgTjWs', playlist: 'PLZG8pYkgGtB8',
    groups: [['Getting started', 4], ['Everyday work', 7], ['Places, plant and machine', 13], ['Questions, services and teamwork', 17], ['Phone and administration', 20]],
    chapters: [
      ["wQ0A27s6stk", "Getting started: from an empty workspace", "5:37"],
      ["iX66k3H1H1o", "Places and the first piece of equipment", "6:43"],
      ["rjvsw74uYIY", "Importing an inventory from a spreadsheet", "4:37"],
      ["5xplPU3TtMo", "People and roles", "3:44"],
      ["KZBpE2M0FxQ", "The first document: from notes to a procedure", "4:45"],
      ["Q8KOBqpUTcM", "Tickets: from a fault to its solution", "4:15"],
      ["RWzUZ3D-E6g", "Importing from other systems", "3:16"],
      ["6VOOYFYHVVU", "A complete laboratory, and the map", "3:26"],
      ["FFTM6tE95G8", "Racks, unit by unit", "4:43"],
      ["kMOv0XGmQuk", "The plan of a floor", "4:14"],
      ["UoKFdfYbjMA", "The facility in three dimensions", "4:16"],
      ["JJQC4LvooBw", "Guided tours and walking routes", "4:49"],
      ["Z7wezskdKBo", "The beam model, and the tunnel", "2:56"],
      ["VXotVAeHU6s", "Asking: the network of connections, and Ask ARGUS", "4:16"],
      ["xXkyCGaF0jU", "An IT service", "2:48"],
      ["02pZ5v6Boxo", "The site: working together and sharing", "3:48"],
      ["hNouwKf7F-Y", "The help centre", "4:01"],
      ["CSIURSqtSsE", "ARGUS on the phone", "4:57"],
      ["Jx6qi6syFCw", "The settings of a workspace", "3:51"],
      ["UKcY3Jtou28", "A whole installation", "3:14"]
    ]
  }
};
const demoVideos = {
  services: { it: 'uEjP6w4C9j0', en: 'OxRx79JJL6c' },
  datacenter: { it: 'ck-2B_tQM64', en: 'yFodTwrwUcg' },
  accelerator: { it: 'sWxnWjgy4gk', en: '6M3OuZ6z85Q' },
  desk: { it: 'PTEItmcmg98', en: 'COw5krgHIpI' }
};
function renderVideos() {
  const other = currentLanguage === 'it' ? 'en' : 'it';
  const course = courses[currentLanguage];
  document.querySelectorAll('[data-course-full]').forEach((link) => { link.href = `https://youtu.be/${course.full}`; });
  document.querySelectorAll('[data-course-playlist]').forEach((link) => { link.href = `https://www.youtube.com/playlist?list=${course.playlist}`; });
  const otherLink = document.querySelector('[data-course-other]');
  otherLink.href = `https://www.youtube.com/playlist?list=${courses[other].playlist}`;
  otherLink.hreflang = other;
  const player = document.querySelector('[data-course-player]');
  const playerUrl = `https://www.youtube-nocookie.com/embed/${course.chapters[0][0]}?list=${course.playlist}`;
  if (player.getAttribute('src') !== playerUrl) player.src = playerUrl;
  let first = 0;
  document.querySelector('[data-course-chapters]').replaceChildren(...course.groups.map(([title, last]) => {
    const group = document.createElement('section');
    group.className = 'course-group';
    const heading = document.createElement('h4');
    heading.textContent = title;
    const list = document.createElement('ol');
    list.start = first + 1;
    course.chapters.slice(first, last).forEach(([id, name, duration], index) => {
      const link = document.createElement('a');
      link.href = `https://www.youtube.com/watch?v=${id}&list=${course.playlist}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      [['course-number', String(first + index + 1).padStart(2, '0')], ['course-name', name], ['course-duration', duration]].forEach(([className, text]) => {
        const part = document.createElement('span');
        part.className = className;
        part.textContent = text;
        link.append(part);
      });
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
    });
    first = last;
    group.append(heading, list);
    return group;
  }));
  document.querySelectorAll('[data-demo]').forEach((card) => {
    const video = demoVideos[card.dataset.demo];
    card.querySelector('.demo-video-card').href = `https://youtu.be/${video[currentLanguage]}`;
    card.querySelector('img').src = `https://img.youtube.com/vi/${video[currentLanguage]}/hqdefault.jpg`;
    const alternative = card.querySelector('.demo-other');
    alternative.href = `https://youtu.be/${video[other]}`;
    alternative.hreflang = other;
  });
}

const richKeys = new Set(['connectionTitle', 'scenariosTitle', 'accessTitle']);
let currentLanguage = 'it';
function setLanguage(lang) {
  currentLanguage = lang === 'en' ? 'en' : 'it';
  const dict = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (!(key in dict)) return;
    if (richKeys.has(key)) node.innerHTML = dict[key];
    else node.textContent = dict[key];
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('.menu-toggle').setAttribute('aria-label', currentLanguage === 'it' ? 'Apri menu' : 'Open menu');
  document.querySelectorAll('[data-site-link]').forEach((link) => { link.href = `https://infn-argus.github.io/argus-knowledge-hub/${currentLanguage}/`; });
  document.querySelectorAll('[data-root-link]').forEach((link) => { link.href = `https://infn-argus.github.io/?lang=${currentLanguage}`; });
  document.querySelectorAll('[data-epics-link]').forEach((link) => { link.href = `https://infn-epics.github.io/?lang=${currentLanguage}`; });
  document.querySelectorAll('[data-epik8s-link]').forEach((link) => { link.href = `https://infn-epics.github.io/epik8s/?lang=${currentLanguage}`; });
  renderVideos();
  renderSnapshots();
  renderControlStory();
  document.title = currentLanguage === 'it' ? 'ARGUS — La conoscenza in movimento' : 'ARGUS — Knowledge in motion';
  document.querySelector('meta[name="description"]').content = currentLanguage === 'it'
    ? 'ARGUS unisce AI, knowledge graph e conoscenza operativa per gestire asset, documenti, ticket e progetti complessi.'
    : 'ARGUS combines AI, a knowledge graph and operational knowledge to manage assets, documents, tickets and complex projects.';
  document.querySelector('[data-request-test]').href = currentLanguage === 'it'
    ? 'mailto:andrea.michelotti@infn.it?subject=Accesso%20al%20test%20ARGUS%20Field&body=Buongiorno%2C%20vorrei%20essere%20incluso%20nel%20test%20Android%20di%20ARGUS%20Field.'
    : 'mailto:andrea.michelotti@infn.it?subject=ARGUS%20Field%20Android%20test%20access&body=Hello%2C%20I%20would%20like%20to%20join%20the%20ARGUS%20Field%20Android%20test.';
  try { localStorage.setItem('argus-site-language', currentLanguage); } catch (_) {}
  const url = new URL(location.href);
  url.searchParams.set('lang', currentLanguage);
  history.replaceState(null, '', url.pathname + url.search + url.hash);
}

// Interface pictures: ./assets/hub/<name>-<language>.webp, taken from the course videos (example data).
const snapSizes = {"ask-en": [984, 560], "ask-it": [984, 690], "beam-en": [1276, 904], "beam-it": [1276, 910], "field-3d-en": [484, 1050], "field-3d-it": [484, 1050], "field-rack-en": [484, 1050], "field-rack-it": [484, 1050], "field-record-en": [484, 1050], "field-record-it": [484, 1050], "impact-en": [1602, 664], "impact-it": [1602, 664], "rack-en": [1088, 470], "rack-it": [1088, 470]};
const heroVideo = document.querySelector('[data-hero-video]');
const videoToggle = document.querySelector('[data-video-toggle]');
function labelVideoToggle() {
  const playing = !heroVideo.paused;
  videoToggle.firstElementChild.textContent = playing ? '❚❚' : '▶';
  videoToggle.setAttribute('aria-label', currentLanguage === 'it'
    ? (playing ? 'Ferma l’animazione' : 'Avvia l’animazione')
    : (playing ? 'Pause the animation' : 'Play the animation'));
}
function renderSnapshots() {
  const file = (name) => `./assets/hub/${name}-${currentLanguage}.webp`;
  document.querySelectorAll('[data-snap]').forEach((image) => {
    [image.width, image.height] = snapSizes[`${image.dataset.snap}-${currentLanguage}`];
    image.src = file(image.dataset.snap);
  });
  document.querySelectorAll('[data-snap-source]').forEach((source) => { source.srcset = file(source.dataset.snapSource); });
  document.querySelectorAll('[data-snap-open]').forEach((link) => { link.href = file(link.dataset.snapOpen); });
  document.querySelectorAll('[data-i18n-alt]').forEach((image) => { image.alt = translations[currentLanguage][image.dataset.i18nAlt]; });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => { node.setAttribute('aria-label', translations[currentLanguage][node.dataset.i18nLabel]); });
  document.querySelectorAll('[data-chapter]').forEach((link) => { link.href = `https://youtu.be/${courses[currentLanguage].chapters[link.dataset.chapter - 1][0]}`; });
  const clip = `./assets/hub/facility-3d-${currentLanguage}.mp4`;
  heroVideo.poster = file('facility-3d');
  if (heroVideo.getAttribute('src') !== clip) heroVideo.src = clip;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !heroVideo.dataset.stopped) heroVideo.play().catch(() => {});
  labelVideoToggle();
}
['play', 'pause'].forEach((name) => heroVideo.addEventListener(name, labelVideoToggle));
videoToggle.addEventListener('click', () => {
  if (heroVideo.paused) { delete heroVideo.dataset.stopped; heroVideo.play().catch(() => {}); }
  else { heroVideo.dataset.stopped = 'true'; heroVideo.pause(); }
});

document.querySelectorAll('[data-lang]').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  mobileNav.hidden = !open;
});
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { mobileNav.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); }));
document.getElementById('year').textContent = new Date().getFullYear();
let savedLanguage; try { savedLanguage = localStorage.getItem('argus-site-language'); } catch (_) {}
const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en';
const urlLanguage = new URL(location.href).searchParams.get('lang');


const controlStory = {
  it: [
    { title: 'Il magnete non risponde.', copy: 'In sala controllo, un operatore segnala che QUATB102 non raggiunge il valore richiesto.', insight: 'La domanda avvia la ricerca del contesto, non un intervento automatico.' },
    { title: 'Il setpoint e la lettura divergono.', copy: 'Nei dati di esempio EPICS, SET è 145,0 A mentre READ resta a 0,0 A.', insight: 'ARGUS mette in evidenza lo scarto e collega i segnali all’asset.' },
    { title: 'Un log aggiunge un indizio.', copy: 'Il log IOC segnala un timeout seriale su ttyS1 alle 10:15:02.', insight: 'Il sintomo viene correlato ai record tecnici senza saltare a una causa certa.' },
    { title: 'La topologia restringe il campo.', copy: 'Nel Knowledge Graph, QUATB102 è collegato tramite un convertitore Moxa NPort 5150.', insight: 'La connessione suggerisce di verificare convertitore, alimentazione, rete e cablaggio.' },
    { title: 'Prima del test, il consenso.', copy: 'L’operatore autorizza una verifica attiva. Nel risultato illustrativo il dispositivo non risponde al ping.', insight: 'Un ping non conclusivo non prova da solo un guasto: serve la verifica sul campo.' },
    { title: 'L’operatore decide.', copy: 'ARGUS presenta posizione e ricambio disponibili nell’esempio. Il team valuta l’intervento e registra ciò che apprende.', insight: 'La decisione e l’azione restano alle persone; la conoscenza prodotta rimane consultabile.' }
  ],
  en: [
    { title: 'The magnet does not respond.', copy: 'In the control room, an operator reports that QUATB102 does not reach the requested value.', insight: 'The question starts a search for context, not an automatic intervention.' },
    { title: 'Setpoint and readback diverge.', copy: 'In the illustrative EPICS data, SET is 145.0 A while READ remains at 0.0 A.', insight: 'ARGUS highlights the mismatch and connects the signals to the asset.' },
    { title: 'A log adds a clue.', copy: 'The IOC log reports a serial timeout on ttyS1 at 10:15:02.', insight: 'The symptom is correlated with technical records without claiming a definitive cause.' },
    { title: 'Topology narrows the search.', copy: 'In the Knowledge Graph, QUATB102 is connected through a Moxa NPort 5150 converter.', insight: 'The connection suggests checking the converter, power, network and cabling.' },
    { title: 'Permission comes before the test.', copy: 'The operator authorizes an active check. In the illustrative result, the device does not answer a ping.', insight: 'An inconclusive ping alone does not prove a fault; on-site verification is still needed.' },
    { title: 'The operator decides.', copy: 'ARGUS presents a location and available spare in this example. The team evaluates the intervention and records what it learns.', insight: 'People retain control of the decision and action; the resulting knowledge remains accessible.' }
  ]
};
let controlStep = 0;
let controlPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let controlVisible = false;
let controlTimer;
function renderControlStory() {
  const stage = controlStory[currentLanguage][controlStep];
  if (!stage) return;
  const labels = Array.from(document.querySelectorAll('.control-step strong')).map((n) => n.textContent);
  document.getElementById('control-phase').textContent = `${String(controlStep + 1).padStart(2, '0')} / ${labels[controlStep].toUpperCase()}`;
  document.getElementById('control-story-title').textContent = stage.title;
  document.getElementById('control-story-copy').textContent = stage.copy;
  document.getElementById('control-story-insight').textContent = stage.insight;
  document.getElementById('control-counter').textContent = `${String(controlStep + 1).padStart(2, '0')} / 06`;
  document.getElementById('control-progress-fill').style.width = `${((controlStep + 1) / 6) * 100}%`;
  document.querySelectorAll('.control-step').forEach((button, index) => {
    const active = index === controlStep;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.signal-card').forEach((card, index) => {
    card.classList.toggle('revealed', index <= controlStep);
    card.classList.toggle('current', index === controlStep);
  });
  document.getElementById('control-play-label').textContent = translations[currentLanguage][controlPlaying ? 'controlPause' : 'controlPlay'];
  document.getElementById('control-play-icon').textContent = controlPlaying ? 'Ⅱ' : '▶';
  document.getElementById('control-play').setAttribute('aria-label', translations[currentLanguage][controlPlaying ? 'controlPause' : 'controlPlay']);
}
function controlAdvance() { controlStep = (controlStep + 1) % 6; renderControlStory(); }
function controlSchedule() {
  clearInterval(controlTimer);
  if (controlPlaying && controlVisible) controlTimer = setInterval(controlAdvance, 4200);
}
document.querySelectorAll('.control-step').forEach((button) => button.addEventListener('click', () => {
  controlStep = Number(button.dataset.storyStep);
  controlPlaying = false;
  renderControlStory();
  controlSchedule();
}));
document.getElementById('control-next').addEventListener('click', () => { controlAdvance(); controlPlaying = false; renderControlStory(); controlSchedule(); });
document.getElementById('control-play').addEventListener('click', () => { controlPlaying = !controlPlaying; renderControlStory(); controlSchedule(); });
new IntersectionObserver(([entry]) => { controlVisible = entry.isIntersecting; controlSchedule(); }, { threshold: 0.2 }).observe(document.querySelector('.control-room'));
setLanguage(urlLanguage || savedLanguage || browserLanguage);
renderControlStory();

// A returning visitor may have loaded an older cached page before this anchor existed.
// Reapply the fragment after the complete layout is available, including the video preview.
function scrollToInitialFragment() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
    root.style.scrollBehavior = previousBehavior;
  }));
}
if (document.readyState === 'complete') scrollToInitialFragment();
else window.addEventListener('load', scrollToInitialFragment, { once: true });
