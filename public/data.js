/* data.js – Hela ordet. Alla uppgifter, alla repliker.
   Varje replik som appen säger står ORDAGRANT här, så ljudgeneratorn kan
   plocka ut exakt de strängar som spelas in. */
window.HO = {
  FEL1: 'Nästan. Prova igen.',
  SLUT: 'Alla nivåer klara! Nu kan du sammansatta ord.',
  nivaer: [
    { namn: 'Välj hela ordet', tala: 'Nivå ett. Välj hela ordet.' },
    { namn: 'Två ord eller ett?', tala: 'Nivå två. Två ord eller ett?' },
    { namn: 'Bygg hela ordet', tala: 'Nivå tre. Bygg hela ordet.' }
  ],
  rundor: [
    /* ---------- nivå 1: välj det hela ordet ---------- */
    {
      niva: 1, typ: 'valj',
      mening: 'En ___ lossnade från taket.',
      kort: ['takbit', 'tak bit', 'tackbit'],
      ratt: 'takbit', delar: ['tak', 'bit'],
      talaFraga: 'En takbit lossnade från taket. Vilket ord är rätt skrivet?',
      rattText: 'Rätt! Takbit skrivs som ett ord.',
      hint: 'Tak och bit hör ihop. Takbit skrivs i ett ord.'
    },
    {
      niva: 1, typ: 'valj',
      mening: 'Mormor har tappat sina ___.',
      kort: ['glasögon', 'glas ögon', 'glassögon'],
      ratt: 'glasögon', delar: ['glas', 'ögon'],
      talaFraga: 'Mormor har tappat sina glasögon. Vilket ord är rätt skrivet?',
      rattText: 'Rätt! Glasögon skrivs som ett ord.',
      hint: 'Glas och ögon hör ihop. Glasögon skrivs i ett ord.'
    },
    {
      niva: 1, typ: 'valj',
      mening: 'Efter badet torkar vi oss med en ___.',
      kort: ['badhandduk', 'bad handduk', 'badhanduk'],
      ratt: 'badhandduk', delar: ['bad', 'handduk'],
      talaFraga: 'Efter badet torkar vi oss med en badhandduk. Vilket ord är rätt skrivet?',
      rattText: 'Rätt! Badhandduk skrivs som ett ord.',
      hint: 'Bad och handduk hör ihop. Badhandduk skrivs i ett ord.'
    },
    {
      niva: 1, typ: 'valj',
      mening: 'På gården står ett ___.',
      kort: ['hönshus', 'höns hus', 'hönsgård'],
      ratt: 'hönshus', delar: ['höns', 'hus'],
      talaFraga: 'På gården står ett hönshus. Vilket ord är rätt skrivet?',
      rattText: 'Rätt! Hönshus skrivs som ett ord.',
      hint: 'Höns och hus hör ihop. Hönshus skrivs i ett ord.'
    },
    {
      niva: 1, typ: 'valj',
      mening: 'Familjen hyr en ___ i Bohuslän.',
      kort: ['sommarstuga', 'sommar stuga', 'sommarland'],
      ratt: 'sommarstuga', delar: ['sommar', 'stuga'],
      talaFraga: 'Familjen hyr en sommarstuga i Bohuslän. Vilket ord är rätt skrivet?',
      rattText: 'Rätt! Sommarstuga skrivs som ett ord.',
      hint: 'Sommar och stuga hör ihop. Sommarstuga skrivs i ett ord.'
    },

    /* ---------- nivå 2: två ord eller ett? ---------- */
    {
      niva: 2, typ: 'tvaEtt',
      mening: 'Har du ___ sett en älg i trädgården?',
      kort: ['till och med', 'tillochmed', 'till ock med'],
      ratt: 'till och med',
      talaFraga: 'Har du till och med sett en älg i trädgården? Vilken skrivning är rätt?',
      rattText: 'Rätt! Till och med skrivs som tre ord.',
      hint: 'Till och med är tre ord: till, och, med.'
    },
    {
      niva: 2, typ: 'tvaEtt',
      mening: 'Ta med något att skriva med, ___ en penna.',
      kort: ['till exempel', 'tillexempel', 'till exsempel'],
      ratt: 'till exempel',
      talaFraga: 'Ta med något att skriva med, till exempel en penna. Vilken skrivning är rätt?',
      rattText: 'Rätt! Till exempel skrivs som två ord.',
      hint: 'Till exempel är två ord: till och exempel.'
    },
    {
      niva: 2, typ: 'tvaEtt',
      mening: 'Jag letade överallt, men nyckeln fanns ___.',
      kort: ['ingenstans', 'ingen stans', 'ingestans'],
      ratt: 'ingenstans',
      talaFraga: 'Jag letade överallt, men nyckeln fanns ingenstans. Vilken skrivning är rätt?',
      rattText: 'Rätt! Ingenstans skrivs som ett ord.',
      hint: 'Ingenstans är ett ord, inte två.'
    },
    {
      niva: 2, typ: 'tvaEtt',
      mening: 'Jag vet inte hur vi ska göra, men vi löser det ___.',
      kort: ['hur som helst', 'hursomhelst', 'hur som hälst'],
      ratt: 'hur som helst',
      talaFraga: 'Jag vet inte hur vi ska göra, men vi löser det hur som helst. Vilken skrivning är rätt?',
      rattText: 'Rätt! Hur som helst skrivs som tre ord.',
      hint: 'Hur som helst är tre ord: hur, som, helst.'
    },
    {
      niva: 2, typ: 'tvaEtt',
      mening: 'Det regnade, men vi gick ut ___.',
      kort: ['i alla fall', 'iallafall', 'i alla fal'],
      ratt: 'i alla fall',
      talaFraga: 'Det regnade, men vi gick ut i alla fall. Vilken skrivning är rätt?',
      rattText: 'Rätt! I alla fall skrivs som tre ord.',
      hint: 'I alla fall är tre ord: i, alla, fall.'
    },

    /* ---------- nivå 3: bygg hela ordet ---------- */
    {
      niva: 3, typ: 'bygg',
      brickor: ['tysk', 'lärare'],
      kort: ['tysklärare', 'tysk lärare', 'svensklärare'],
      ratt: 'tysklärare',
      talaFraga: 'Tysk och lärare. Vilket ord bildar de tillsammans?',
      rattText: 'Rätt! Tysk och lärare blir tysklärare.',
      hint: 'Sätt ihop bitarna: tysk plus lärare blir tysklärare.'
    },
    {
      niva: 3, typ: 'bygg',
      brickor: ['bok', 'hylla'],
      kort: ['bokhylla', 'bok hylla', 'bokstöd'],
      ratt: 'bokhylla',
      talaFraga: 'Bok och hylla. Vilket ord bildar de tillsammans?',
      rattText: 'Rätt! Bok och hylla blir bokhylla.',
      hint: 'Sätt ihop bitarna: bok plus hylla blir bokhylla.'
    },
    {
      niva: 3, typ: 'bygg',
      brickor: ['tand', 'vård'],
      kort: ['tandvård', 'tand vård', 'tandläkare'],
      ratt: 'tandvård',
      talaFraga: 'Tand och vård. Vilket ord bildar de tillsammans?',
      rattText: 'Rätt! Tand och vård blir tandvård.',
      hint: 'Sätt ihop bitarna: tand plus vård blir tandvård.'
    },
    {
      niva: 3, typ: 'bygg',
      brickor: ['sol', 'cell'],
      kort: ['solcell', 'sol cell', 'solnedgång'],
      ratt: 'solcell',
      talaFraga: 'Sol och cell. Vilket ord bildar de tillsammans?',
      rattText: 'Rätt! Sol och cell blir solcell.',
      hint: 'Sätt ihop bitarna: sol plus cell blir solcell.'
    },
    {
      niva: 3, typ: 'bygg',
      brickor: ['jul', 'gran'],
      kort: ['julgran', 'jul gran', 'julklapp'],
      ratt: 'julgran',
      talaFraga: 'Jul och gran. Vilket ord bildar de tillsammans?',
      rattText: 'Rätt! Jul och gran blir julgran.',
      hint: 'Sätt ihop bitarna: jul plus gran blir julgran.'
    }
  ]
};
