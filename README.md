# Vintage 74 — Sito ufficiale

Sito statico (HTML + CSS + JS vanilla). Nessun backend, nessun build. Pronto per GitHub Pages.

## Struttura
```
vintage74/
├── index.html          ← la pagina (non si tocca per i contenuti)
├── .nojekyll           ← serve a GitHub Pages
├── README.md
└── assets/
    ├── data.js         ← ⭐ UNICO FILE DA MODIFICARE (menu, prezzi, orari, contatti)
    ├── styles.css      ← grafica
    ├── app.js          ← logica (menu, "aperto ora", prenotazione)
    ├── logo-*.webp/png ← logo
    ├── favicon.*       ← icona scheda browser
    └── og-image.jpg    ← anteprima condivisione WhatsApp/Instagram
```

## Come modificare i contenuti (senza toccare la grafica)
Apri **`assets/data.js`** e modifica la riga che ti serve. Salva e ricarica la pagina.

- **Prezzo di un drink/piatto** → cerca il nome, cambia `price: "9"`.
- **Orari di apertura** → sezione `hours`. Ogni giorno è una lista di fasce `["apertura","chiusura"]`. Giorno vuoto `[]` = chiuso. La chiusura dopo mezzanotte (es. `"02:00"`) è gestita in automatico.
- **Telefono / WhatsApp / email** → sezione `business`. ⚠️ Il WhatsApp va in formato internazionale senza `+` e senza spazi (es. `393661974625`).
- **Aggiungere un drink** → aggiungi una riga `{ name:"…", desc:"…", price:"…", tags:[] }` dentro la lista giusta.
- **Aggiungere una lista menu** → copia un blocco `{ id:"…", title:"…", items:[…] }`.
- **Formule evento** → sezione `formule`.

## Deploy su GitHub Pages
1. Crea un repository (es. `vintage74`) e carica tutti i file (con la cartella `assets/`).
2. Repo → **Settings → Pages**.
3. **Source**: `Deploy from a branch` → Branch `main` → cartella `/ (root)` → **Save**.
4. Dopo 1–2 minuti il sito è online su `https://<utente>.github.io/vintage74/`.
5. (Opzionale) Dominio personalizzato: Settings → Pages → *Custom domain* → inserisci `vintage74aversa.it` e configura il DNS.

> Se usi un **dominio personalizzato**, aggiorna gli URL assoluti in `index.html` (tag `<link rel="canonical">`, Open Graph `og:url`/`og:image`, e lo schema JSON-LD) con il dominio reale.

## Note SEO
Lo schema `BarOrPub` (JSON-LD) è dentro `index.html` e rispecchia i dati di `data.js`.
Se cambi **orari o indirizzo**, aggiornali in `data.js` (per il sito) e nel blocco `<script type="application/ld+json">` di `index.html` (per Google).

---
Realizzato da **SCINTILLA.DIGITAL.WEB**
