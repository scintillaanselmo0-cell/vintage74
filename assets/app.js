/* =============================================================================
   VINTAGE 74 — APP (rendering + logica)
   Legge window.DATA da data.js. Non serve modificare questo file per i contenuti.
   ============================================================================= */
(function () {
  "use strict";
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const DAY_IT = { mon: "Lunedì", tue: "Martedì", wed: "Mercoledì", thu: "Giovedì", fri: "Venerdì", sat: "Sabato", sun: "Domenica" };
  const DAY_ORDER = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const TAG_LABEL = { signature: "Signature", analcolico: "Analcolico", piccante: "Piccante", vegetariano: "Veg", "della casa": "Della casa" };
  const TAG_CLASS = { signature: "tag--signature", analcolico: "tag--analcolico", piccante: "tag--piccante", vegetariano: "tag--vegetariano", "della casa": "tag--della" };

  /* ---------- util orari ---------- */
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

  // è aperto adesso? gestisce fasce che scavalcano mezzanotte
  function openState(now = new Date()) {
    const todayKey = DAYS[now.getDay()];
    const prevKey = DAYS[(now.getDay() + 6) % 7];
    const nowMin = now.getHours() * 60 + now.getMinutes();

    const check = (key, offset) => {
      const ranges = D.hours[key] || [];
      for (const [o, c] of ranges) {
        let open = toMin(o), close = toMin(c);
        const spansMidnight = close <= open;
        if (!spansMidnight) {
          if (offset === 0 && nowMin >= open && nowMin < close) return { open: true, close };
        } else {
          // fascia es. 18:30 -> 01:00
          if (offset === 0 && nowMin >= open) return { open: true, close: close + 1440 };     // stesso giorno, prima di mezzanotte
          if (offset === -1 && nowMin < close) return { open: true, close };                   // giorno dopo, dopo mezzanotte
        }
      }
      return null;
    };
    return check(todayKey, 0) || check(prevKey, -1) || { open: false };
  }

  function nextOpening(now = new Date()) {
    for (let i = 0; i < 7; i++) {
      const d = new Date(now); d.setDate(now.getDate() + i);
      const key = DAYS[d.getDay()];
      const ranges = D.hours[key] || [];
      if (ranges.length) {
        const open = toMin(ranges[0][0]);
        if (i === 0 && (now.getHours() * 60 + now.getMinutes()) >= open) continue;
        const label = i === 0 ? "oggi" : i === 1 ? "domani" : DAY_IT[key];
        return `${label} alle ${ranges[0][0]}`;
      }
    }
    return null;
  }

  function renderStatus() {
    const el = $("#status");
    if (!el) return;
    const st = openState();
    if (st.open) {
      el.className = "status is-open";
      const ch = (st.close % 1440);
      const hh = String(Math.floor(ch / 60)).padStart(2, "0") + ":" + String(ch % 60).padStart(2, "0");
      el.innerHTML = `<span class="status__dot"></span> Aperto ora · fino alle ${hh}`;
    } else {
      el.className = "status is-closed";
      const nx = nextOpening();
      el.innerHTML = `<span class="status__dot"></span> Chiuso ora${nx ? " · riapre " + nx : ""}`;
    }
  }

  /* ---------- hours table ---------- */
  function renderHours() {
    const tb = $("#hours-table tbody");
    if (!tb) return;
    const todayKey = DAYS[new Date().getDay()];
    tb.innerHTML = DAY_ORDER.map(k => {
      const ranges = D.hours[k] || [];
      const txt = ranges.length ? ranges.map(r => r[0] + "–" + r[1]).join(", ") : "Chiuso";
      return `<tr class="${k === todayKey ? "today" : ""}"><td>${DAY_IT[k]}</td><td>${txt}</td></tr>`;
    }).join("");
  }

  /* ---------- formule ---------- */
  function renderFormule() {
    const wrap = $("#formule-grid");
    if (!wrap) return;
    wrap.innerHTML = D.formule.map((f, i) => `
      <article class="formula">
        <span class="formula__n">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(f.name)}</h3>
        <p>${esc(f.desc)}</p>
        ${f.includes && f.includes.length ? `<ul>${f.includes.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      </article>`).join("");
    const note = $("#formule-note");
    if (note) note.textContent = D.formuleNote || "";
  }

  /* ---------- menu (tabs) ---------- */
  function renderMenu() {
    const tabsEl = $("#menu-tabs");
    const panelEl = $("#menu-panel");
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = D.menu.map((l, i) =>
      `<button class="tab" role="tab" aria-selected="${i === 0}" data-i="${i}" id="tab-${l.id}" aria-controls="menu-panel">${esc(l.title)}</button>`
    ).join("");

    const drawList = (i) => {
      const l = D.menu[i];
      panelEl.innerHTML = `
        <div class="menu-list">
          <div class="menu-list__head">
            <h3>${esc(l.title)}</h3>
            ${l.note ? `<p>${esc(l.note)}</p>` : ""}
          </div>
          ${l.items.map(it => `
            <div class="menu-item">
              <div class="menu-item__name">${esc(it.name)}
                ${(it.tags || []).map(t => `<span class="tag ${TAG_CLASS[t] || ""}">${TAG_LABEL[t] || esc(t)}</span>`).join("")}
              </div>
              <div class="menu-item__price">${esc(it.price)}</div>
              ${it.desc ? `<div class="menu-item__desc">${esc(it.desc)}</div>` : ""}
            </div>`).join("")}
        </div>`;
    };

    tabsEl.addEventListener("click", e => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      $$(".tab", tabsEl).forEach(t => t.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      drawList(Number(btn.dataset.i));
    });
    drawList(0);
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    const wrap = $("#exp-grid");
    if (!wrap) return;
    wrap.innerHTML = D.experience.map(e => `
      <article class="exp"><h3>${esc(e.title)}</h3><p>${esc(e.desc)}</p></article>`).join("");
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    const wrap = $("#gallery");
    if (!wrap || !D.gallery) return;
    wrap.innerHTML = D.gallery.map(g =>
      `<a href="${g.src}" target="_blank" rel="noopener"><img src="${g.src}" alt="${esc(g.alt || "")}" loading="lazy" decoding="async"></a>`
    ).join("");
  }

  /* ---------- about ---------- */
  function renderAbout() {
    const t = $("#about-title"); if (t) t.textContent = D.about.title;
    const b = $("#about-body");
    if (b) b.innerHTML = D.about.body.map(p => `<p>${esc(p)}</p>`).join("");
  }

  /* ---------- booking ---------- */
  function waUrl(msg) { return `https://wa.me/${D.business.whatsapp}?text=${msg}`; }

  // orari selezionabili ricavati dalle fasce reali (passo 30')
  function allowedTimes() {
    const set = new Set();
    Object.values(D.hours).forEach(ranges => {
      ranges.forEach(([o, c]) => {
        let start = toMin(o), end = toMin(c);
        if (end <= start) end += 1440;
        for (let m = start; m <= end; m += 30) {
          const mm = m % 1440;
          set.add(String(Math.floor(mm / 60)).padStart(2, "0") + ":" + String(mm % 60).padStart(2, "0"));
        }
      });
    });
    return Array.from(set).sort();
  }

  function initBooking() {
    const form = $("#booking-form");
    if (!form) return;

    // popola orari
    const timeSel = $("#f-orario");
    allowedTimes().forEach(t => {
      const o = document.createElement("option"); o.value = t; o.textContent = t; timeSel.appendChild(o);
    });
    // data minima = oggi
    const dateInp = $("#f-data");
    const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInp.min = today.toISOString().slice(0, 10);

    const setErr = (name, msg) => {
      const field = $(`#field-${name}`);
      field.classList.toggle("field--invalid", !!msg);
      const e = $(".field__error", field);
      if (e && msg) e.textContent = msg;
    };

    const validate = () => {
      let ok = true;
      const nome = $("#f-nome").value.trim();
      const persone = $("#f-persone").value;
      const data = $("#f-data").value;
      const orario = $("#f-orario").value;

      if (nome.length < 2) { setErr("nome", "Inserisci il tuo nome."); ok = false; } else setErr("nome", "");
      const n = Number(persone);
      if (!persone || n < 1 || n > 20) { setErr("persone", "Da 1 a 20 persone."); ok = false; } else setErr("persone", "");
      if (!data) { setErr("data", "Scegli una data."); ok = false; }
      else if (data < dateInp.min) { setErr("data", "La data non può essere nel passato."); ok = false; }
      else setErr("data", "");
      if (!orario) { setErr("orario", "Scegli un orario."); ok = false; } else setErr("orario", "");
      return ok ? { nome, persone, data, orario } : null;
    };

    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = validate();
      if (!v) { const f = $(".field--invalid input, .field--invalid select"); if (f) f.focus(); return; }

      // formatta data in gg/mm/aaaa
      const [y, m, d] = v.data.split("-");
      const dataIt = `${d}/${m}/${y}`;
      const msg = D.booking.waTemplateTavolo
        .replace("{nome}", encodeURIComponent(v.nome))
        .replace("{persone}", encodeURIComponent(v.persone))
        .replace("{data}", encodeURIComponent(dataIt))
        .replace("{orario}", encodeURIComponent(v.orario));

      // feedback onesto sul flusso
      const fb = $("#booking-feedback");
      fb.classList.add("show");
      fb.innerHTML = `✓ Ti stiamo aprendo <strong>WhatsApp</strong> — premi invio per confermare la prenotazione.<br>Ti confermeremo il tavolo in chat.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  /* ---------- nav scroll ---------- */
  function initNav() {
    const nav = $(".nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- link dinamici (tel/wa/mail/instagram) ---------- */
  function wireLinks() {
    const b = D.business;
    $$("[data-tel]").forEach(a => a.href = "tel:" + b.phoneHref);
    $$("[data-mail]").forEach(a => a.href = "mailto:" + b.email);
    $$("[data-ig]").forEach(a => a.href = b.instagram);
    $$("[data-fb]").forEach(a => a.href = b.facebook);
    const waInfo = waUrl(D.booking.waTemplateEvento);
    $$("[data-wa]").forEach(a => a.href = waInfo);
    const mapHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.mapQuery);
    $$("[data-map]").forEach(a => a.href = mapHref);
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderStatus();
    renderHours();
    renderFormule();
    renderMenu();
    renderExperience();
    renderGallery();
    renderAbout();
    initBooking();
    initNav();
    wireLinks();
    setInterval(renderStatus, 60000); // aggiorna "aperto ora" ogni minuto
  });
})();
