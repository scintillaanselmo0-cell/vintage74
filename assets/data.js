/* =============================================================================
   VINTAGE 74 — FILE DATI UNICO (unica fonte di verità)
   -----------------------------------------------------------------------------
   Modifichi SOLO questo file per aggiornare il sito. Non tocchi mai il layout.
   - Cambiare un prezzo .......... trova "price:" e cambi il numero/testo
   - Cambiare un orario .......... sezione HOURS (orari di apertura)
   - Cambiare telefono/whatsapp .. sezione business
   - Aggiungere un drink/piatto ... aggiunge una riga { name, desc, price, tags }
   - Aggiungere una lista menu .... aggiunge un blocco { id, title, items:[...] }
   Dopo ogni modifica: salvi il file e ricarichi la pagina. Fine.
   =========================================================================== */

const DATA = {

  /* --------------------------------------------------------------------- */
  /*  ANAGRAFICA ATTIVITÀ                                                    */
  /* --------------------------------------------------------------------- */
  business: {
    name: "Vintage 74",
    legalName: "Vintage 74 — Music & Events",
    payoff: "La Dolce Vita",                       // dal logo
    identity: "Cocktail Bistrot · Eventi · Live Music",
    // frase-amo in hero (dai payoff reali del locale)
    hook: "La location non è solo uno spazio: è l'anima del tuo evento.",
    subHook: "Drink, musica, zero sbatti.",

    // contatti
    phoneDisplay: "081 277 1446",
    phoneHref: "+39081277 1446".replace(/\s/g, ""),  // usato per tel:
    whatsapp: "393661974625",      // SOLO cifre, formato internazionale per wa.me
    whatsappDisplay: "+39 366 197 4625",
    email: "vintage74aversa@gmail.com",

    // indirizzo
    street: "Piazza Guglielmo Marconi, 50",
    city: "Aversa",
    province: "CE",
    cap: "81031",
    region: "Campania",
    country: "IT",
    mapQuery: "Vintage 74, Piazza Guglielmo Marconi 50, 81031 Aversa CE",
    // coordinate [ASSUMPTION: verificare su Google Maps, usate per lo schema SEO]
    geo: { lat: 40.9713, lng: 14.2055 },

    // social (il canale primario del locale)
    instagram: "https://www.instagram.com/vintage74_musicevents/",
    instagramHandle: "@vintage74_musicevents",
    facebook: "https://www.facebook.com/p/Vintage74_-100075554184044/",

    priceRange: "€€",
    url: "https://vintage74aversa.it",   // [ASSUMPTION: dominio finale — da aggiornare]

    // servizi / punti di forza (chip sotto l'hero)
    highlights: [
      "Palazzo storico in tufo",
      "Musica dal vivo & Piano Show",
      "Feste private chiavi in mano",
      "Accessibile in sedia a rotelle",
      "Pagamento rateizzato"
    ]
  },

  /* --------------------------------------------------------------------- */
  /*  ORARI DI APERTURA                                                     */
  /*  Ogni giorno = lista di fasce [apertura, chiusura] in formato "HH:MM". */
  /*  Chiusura dopo mezzanotte (es. "02:00") è gestita in automatico.       */
  /*  Giorno vuoto [] = CHIUSO. Alimenta il badge "Aperto ora" e gli orari  */
  /*  selezionabili nel form di prenotazione.                               */
  /*  [ASSUMPTION: orari serali tipici — l'owner li conferma/corregge qui]  */
  /* --------------------------------------------------------------------- */
  hours: {
    mon: [],
    tue: [],
    wed: [["18:30", "01:00"]],
    thu: [["18:30", "01:00"]],
    fri: [["18:30", "02:00"]],
    sat: [["18:30", "02:00"]],
    sun: [["18:30", "01:00"]]
  },
  // nota mostrata accanto agli orari
  hoursNote: "Aperti anche su prenotazione per eventi privati negli altri giorni.",

  /* --------------------------------------------------------------------- */
  /*  FORMULE EVENTO (il prodotto-faro del locale)                          */
  /*  Eventi su preventivo personalizzato: nessun prezzo fisso.             */
  /* --------------------------------------------------------------------- */
  formule: [
    {
      name: "Aperitivo",
      desc: "Il brindisi d'apertura: cocktail d'autore e stuzzicherie, nella sala in tufo a luci soffuse.",
      includes: ["Welcome drink", "Taglieri & finger food", "Sottofondo musicale"]
    },
    {
      name: "Apericena",
      desc: "La formula più amata: buffet ricco della tradizione partenopea rivisitata e drink illimitati a tempo.",
      includes: ["Buffet caldo e freddo", "Drink inclusi", "Dj set o live set"]
    },
    {
      name: "Food & Drink",
      desc: "Cena servita al tavolo e open bar: la serata completa per compleanni, lauree e anniversari.",
      includes: ["Menu servito", "Open bar", "Allestimento dedicato"]
    },
    {
      name: "Dinner & After Dinner",
      desc: "Si cena, poi si balla: dalla cena con dinner show fino al dopocena con dj set, tutto in un unico posto.",
      includes: ["Dinner show / Piano bar", "After dinner & dj set", "Location riservata"]
    }
  ],
  // frase sotto le formule
  formuleNote: "Ogni festa è su misura: 18esimi, compleanni, lauree, anniversari ed eventi aziendali. Possibilità di pagamento rateizzato (Klarna · Scalapay · InPrime Pay).",

  /* --------------------------------------------------------------------- */
  /*  MENU — array di LISTE separate.                                       */
  /*  Ogni lista: { id, title, note?, items:[{ name, desc, price, tags }] } */
  /*  tags disponibili per il badge: "signature", "analcolico", "piccante", */
  /*  "vegetariano", "della casa".                                          */
  /*  [ASSUMPTION: voci e prezzi sono SEGNAPOSTO realistici — l'owner        */
  /*   sostituisce con la drink list / food list reale del locale]          */
  /* --------------------------------------------------------------------- */
  menu: [
    {
      id: "signature",
      title: "Signature Cocktail",
      note: "I drink della casa, miscelati al banco.",
      items: [
        { name: "Grotta 74", desc: "Rum invecchiato, caffè espresso, vaniglia, cacao — l'anima calda del tufo.", price: "9", tags: ["signature", "della casa"] },
        { name: "Dolce Vita", desc: "Gin, bergamotto, prosecco, scorza d'arancia bruciata.", price: "9", tags: ["signature"] },
        { name: "Aversa Sour", desc: "Whiskey, limone, miele dei Mazzoni, bitter aromatico.", price: "8", tags: ["signature"] },
        { name: "Giardino Analcolico", desc: "Cetriolo, basilico, lime e soda — fresco, zero alcol.", price: "7", tags: ["signature", "analcolico"] }
      ]
    },
    {
      id: "classici",
      title: "Grandi Classici",
      note: "I sempreverdi, fatti come si deve.",
      items: [
        { name: "Negroni", desc: "Gin, bitter, vermouth rosso.", price: "8", tags: [] },
        { name: "Americano", desc: "Bitter, vermouth rosso, soda.", price: "7", tags: [] },
        { name: "Old Fashioned", desc: "Bourbon, zucchero, angostura.", price: "9", tags: [] },
        { name: "Aperol Spritz", desc: "Aperol, prosecco, soda.", price: "6", tags: [] },
        { name: "Moscow Mule", desc: "Vodka, lime, ginger beer.", price: "8", tags: [] }
      ]
    },
    {
      id: "cantina",
      title: "Cantina",
      note: "Calici selezionati, nella grotta in tufo.",
      items: [
        { name: "Falanghina dei Campi Flegrei", desc: "Bianco, fresco e minerale. Calice.", price: "5", tags: [] },
        { name: "Greco di Tufo DOCG", desc: "Bianco strutturato. Calice.", price: "6", tags: [] },
        { name: "Aglianico del Taburno", desc: "Rosso pieno, tannino morbido. Calice.", price: "6", tags: [] },
        { name: "Bollicine della casa", desc: "Spumante brut. Calice.", price: "5", tags: ["della casa"] }
      ]
    },
    {
      id: "cucina",
      title: "Cucina & Apericena",
      note: "Tradizione partenopea rivisitata in chiave bistrot.",
      items: [
        { name: "Tagliere Vintage", desc: "Salumi e formaggi campani, confetture, pane caldo.", price: "14", tags: ["della casa"] },
        { name: "Montanarine napoletane", desc: "Pizzelle fritte, pomodoro, basilico, parmigiano.", price: "7", tags: ["vegetariano"] },
        { name: "Polpette al ragù", desc: "Ricetta della tradizione, pane croccante.", price: "9", tags: [] },
        { name: "Scarpariello piccante", desc: "Pasta pomodorini, pecorino, peperoncino.", price: "10", tags: ["piccante", "vegetariano"] }
      ]
    },
    {
      id: "soft",
      title: "Analcolici & Caffetteria",
      note: "Per chi guida e per il dopo-cena.",
      items: [
        { name: "Mocktail del giorno", desc: "Frutta fresca di stagione, chiedi al banco.", price: "6", tags: ["analcolico"] },
        { name: "Soft drink", desc: "Cola, aranciata, tonica, succhi.", price: "4", tags: ["analcolico"] },
        { name: "Caffè espresso", desc: "Miscela napoletana.", price: "1.5", tags: ["analcolico"] },
        { name: "Amari & distillati", desc: "Selezione da fine serata.", price: "5", tags: [] }
      ]
    }
  ],

  /* --------------------------------------------------------------------- */
  /*  PROGRAMMAZIONE / ESPERIENZA (musica & intrattenimento)                */
  /* --------------------------------------------------------------------- */
  experience: [
    { title: "Live Show", desc: "Band e cantanti dal vivo che riempiono la grotta in tufo." },
    { title: "Piano Bar", desc: "Le serate più intime, con il pianoforte protagonista." },
    { title: "Dinner Show", desc: "Si cena mentre lo spettacolo è servito al tavolo." },
    { title: "Dj Set & Serate a tema", desc: "Dopocena che scalda fino a tarda notte." }
  ],

  /* --------------------------------------------------------------------- */
  /*  GALLERY (foto del locale)                                             */
  /*  Immagini in assets/. Sostituisci i file o aggiungi righe qui.         */
  /* --------------------------------------------------------------------- */
  gallery: [
    { src: "assets/amb-1.webp", alt: "Tavolo imbandito nella sala in tufo di Vintage 74" },
    { src: "assets/amb-2.webp", alt: "La sala grande con le volte in tufo, pronta per un evento" },
    { src: "assets/amb-3.webp", alt: "Dettagli e atmosfera di Vintage 74" }
  ],

  /* --------------------------------------------------------------------- */
  /*  ABOUT (storia breve)                                                  */
  /* --------------------------------------------------------------------- */
  about: {
    title: "La grotta nel cuore di Aversa",
    body: [
      "Il 74, nella Smorfia napoletana, è «'a grotta»: accoglienza, intimità, un posto che ti abbraccia appena entri. Vintage 74 nasce esattamente così — dentro un palazzo storico nel centro di Aversa, costruito tutto in tufo, con i soffitti a volta e i dettagli d'epoca lasciati dove la storia li ha messi.",
      "Qui la serata è la cosa seria: un cocktail d'autore all'aperitivo, la musica dal vivo che sale, una cena che diventa festa. Duecento metri quadri su più livelli, fino alla cantina, pensati per stare bene con poche persone o per riempirsi di invitati quando c'è da festeggiare.",
      "Non è solo un bar e non è solo una sala eventi: è il posto dove la dolce vita di provincia si prende il suo tempo."
    ]
  },

  /* --------------------------------------------------------------------- */
  /*  PRENOTAZIONE — messaggio WhatsApp precompilato                        */
  /*  I segnaposto {nome} {persone} {data} {orario} vengono sostituiti.     */
  /* --------------------------------------------------------------------- */
  booking: {
    waTemplateTavolo: "Ciao Vintage 74! Vorrei prenotare un tavolo.%0A– Nome: {nome}%0A– Persone: {persone}%0A– Data: {data}%0A– Orario: {orario}",
    waTemplateEvento: "Ciao Vintage 74! Vorrei informazioni per organizzare un evento/festa privata."
  }
};

// Rende DATA disponibile ai moduli (non serve toccare)
if (typeof window !== "undefined") { window.DATA = DATA; }
