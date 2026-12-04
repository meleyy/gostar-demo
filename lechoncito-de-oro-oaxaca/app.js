/* Lechoncito de Oro — « Las dos preguntas » · Go Star · vanilla JS */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const WA = "529513264003";
  const params = new URLSearchParams(location.search);

  /* ------------------------------------------------------------------ */
  /*  Idioma                                                            */
  /* ------------------------------------------------------------------ */
  const EN = {
    demo: "Website proposal made by Go Star for Lechoncito de Oro — unofficial preview",
    demoClose: "Close notice",
    pigAlt: "Neon sign shaped like a little pig",
    q1a: "", q1b: "or", q2a: "With", q2b: "or",
    gloss: "Chicharrón: the crispy, golden skin. Pierna: the tender leg meat.",
    rating: "4.5",
    metaA: "on Google · 2,051 reviews · lechón tacos from 8&nbsp;p.m.",
    go: "Build my order",
    ordenT: "La orden",
    ordenSub: "Every answer is a plate. Answer again to add more.",
    miniAria: "Add another plate",
    empty: "No plates yet. Answer the two questions and the first one shows up here.",
    recapT: "Your order", recapNone: "Nothing yet.",
    nameL: "Your name", modeL: "How do you want it?", llevar: "To go", aqui: "To eat here",
    salsaL: "Salsa on the side", salsaW: "the green one is really hot",
    noteL: "Note (optional)", notePh: "No onion, one with extra chicharrón…",
    send: "Send on WhatsApp",
    sendErr: "Answer the two questions first, so we know what to make you.",
    fila: "You'll still queue: show this list to the taquero.",
    hayT: "What we've got",
    haySub: "This is the whole menu. Three ways to eat lechón, and you pick the cut.",
    con: "with", fav: "reviewers' favourite",
    cellHint: "Tap a square to add it to your order.",
    wLechon: "suckling pig.", wChich: "the skin, golden and crispy.", wPierna: "the leg meat, tender.",
    salsasT: "Salsas", sRoja: "Roja especial", sVerde: "Verde", sVerdeW: "properly hot: ask for it on the side", sLimon: "Lime",
    bebT: "To drink", refrescos: "Sodas (refrescos)",
    filaT: "La fila",
    filaLead: "There's always a line. It moves fast: you order, get your number, and pick up at the end.",
    filaSub: "You eat standing on the sidewalk, off a paper plate. Or take it with you.",
    llegar: "Directions",
    filaAlt: "Drawing: a line of people on the sidewalk up to the cart, under the neon pig",
    dicenT: "What they say",
    dicenSub: "on Google, from 2,051 reviews. Four of them:",
    onGoogle: "· on Google",
    tr1: "“So delicious!!! If you're in Oaxaca this has to be a must-stop 10/10”",
    tr2: "“If you come here for tacos, stay… but once you try the tortas and the tostadas with chicharrón, there's no going back”",
    tr3: "“A must in Oaxaca… my favourite was the lechón tostada with chicharrón. Clean, well-organised place.”",
    tr4: "“…I recommend the chicharrón, it gives it that crunchy touch. […] There's always a line but service is fast.”",
    dondeT: "Where & when",
    planoAlt: "Map: the cart is on Calle de los Libres, near Murguía, in central Oaxaca",
    zocalo: "← towards the Zócalo", aprox1: "approximate spot:", aprox2: "check it on Maps",
    d1: "Monday", d2: "Tuesday", d3: "Wednesday", d4: "Thursday", d5: "Friday", d6: "Saturday", d0: "Sunday",
    rest: "Closed",
    horasNote: "Saturday night runs until 3:00 a.m. on Sunday.",
    cAddr: "Address", cTel: "Phone", fb: "Search Lechoncito de Oro",
    foot: "Lechoncito de Oro · lechón tacos, tortas and tostadas · Calle de los Libres, Oaxaca",
    footGs: "Mock-up made by Go Star · unofficial preview",
    barAria: "Quick actions", barOrden: "My order"
  };
  const ES = {}; // se llena con el texto original del HTML

  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (!(k in ES)) ES[k] = el.innerHTML; });
  $$("[data-i18n-aria]").forEach(el => { ES[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
  $$("[data-i18n-ph]").forEach(el => { ES[el.dataset.i18nPh] = el.getAttribute("placeholder"); });
  ES.gloss = "";

  let lang = params.get("lang") || localStorage.getItem("ldo-lang") || "es";
  if (lang !== "en") lang = "es";
  const t = k => (lang === "en" ? EN[k] : ES[k]) ?? ES[k] ?? "";

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", t(el.dataset.i18nPh)));
    $$(".lang [data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $(".ask__gloss").hidden = lang !== "en";
    $$(".said__tr").forEach(p => (p.hidden = lang !== "en"));
    $$(".ask__q .g > span[data-i18n]").forEach(s => (s.hidden = s.innerHTML === ""));
    $$("[data-done]").forEach(d => (d.textContent = ""));
    render();
    paintStatus();
  }
  $$(".lang [data-lang]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; localStorage.setItem("ldo-lang", lang); applyLang();
  }));

  /* ------------------------------------------------------------------ */
  /*  Hora de Oaxaca (America/Mexico_City) y estado del neón            */
  /* ------------------------------------------------------------------ */
  // ?now=2026-12-05T22:00 fuerza la hora local de Oaxaca (para revisar).
  function oaxacaNow() {
    const forced = params.get("now");
    const m = forced && forced.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (m) {
      const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      return { dow: d.getUTCDay(), h: +m[4], min: +m[5], forced: true };
    }
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    const get = ty => parts.find(p => p.type === ty).value;
    const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { dow, h: +get("hour") % 24, min: +get("minute"), forced: false };
  }
  // lun.-sáb. 20:00-03:00 ; la noche que empieza el sábado acaba el domingo a las 03:00.
  function statusAt({ dow, h }) {
    const servesNight = d => d >= 1 && d <= 6;
    if (h >= 20 && servesNight(dow)) return { on: true, night: dow };
    if (h < 3 && servesNight((dow + 6) % 7)) return { on: true, night: (dow + 6) % 7 };
    if (dow === 0) return { on: false, kind: "sunday", day: 0 };
    return { on: false, kind: "today", day: dow };
  }
  window.__lechoncito = { statusAt, oaxacaNow }; // para pruebas

  const STATE_TXT = {
    es: { on: ["Prendido", "· despachamos hasta las 3:00"], today: ["Apagado", "· prendemos hoy a las 20:00"], sunday: ["Domingo descansamos", "· el lunes a las 20:00"] },
    en: { on: ["Lit", "· serving until 3:00 a.m."], today: ["Off", "· we light up today at 8:00 p.m."], sunday: ["Sundays we rest", "· back Monday at 8:00 p.m."] }
  };
  const WARN = {
    es: { today: "Ahorita estamos apagados: tu mensaje lo vemos al abrir a las 20:00.", sunday: "Hoy domingo descansamos: tu mensaje lo vemos el lunes al abrir, a las 20:00." },
    en: { today: "We're closed right now: we'll see your message when we open at 8:00 p.m.", sunday: "We rest on Sundays: we'll see your message on Monday when we open at 8:00 p.m." }
  };
  let current = statusAt(oaxacaNow());
  let firstPaint = true;
  function paintStatus() {
    current = statusAt(oaxacaNow());
    const sign = $("#sign");
    const key = current.on ? "on" : current.kind;
    const [w, rest] = STATE_TXT[lang][key];
    $("[data-state-word]").textContent = w;
    $("[data-state-rest]").textContent = rest;
    const wasOn = sign.classList.contains("is-on");
    sign.classList.toggle("is-on", current.on);
    if (current.on && (firstPaint || !wasOn)) sign.classList.add("flick");
    firstPaint = false;
    // horario: la noche en curso, o el día de hoy
    $$("#horas tr").forEach(tr => {
      const d = +tr.dataset.d;
      const isNow = current.on ? d === current.night : d === current.day;
      tr.classList.toggle("now", isNow);
      tr.classList.toggle("night", isNow && current.on);
    });
    const warn = $("#sendWarn");
    warn.hidden = current.on;
    if (!current.on) warn.textContent = WARN[lang][current.kind];
  }
  setInterval(paintStatus, 60000);

  /* ------------------------------------------------------------------ */
  /*  La orden                                                          */
  /* ------------------------------------------------------------------ */
  const NAMES = {
    es: { taco: ["taco", "tacos"], torta: ["torta", "tortas"], tostada: ["tostada", "tostadas"], chicharron: "con chicharrón", pierna: "con pierna" },
    en: { taco: ["taco", "tacos"], torta: ["torta", "tortas"], tostada: ["tostada", "tostadas"], chicharron: "with chicharrón", pierna: "with pierna" }
  };
  const label = (p, m, q, lg = lang) => `${NAMES[lg][p][q === 1 ? 0 : 1]} ${NAMES[lg][m]}`;

  let items = [];
  try { items = JSON.parse(sessionStorage.getItem("ldo-order") || "[]").filter(i => NAMES.es[i.p] && NAMES.es[i.m] && i.q > 0); } catch (e) { items = []; }
  let lastAdded = null;
  const save = () => sessionStorage.setItem("ldo-order", JSON.stringify(items));

  function add(p, m, n = 1) {
    const it = items.find(i => i.p === p && i.m === m);
    if (it) it.q += n; else items.push({ p, m, q: n });
    lastAdded = `${p}|${m}`;
    save(); render();
    const q = items.find(i => i.p === p && i.m === m).q;
    return q;
  }
  function setQty(p, m, q) {
    const it = items.find(i => i.p === p && i.m === m);
    if (!it) return;
    it.q = q;
    if (it.q <= 0) items = items.filter(i => i !== it);
    lastAdded = null;
    save(); render();
  }
  const count = () => items.reduce((s, i) => s + i.q, 0);

  /* --- dibujo del plato de papel, visto desde arriba --- */
  function rim() {
    // borde ondulado del plato de papel
    const N = 44, R = 57, r = 54.6, cx = 60, cy = 60;
    let d = "";
    for (let i = 0; i <= N; i++) {
      const a0 = (i / N) * Math.PI * 2, a1 = ((i + 0.5) / N) * Math.PI * 2;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      d += (i === 0 ? `M${x0.toFixed(2)} ${y0.toFixed(2)}` : ` L${x0.toFixed(2)} ${y0.toFixed(2)}`) + (i < N ? ` L${x1.toFixed(2)} ${y1.toFixed(2)}` : "");
    }
    let flutes = "";
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      flutes += `M${(60 + 44.5 * Math.cos(a)).toFixed(2)} ${(60 + 44.5 * Math.sin(a)).toFixed(2)} L${(60 + 53 * Math.cos(a)).toFixed(2)} ${(60 + 53 * Math.sin(a)).toFixed(2)} `;
    }
    return `<path d="${d} Z" fill="#F3EFE6" stroke="#d9d1c2" stroke-width=".6"/>
      <path d="${flutes}" stroke="#e1d9ca" stroke-width=".9"/>
      <circle cx="60" cy="60" r="44" fill="#F6F2EA" stroke="#ddd5c6" stroke-width="1"/>
      <circle cx="60" cy="61.2" r="43" fill="none" stroke="#e9e3d7" stroke-width="1.4"/>`;
  }
  // relleno: chicharrón (trozos dorados) o pierna (hebras rosadas)
  function meat(m, x, y, w, seed) {
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    let g = "";
    if (m === "chicharron") {
      for (let i = 0; i < 9; i++) {
        const cx = x + rnd() * w, cy = y + (rnd() - .5) * 9, k = 3.2 + rnd() * 2.6, a = rnd() * 180;
        g += `<path transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${a.toFixed(0)})" d="M${-k} ${-k * .4} L${-k * .2} ${-k * .9} L${k} ${-k * .3} L${k * .7} ${k * .7} L${-k * .5} ${k * .8} Z" fill="${i % 3 ? "#C9852A" : "#B36F1E"}" stroke="#8f5414" stroke-width=".5"/>
              <path transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${a.toFixed(0)})" d="M${-k * .5} ${-k * .2} L${k * .4} ${-k * .35}" stroke="#F2CB7A" stroke-width="1" stroke-linecap="round"/>`;
      }
    } else {
      for (let i = 0; i < 12; i++) {
        const cx = x + rnd() * w, cy = y + (rnd() - .5) * 9, l = 5 + rnd() * 5, a = rnd() * 180;
        g += `<path transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${a.toFixed(0)})" d="M${-l / 2} 0 q${l / 4} ${-2} ${l / 2} 0 t${l / 2} 0" fill="none" stroke="${i % 3 ? "#C2675E" : "#DB8F84"}" stroke-width="${(2.2 + rnd()).toFixed(1)}" stroke-linecap="round"/>`;
      }
    }
    return g;
  }
  const spots = (pts, c) => pts.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`).join("");
  function product(p, m) {
    if (p === "taco") {
      return `<g transform="rotate(-14 58 58)">
        <path d="M24 52 A34 34 0 0 0 92 52 Z" fill="#EBD198" stroke="#cfae6c" stroke-width="1"/>
        ${spots([[44, 70, 2.4, 1.6], [62, 78, 2, 1.4], [74, 66, 2.6, 1.8], [54, 62, 1.6, 1.2], [80, 58, 1.4, 1]], "#c79b57")}
        ${meat(m, 27, 51, 62, p.length * 7 + m.length)}
        <path d="M24 52 Q58 47 92 52" fill="none" stroke="#e2c27f" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>
      </g>`;
    }
    if (p === "torta") {
      return `<g transform="rotate(-10 58 58)">
        <ellipse cx="58" cy="60" rx="33" ry="24" fill="${m === "chicharron" ? "#C9852A" : "#C46A60"}"/>
        ${meat(m, 26, 74, 64, 11 + m.length)}
        <ellipse cx="58" cy="57" rx="31" ry="22" fill="#D59A52" stroke="#b47a37" stroke-width="1"/>
        <ellipse cx="55" cy="52" rx="22" ry="12" fill="#E3B16B" opacity=".7"/>
        <path d="M44 42 Q47 57 44 72 M58 38 Q61 57 58 77 M72 42 Q75 57 72 72" fill="none" stroke="#a96f30" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M45 44 Q47 50 46 56 M59 41 Q61 48 60 54" fill="none" stroke="#f0cf95" stroke-width="1" stroke-linecap="round" opacity=".8"/>
      </g>`;
    }
    return `<g>
      <circle cx="58" cy="58" r="31" fill="#E4B45A" stroke="#bf8c38" stroke-width="1.4"/>
      <circle cx="58" cy="58" r="27.5" fill="none" stroke="#efc977" stroke-width="1" opacity=".8"/>
      ${spots([[38, 50, 2.2, 1.5], [76, 46, 2, 1.4], [72, 76, 2.4, 1.6], [42, 74, 1.8, 1.2], [60, 34, 1.6, 1.1]], "#c08a3c")}
      ${meat(m, 40, 58, 36, 5 + m.length)}
      ${meat(m, 44, 52, 28, 17 + m.length)}
      ${meat(m, 44, 65, 26, 29 + m.length)}
    </g>`;
  }
  const lime = `<g transform="translate(86 86) rotate(20)">
      <path d="M0 0 L17 0 A17 17 0 0 1 8.5 14.7 Z" fill="#D5E39A"/>
      <path d="M17 0 A17 17 0 0 1 8.5 14.7" fill="none" stroke="#6DA33A" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M2 .8 L13.5 1.2 M2 1.6 L11.5 7 M1.6 2.4 L7 11.4" stroke="#f1f6d2" stroke-width=".9" stroke-linecap="round"/>
    </g>`;
  const salsa = `<g><circle cx="30" cy="88" r="8" fill="#3F6B2A"/><circle cx="30" cy="88" r="8" fill="none" stroke="#2f5220" stroke-width="1"/><ellipse cx="27.5" cy="85.5" rx="2.4" ry="1.5" fill="#7da35c" opacity=".9"/></g>`;
  const plateSVG = (p, m) => `<svg viewBox="0 0 120 120" aria-hidden="true">${rim()}${product(p, m)}${lime}${salsa}</svg>`;
  $("#emptyPlate").innerHTML = `<svg viewBox="0 0 120 120">${rim()}<g transform="translate(-14 -16)">${lime}</g></svg>`;

  /* --- render --- */
  function render() {
    const ul = $("#plates");
    ul.innerHTML = items.map(i => {
      const k = `${i.p}|${i.m}`;
      return `<li class="plate${k === lastAdded ? " is-new" : ""}" data-k="${k}">
        ${plateSVG(i.p, i.m)}
        <p class="plate__l"><b>${i.q}</b>${label(i.p, i.m, i.q)}</p>
        <div class="qty" role="group" aria-label="${label(i.p, i.m, 2)}">
          <button type="button" data-d="-1" aria-label="${lang === "en" ? "One less" : "Uno menos"}">−</button>
          <span aria-live="polite">${i.q}</span>
          <button type="button" data-d="1" aria-label="${lang === "en" ? "One more" : "Uno más"}">+</button>
        </div>
      </li>`;
    }).join("");
    lastAdded = null;
    $("#platesEmpty").hidden = items.length > 0;
    $("#recap").innerHTML = items.map(i => `<li><b>${i.q}</b><span>${label(i.p, i.m, i.q)}</span></li>`).join("");
    $("#recapNone").hidden = items.length > 0;
    $("#barN").textContent = `(${count()})`;
    $$(".cell").forEach(c => {
      const [p, m] = c.dataset.add.split("|");
      const it = items.find(i => i.p === p && i.m === m);
      c.classList.toggle("has", !!it);
      c.querySelector(".cell__q").textContent = it ? (lang === "en" ? `${it.q} in your order` : `${it.q} en tu orden`) : "";
      c.setAttribute("aria-label", `${lang === "en" ? "Add" : "Agregar"} ${label(p, m, 1)}${it ? ` (${it.q})` : ""}`);
    });
    updateLinks();
  }
  $("#plates").addEventListener("click", e => {
    const b = e.target.closest("button[data-d]"); if (!b) return;
    const [p, m] = b.closest(".plate").dataset.k.split("|");
    const it = items.find(i => i.p === p && i.m === m);
    setQty(p, m, it.q + +b.dataset.d);
  });
  $$(".cell").forEach(c => c.addEventListener("click", () => {
    const [p, m] = c.dataset.add.split("|"); add(p, m);
  }));

  /* --- las dos preguntas (héroe y mini) --- */
  $$("[data-picker]").forEach(box => {
    const sel = { p: null, m: null };
    const done = $("[data-done]", box);
    let timer;
    const paint = () => $$("[data-q]", box).forEach(q => $$("button[data-v]", q).forEach(b => b.setAttribute("aria-pressed", String(sel[q.dataset.q] === b.dataset.v))));
    paint();
    box.addEventListener("click", e => {
      const b = e.target.closest("button[data-v]"); if (!b) return;
      const q = b.closest("[data-q]").dataset.q;
      clearTimeout(timer);
      sel[q] = sel[q] === b.dataset.v ? null : b.dataset.v;
      paint();
      if (sel.p && sel.m) {
        const n = add(sel.p, sel.m);
        const name = label(sel.p, sel.m, 1);
        const link = box.dataset.picker === "hero" ? ` <a href="#orden">${lang === "en" ? "See my order" : "Ver mi orden"} (${count()})</a>` : "";
        done.innerHTML = (lang === "en" ? `On a plate: ${name}${n > 1 ? ` (×${n})` : ""}.` : `Al plato: ${n > 1 ? (sel.p === "taco" ? "otro " : "otra ") : "1 "}${name}${n > 1 ? ` (ya van ${n})` : ""}.`) + link;
        timer = setTimeout(() => { sel.p = sel.m = null; paint(); }, 900);
      } else {
        done.textContent = sel.p || sel.m
          ? (lang === "en" ? (sel.p ? "Now: chicharrón or pierna?" : "Now: taco, torta or tostada?") : (sel.p ? "Ahora: ¿con chicharrón o con pierna?" : "Ahora: ¿taco, torta o tostada?"))
          : "";
      }
    });
  });

  /* --- formulario y WhatsApp --- */
  const form = $("#orderForm");
  function message() {
    const fd = new FormData(form);
    const lines = ["Hola, quiero pedir:"];
    items.forEach(i => lines.push(`- ${i.q} ${label(i.p, i.m, i.q, "es")}`));
    lines.push(fd.get("mode") === "aqui" ? "Para comer aquí." : "Para llevar.");
    if (fd.get("salsa")) lines.push("Salsa aparte, por favor.");
    const note = (fd.get("note") || "").trim();
    if (note) lines.push(`Nota: ${note}`);
    const name = (fd.get("name") || "").trim();
    if (name) lines.push(`Nombre: ${name}`);
    lines.push("¿Me confirman el total?");
    if (lang === "en") lines.push("(cliente habla inglés)");
    return lines.join("\n");
  }
  function updateLinks() {
    const href = items.length ? `https://wa.me/${WA}?text=${encodeURIComponent(message())}` : `https://wa.me/${WA}?text=${encodeURIComponent("Hola" + (lang === "en" ? " (cliente habla inglés)" : ""))}`;
    $("#send").href = href;
    $("#barWa").href = href;
    $$("[data-wa]").forEach(a => (a.href = `https://wa.me/${WA}`));
    if (items.length) $("#sendErr").hidden = true;
  }
  form.addEventListener("input", updateLinks);
  form.addEventListener("change", updateLinks);
  form.addEventListener("submit", e => e.preventDefault());
  $("#send").addEventListener("click", e => {
    if (!items.length) {
      e.preventDefault();
      $("#sendErr").hidden = false;
      const first = $('.mini button[data-v]');
      first && first.focus({ preventScroll: true });
      $(".mini").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    }
  });

  /* --- bandeau démo --- */
  if (sessionStorage.getItem("ldo-demo") === "x") $("#demo").hidden = true;
  $("#demoClose").addEventListener("click", () => { $("#demo").hidden = true; sessionStorage.setItem("ldo-demo", "x"); });

  applyLang();
})();
