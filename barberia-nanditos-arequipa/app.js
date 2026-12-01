/* Barbería Nanditos — poste, lámina y cita por WhatsApp */
(() => {
  "use strict";
  const WA = "51958876270";
  const TZ = "America/Lima";
  // 0 = domingo … 6 = sábado ; horario Google Maps (01/12/2026)
  const HOURS = { 0: [10, 14], 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [9, 17], 5: [10, 20], 6: [9, 20] };

  const SERVICES = [
    { id: "corte", es: ["Corte de cabello", "Para hombres y mujeres. Usted muestra o explica lo que quiere."], en: ["Haircut", "For men and women. Show or tell him what you want."] },
    { id: "tijera", es: ["Corte a tijera", "Corte trabajado con tijera."], en: ["Scissor cut", "A cut done with scissors."] },
    { id: "degradado", es: ["Degradado / fade", "Desvanecido, trabajado con precisión."], en: ["Fade", "A fade, worked precisely."] },
    { id: "barba", es: ["Barba", "Arreglo de barba y bigote."], en: ["Beard", "Beard and moustache tidy-up."] },
    { id: "cortebarba", es: ["Corte + barba", "Corte y barba en la misma visita."], en: ["Cut + beard", "Cut and beard in the same visit."] },
    { id: "ondulado", es: ["Ondulado", "Ondulación / permanente para varones."], en: ["Perm", "Waves and perms for men."] },
    { id: "mascarilla", es: ["Mascarilla facial", "Mascarilla para el rostro."], en: ["Face mask", "A mask for the face."] }
  ];

  const REVIEWS = [
    { who: "Sergio C.", when: { es: "hace un mes", en: "a month ago" }, lang: "es", text: "Una de las mejores barberías a la que he asistido en mi vida. … Si quieren un lugar para cortarse con tijeras, este sitio es ideal. … Fernando me dejó tal cual quise en la foto de referencia." },
    { who: "Adam Z.", when: { es: "hace 11 meses", en: "11 months ago" }, lang: "es", text: "Fernando me dio un corte muy bien! Él es muy considerado y tomó fotos de mis fotos de referencia a referirse luego. Es muy amable…",
      en: "Fernando gave me a great cut! He was super thoughtful in making sure he knew what I wanted, and took pictures of my reference photos to look back at." },
    { who: "Emilien M.", when: { es: "hace un año", en: "a year ago" }, lang: "es", text: "¡Muchísimas gracias a Fernando por el corte! … Es muy atento y sabe cómo recibir a los turistas, incluso cuando no hablan muy bien español como yo." },
    { who: "Niklas B.", when: { es: "hace un año", en: "a year ago" }, lang: "es", text: "Estoy muy feliz con mi nuevo corte. Se nota que el barber Fernando tiene mucha experiencia porque trabaja muy precisamente. Muchas gracias!" },
    { who: "Quentin G.", when: { es: "hace 2 meses", en: "2 months ago" }, lang: "fr", text: "Merci à Fernando! Je suis venu sans réservation, pas d’attente, une coupe parfaite pour continuer mon voyage." }
  ];

  const T = {
    es: {
      skip: "Ir a la lámina de cortes", demo: "Propuesta de sitio web hecha por Go Star para Barbería Nanditos — vista previa no oficial", demoClose: "Cerrar aviso",
      miCita: "Mi cita", kicker: "Reserve su cita", trade: "Barbería", motto: "Todos los estilos",
      ratingA: "en Google", ratingB: "reseñas", cta: "Reservar por WhatsApp",
      laminaEyebrow: "La lámina", laminaTitle: "Marque lo que quiere. Se suma a su cita.",
      laminaNote: "Como la lámina de cortes del salón: un número por servicio. Los precios se ven en el local.",
      fotoLabel: "Traigo mi foto de referencia", fotoHint: "Nando trabaja a partir de su foto: la mira, le toma una foto y corta hasta dejarlo como en ella.",
      spa: "También spa y uñas · pregunte por WhatsApp", close: "Cerrar", empty: "Aún no marca nada. Toque un número de la lámina.",
      modeLegend: "Tipo de visita", conCita: "Con cita", sinCita: "Paso sin cita", dia: "Día", hora: "Hora", personas: "Personas", nombre: "Su nombre",
      opcional: "Opcional", minus: "Una persona menos", plus: "Una persona más", preview: "Mensaje que se enviará", send: "Enviar por WhatsApp",
      fine: "Se abre WhatsApp con el mensaje listo. Nando confirma la hora.",
      photoAlt: "Sillón de barbero negro frente a un espejo, pared de ladrillo",
      sillonEyebrow: "El sillón", sillonTitle: "Un sillón, un barbero, su foto.",
      t1: "Traiga la foto del corte que quiere. Nando la mira, le pregunta y corta hasta dejarlo como en ella.",
      t2: "Mucho trabajo a tijera y al detalle, sin apuro: el degradado se hace con calma.",
      t3: "Si no habla español, no importa: explica, traduce y se asegura de entender lo que usted quiere.",
      dicenEyebrow: "Lo que dicen", dicenTitle: "en Google, sobre 303 reseñas", allReviews: "Leer todas las reseñas en Google Maps",
      ticket: "Turno", mapNote: "Esquema sin escala. Para la ruta exacta, abra Google Maps.", entradaEyebrow: "Cómo encontrar la entrada",
      m1: "Busque la pared blanca sobre la calle empedrada.",
      m2: "La entrada es la cortina metálica color óxido, con una puerta pequeña.",
      m3: "A la derecha de la cortina, el afiche amarillo con «NANDITO'S» y fotos de cortes.",
      llegar: "Cómo llegar", llamar: "Llamar · 958 876 270", llamarShort: "Llamar", horario: "Horario", horarioCap: "Horario de atención, hora de Arequipa",
      tz: "Hora de Arequipa (Perú).", today: "hoy", closedDay: "Cerrado",
      footA: "Barbería · Cercado, Arequipa", footDemo: "Vista previa no oficial preparada por Go Star. Foto: Unsplash.", barAria: "Acciones rápidas",
      days: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
      months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      todayW: "Hoy", tomorrowW: "Mañana",
      openA: "El poste gira", openB: (c) => `abierto hasta las ${c}`,
      closedA: "El poste está quieto", closedToday: (o) => `abrimos hoy a las ${o}`, closedTomorrow: (o) => `abrimos mañana a las ${o}`,
      noSlots: "Sin horas hoy", remove: "Quitar"
    },
    en: {
      skip: "Skip to the cuts chart", demo: "Website proposal made by Go Star for Barbería Nanditos — unofficial preview", demoClose: "Close notice",
      miCita: "My booking", kicker: "Book your visit", trade: "Barber shop", motto: "Every style",
      ratingA: "on Google", ratingB: "reviews", cta: "Book on WhatsApp",
      laminaEyebrow: "The chart", laminaTitle: "Tick what you want. It goes into your booking.",
      laminaNote: "Like the cuts chart on the shop wall: one number per service. Prices are shown in the shop.",
      fotoLabel: "I'm bringing a reference photo", fotoHint: "Nando works from your photo: he looks at it, takes a picture of it and cuts until you look like it.",
      spa: "Also spa and nails · ask on WhatsApp", close: "Close", empty: "Nothing ticked yet. Tap a number on the chart.",
      modeLegend: "Type of visit", conCita: "Booked", sinCita: "Walk-in", dia: "Day", hora: "Time", personas: "People", nombre: "Your name",
      opcional: "Optional", minus: "One person fewer", plus: "One person more", preview: "Message to be sent", send: "Send on WhatsApp",
      fine: "WhatsApp opens with the message ready, in Spanish. Nando confirms the time.",
      photoAlt: "Black barber chair in front of a mirror, brick wall",
      sillonEyebrow: "The chair", sillonTitle: "One chair, one barber, your photo.",
      t1: "Bring a photo of the cut you want. Nando looks at it, asks questions and cuts until you look like it.",
      t2: "Plenty of scissor work and detail, never rushed: the fade is done calmly.",
      t3: "No Spanish? No problem: he explains, translates and makes sure he understands what you want.",
      dicenEyebrow: "What people say", dicenTitle: "on Google, from 303 reviews", allReviews: "Read every review on Google Maps",
      ticket: "Ticket", mapNote: "Not to scale. For the exact route, open Google Maps.", entradaEyebrow: "How to find the door",
      m1: "Look for the white wall on the cobbled street.",
      m2: "The entrance is the rust-coloured metal shutter with a small door in it.",
      m3: "To the right of the shutter, the yellow poster saying “NANDITO'S” with photos of cuts.",
      llegar: "Directions", llamar: "Call · +51 958 876 270", llamarShort: "Call", horario: "Opening hours", horarioCap: "Opening hours, Arequipa time",
      tz: "Arequipa time (Peru).", today: "today", closedDay: "Closed",
      footA: "Barber shop · Cercado, Arequipa", footDemo: "Unofficial preview prepared by Go Star. Photo: Unsplash.", barAria: "Quick actions",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      todayW: "Today", tomorrowW: "Tomorrow",
      openA: "The pole is turning", openB: (c) => `open until ${c}`,
      closedA: "The pole is still", closedToday: (o) => `we open today at ${o}`, closedTomorrow: (o) => `we open tomorrow at ${o}`,
      noSlots: "No times left today", remove: "Remove"
    }
  };
  // jours en espagnol pour le message (toujours en espagnol)
  const ES = T.es;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = "es";
  try { const l = localStorage.getItem("nanditos-lang"); if (l === "en" || l === "es") lang = l; } catch (e) {}

  const state = { picked: [], foto: false, mode: "cita", ppl: 1 };

  /* ---------- heure de Lima (?t=AAAA-MM-JJTHH:MM pour simuler) ---------- */
  function limaNow() {
    const q = new URLSearchParams(location.search).get("t");
    if (q && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(q)) {
      const [d, t] = q.split("T"); const [Y, M, D] = d.split("-").map(Number); const [h, m] = t.split(":").map(Number);
      return { Y, M, D, h, m, dow: new Date(Date.UTC(Y, M - 1, D)).getUTCDay() };
    }
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).map((x) => [x.type, x.value]));
    const Y = +p.year, M = +p.month, D = +p.day;
    return { Y, M, D, h: +p.hour % 24, m: +p.minute, dow: new Date(Date.UTC(Y, M - 1, D)).getUTCDay() };
  }
  const hh = (h) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;
  const fmtH = (h) => `${String(h).padStart(2, "0")}:00`;

  function status(n) {
    const [o, c] = HOURS[n.dow]; const now = n.h + n.m / 60;
    if (now >= o && now < c) return { open: true, close: fmtH(c) };
    if (now < o) return { open: false, today: true, at: fmtH(o) };
    return { open: false, today: false, at: fmtH(HOURS[(n.dow + 1) % 7][0]) };
  }

  function renderStatus() {
    const n = limaNow(); const s = status(n); const t = T[lang];
    document.body.classList.toggle("is-closed", !s.open);
    $("#statusA").textContent = s.open ? t.openA : t.closedA;
    $("#statusB").textContent = s.open ? t.openB(s.close) : (s.today ? t.closedToday(s.at) : t.closedTomorrow(s.at));
    // tableau horaires
    const order = [1, 2, 3, 4, 5, 6, 0];
    $("#hours tbody").innerHTML = order.map((d) => {
      const [o, c] = HOURS[d];
      return `<tr${d === n.dow ? ` class="today"` : ""}><th scope="row"${d === n.dow ? ` data-today="${t.today}"` : ""}>${t.days[d]}</th><td>${fmtH(o)} – ${fmtH(c)}</td></tr>`;
    }).join("");
  }

  /* ---------- lámina ---------- */
  const tick = `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  const fotoEl = document.getElementById("foto");
  function renderGrid() {
    $("#grid").innerHTML = SERVICES.map((s, i) => {
      const [name, desc] = s[lang]; const on = state.picked.includes(s.id);
      return `<li><button type="button" class="cell" data-id="${s.id}" aria-pressed="${on}">
        <span class="cell__n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="cell__tick" aria-hidden="true">${tick}</span>
        <span class="cell__name">${name}</span><span class="cell__desc">${desc}</span></button></li>`;
    }).join("") + `<li class="grid__foto"></li>`;
    $("#grid .grid__foto").appendChild(fotoEl);
  }
  $("#grid").addEventListener("click", (e) => {
    const b = e.target.closest(".cell"); if (!b) return;
    const id = b.dataset.id; const i = state.picked.indexOf(id);
    if (i < 0) state.picked.push(id); else state.picked.splice(i, 1);
    b.setAttribute("aria-pressed", String(i < 0));
    renderCita();
  });

  const fotoSw = $("#fotoSwitch");
  fotoSw.addEventListener("click", () => { state.foto = !state.foto; fotoSw.setAttribute("aria-checked", String(state.foto)); renderCita(); });

  /* ---------- mi cita ---------- */
  const fDay = $("#fDay"), fHour = $("#fHour"), fName = $("#fName");
  function days() {
    const n = limaNow(); const out = [];
    for (let k = 0; k < 7; k++) {
      const d = new Date(Date.UTC(n.Y, n.M - 1, n.D + k));
      const dow = d.getUTCDay(); const slots = slotsFor(dow, k === 0 ? n.h + n.m / 60 : -1);
      out.push({ k, dow, d: d.getUTCDate(), mo: d.getUTCMonth(), slots });
    }
    return out;
  }
  function slotsFor(dow, nowH) {
    const [o, c] = HOURS[dow]; const out = [];
    for (let h = o; h <= c - 0.5; h += 0.5) out.push({ h, past: nowH >= 0 && h <= nowH });
    return out;
  }
  function dayLabel(x, t) {
    const pre = x.k === 0 ? t.todayW + " · " : x.k === 1 ? t.tomorrowW + " · " : "";
    const d3 = t.days[x.dow].slice(0, 3), m3 = t.months[x.mo].slice(0, 3);
    return lang === "en" ? `${pre}${d3} ${m3} ${x.d}` : `${pre}${d3.toLowerCase()} ${x.d} ${m3}`;
  }
  function fillDays() {
    const t = T[lang]; const prev = fDay.value; const list = days();
    fDay.innerHTML = list.map((x) => {
      const none = x.slots.every((s) => s.past);
      return `<option value="${x.k}"${none && state.mode === "cita" ? " disabled" : ""}>${dayLabel(x, t)}${none && state.mode === "cita" ? " — " + t.noSlots.toLowerCase() : ""}</option>`;
    }).join("");
    const firstOk = $$("option:not([disabled])", fDay)[0];
    fDay.value = prev && !$(`option[value="${prev}"]`, fDay)?.disabled ? prev : (firstOk ? firstOk.value : "0");
    fillHours();
  }
  function fillHours() {
    const x = days()[+fDay.value || 0]; const prev = fHour.value;
    fHour.innerHTML = x.slots.map((s) => `<option value="${s.h}"${s.past ? " disabled" : ""}>${hh(s.h)}</option>`).join("");
    const ok = x.slots.filter((s) => !s.past).map((s) => String(s.h));
    fHour.value = ok.includes(prev) ? prev : (ok[0] || "");
  }
  fDay.addEventListener("change", () => { fillHours(); renderCita(); });
  fHour.addEventListener("change", renderCita);
  fName.addEventListener("input", renderCita);
  $$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => {
    state.mode = r.value; $(".js-hour").hidden = state.mode === "sin"; fillDays(); renderCita();
  }));
  $("#pplMinus").addEventListener("click", () => { state.ppl = Math.max(1, state.ppl - 1); renderCita(); });
  $("#pplPlus").addEventListener("click", () => { state.ppl = Math.min(4, state.ppl + 1); renderCita(); });

  function message() {
    const names = state.picked.map((id) => SERVICES.find((s) => s.id === id).es[0]);
    const x = days()[+fDay.value || 0];
    const lines = [];
    if (state.mode === "cita") {
      lines.push("Hola Nando, quisiera reservar una cita en Barbería Nanditos.");
      lines.push(`Servicio: ${names.length ? names.join(", ") : "por definir"}`);
      lines.push(`Día: ${dayLabelES(x)}`);
      if (fHour.value !== "") lines.push(`Hora: ${hh(+fHour.value)}`);
    } else {
      lines.push(`Hola Nando, quisiera pasar sin cita ${x.k === 0 ? "hoy" : "el " + dayLabelES(x)}. ¿Tiene espacio?`);
      lines.push(`Servicio: ${names.length ? names.join(", ") : "por definir"}`);
    }
    lines.push(`Personas: ${state.ppl}`);
    const nm = fName.value.trim(); if (nm) lines.push(`Nombre: ${nm}`);
    if (state.foto) lines.push("Le envío una foto de referencia por aquí.");
    if (lang === "en") lines.push("(Cliente habla inglés)");
    lines.push("¡Gracias!");
    return lines.join("\n");
  }
  function dayLabelES(x) { return `${ES.days[x.dow].toLowerCase()} ${x.d} de ${ES.months[x.mo]}`; }

  function renderCita() {
    const t = T[lang];
    $$(".js-count").forEach((el) => (el.textContent = state.picked.length));
    $(".top__cita").classList.toggle("has", state.picked.length > 0);
    $("#citaList").innerHTML = state.picked.map((id) => {
      const i = SERVICES.findIndex((s) => s.id === id);
      return `<li><span class="n">${String(i + 1).padStart(2, "0")}</span>${SERVICES[i][lang][0]}<button type="button" class="x" data-rm="${id}" aria-label="${t.remove}: ${SERVICES[i][lang][0]}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8m0-8l-8 8" stroke="currentColor" stroke-width="1.6"/></svg></button></li>`;
    }).join("");
    $("#citaEmpty").hidden = state.picked.length > 0;
    $("#fPpl").textContent = state.ppl;
    const msg = message();
    $("#preview").textContent = msg;
    $("#sendWa").href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }
  $("#citaList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    state.picked = state.picked.filter((id) => id !== b.dataset.rm);
    const cell = $(`.cell[data-id="${b.dataset.rm}"]`); if (cell) cell.setAttribute("aria-pressed", "false");
    renderCita();
  });

  /* bouton rapide du panneau : message court */
  function quickLinks() {
    const msg = lang === "en" ? "Hola Nando, quisiera reservar una cita. (Cliente habla inglés)" : "Hola Nando, quisiera reservar una cita.";
    $$(".js-wa-quick").forEach((a) => (a.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`));
  }

  /* tiroir mobile */
  const mq = matchMedia("(max-width: 760px)");
  const cita = $("#cita"), scrim = $("#scrim");
  let lastFocus = null;
  function openCita() {
    if (!mq.matches) { $("#lamina").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    lastFocus = document.activeElement;
    cita.classList.add("open"); scrim.hidden = false; document.body.style.overflow = "hidden";
    setTimeout(() => $("#citaClose").focus(), 60);
  }
  function closeCita() {
    cita.classList.remove("open"); scrim.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-cita]").forEach((b) => b.addEventListener("click", openCita));
  $("#citaClose").addEventListener("click", closeCita);
  scrim.addEventListener("click", closeCita);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cita.classList.contains("open")) closeCita(); });
  mq.addEventListener("change", () => { if (!mq.matches) closeCita(); });

  /* avis */
  function renderTickets() {
    const t = T[lang];
    $("#tickets").innerHTML = REVIEWS.map((r, i) => {
      const txt = lang === "en" && r.en ? r.en : r.text; const l = lang === "en" && r.en ? "en" : r.lang;
      return `<li class="ticket reveal"><figure>
        <p class="ticket__no"><span>${t.ticket}</span><b><small>N.º</small>${String(i + 1).padStart(2, "0")}</b></p>
        <blockquote lang="${l}">${txt}</blockquote>
        <figcaption>${r.who}<span>${r.when[lang]} · 5/5</span></figcaption></figure></li>`;
    }).join("");
    observe();
  }

  /* i18n */
  function applyLang() {
    const t = T[lang];
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { const v = t[el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.i18nAria]));
    $$("[data-i18n-ph]").forEach((el) => el.setAttribute("placeholder", t[el.dataset.i18nPh]));
    $$("[data-i18n-alt]").forEach((el) => el.setAttribute("alt", t[el.dataset.i18nAlt]));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    renderStatus(); renderGrid(); fillDays(); renderCita(); renderTickets(); quickLinks();
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang; try { localStorage.setItem("nanditos-lang", lang); } catch (e) {}
    applyLang();
  }));

  /* bandeau démo */
  const demo = $("#demo");
  try { if (sessionStorage.getItem("nanditos-demo") === "0") demo.hidden = true; } catch (e) {}
  $("#demoClose").addEventListener("click", () => { demo.hidden = true; try { sessionStorage.setItem("nanditos-demo", "0"); } catch (e) {} setDemoH(); });
  function setDemoH() { document.documentElement.style.setProperty("--demo-h", (demo.hidden ? 0 : demo.offsetHeight) + "px"); }

  /* reveal */
  let io = null;
  function observe() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  applyLang(); setDemoH();
  addEventListener("resize", setDemoH);
  setInterval(renderStatus, 60000);
})();
