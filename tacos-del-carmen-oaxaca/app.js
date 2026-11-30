/* Tacos del Carmen — maquette Go Star. Vanilla, sans build. */
(function () {
  "use strict";

  var TZ = "America/Mexico_City";            // Oaxaca suit l'heure du centre, sans heure d'été
  var WA = "529513615244";
  var OPEN_DAYS = [1, 2, 4, 5, 6];           // lun, mar, jeu, ven, sam (0 = dimanche)
  var OPEN = 7 * 60 + 30, CLOSE = 14 * 60;   // 7:30 → 14:00
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var SVGNS = "http://www.w3.org/2000/svg";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Textes ---------- */
  var T = {
    es: {
      skip: "Ir a «Arma tu orden»",
      demo: "Propuesta de sitio web hecha por Go Star para Tacos del Carmen — vista previa no oficial",
      demoShort: "Propuesta de Go Star · vista previa no oficial",
      demoClose: "Cerrar el aviso",
      addr1: "Jesús Carranza 110, esq. García Vigil", addr2: "frente al Carmen Alto",
      fact1: "Tortillas hechas a mano, al momento, sobre comal de barro y brasas de encino.",
      fact2: "Receta de la familia, casi 50 años en la misma esquina.",
      fact3: "4,5 en Google · 817 reseñas",
      goOrder: "Arma tu orden",
      orderT: "Arma tu orden",
      orderHint: "Toca una tortilla y la ponemos en el comal. Aquí no hay precios: te confirman el total por WhatsApp.",
      paperT: "Tu orden", empty: "Todavía nada. Toca una tortilla.",
      fName: "Tu nombre", fMode: "¿Cómo lo quieres?", mLlevar: "Para llevar", mAqui: "Para comer aquí",
      fNote: "Nota", fNotePh: "Sin cebolla, paso a las 9:00…",
      send: "Mandar por WhatsApp", small: "También puedes enseñar esta lista en el puesto.",
      closedNote: "Ahora está cerrado: tu mensaje se lee cuando abran, a las 7:30.",
      add: "Añadir", remove: "Quitar uno", onComal: "en el comal",
      menuT: "Qué hay",
      menuLead: "La carta es corta y cambia poco. Si algo se acaba, se acabó: mejor temprano.",
      salsaR: "salsa roja", salsaV: "salsa verde", salsaT: "en el mostrador",
      img1Alt: "Mujer cocinando sobre un comal de barro puesto en un fogón de leña",
      img1Cap: "Comal sobre fuego de leña. Foto ilustrativa, no es el puesto.",
      img2Alt: "Tortillas de maíz apiladas sobre una servilleta",
      img2Cap: "Tortillas de maíz. Foto ilustrativa.",
      img3Alt: "Dos quesadillas de masa de maíz en un plato blanco",
      img3Cap: "Quesadillas de masa. Foto ilustrativa.",
      cornerT: "La esquina",
      cornerLead: "Jesús Carranza 110, en la esquina con García Vigil, frente al templo del Carmen Alto. Busca el toldo blanco y el humo del comal. Se come de pie.",
      ojoT: "Ojo:", ojo: "el puesto de empanadas de al lado abre en la tarde; nosotros, en la mañana.",
      howTo: "Cómo llegar",
      mapT: "Esquema de la esquina Jesús Carranza y García Vigil, con el templo del Carmen Alto y el puesto",
      mapChurch: "Carmen Alto", mapUs1: "Tacos del Carmen", mapUs2: "n.º 110 · mañanas", mapOther1: "Empanadas, n.º 102", mapOther2: "por la tarde",
      mapNote: "esquema, no a escala",
      hoursT: "Horario", hoursCap: "Horario por día",
      hoursNote: "Cuando se acaba todo, cierran aunque no sean las 14:00. Para el chicharrón, llega temprano.",
      closed: "Cerrado", today: "hoy",
      days: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
      dicenT: "Lo que dicen", score: "4,5", scoreOf: "de 5 en Google · 817 reseñas",
      footDemo: "Propuesta no oficial hecha por Go Star. Fotos ilustrativas de Unsplash; no son del puesto.",
      barAria: "Acciones", barOrder: "Tu orden",
      st: {
        open: "Abierto · hasta las 14:00",
        before: "Abrimos hoy a las 7:30",
        after: "Ya cerramos · {next} desde las 7:30",
        wed: "Cerrado los miércoles · {next} desde las 7:30",
        sun: "Cerrado los domingos · {next} desde las 7:30",
        tomorrow: "mañana", onDay: "el {day}"
      },
      dayLower: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      waHello: "Hola, buenos días. Les escribo desde su página."
    },
    en: {
      skip: "Skip to “Build your order”",
      demo: "Website proposal made by Go Star for Tacos del Carmen — unofficial preview",
      demoShort: "Go Star proposal · unofficial preview",
      demoClose: "Close this notice",
      addr1: "Jesús Carranza 110, at García Vigil", addr2: "facing Carmen Alto church",
      fact1: "Tortillas made by hand, to order, on a clay comal over oak embers.",
      fact2: "A family recipe, almost 50 years on the same corner.",
      fact3: "4.5 on Google · 817 reviews",
      goOrder: "Build your order",
      orderT: "Build your order",
      orderHint: "Tap a tortilla and it goes on the comal. No prices here: they confirm the total on WhatsApp.",
      paperT: "Your order", empty: "Nothing yet. Tap a tortilla.",
      fName: "Your name", fMode: "How do you want it?", mLlevar: "To go", mAqui: "To eat here",
      fNote: "Note", fNotePh: "No onion, picking up at 9:00…",
      send: "Send on WhatsApp", small: "You can also just show this list at the stand.",
      closedNote: "It’s closed right now: your message will be read when they open at 7:30.",
      add: "Add", remove: "Remove one", onComal: "on the comal",
      menuT: "What’s on",
      menuLead: "A short menu that barely changes. When something runs out, it’s gone: come early.",
      salsaR: "red salsa", salsaV: "green salsa", salsaT: "on the counter",
      img1Alt: "A woman cooking on a clay comal set over a wood fire",
      img1Cap: "A comal over a wood fire. Illustrative photo, not the stand.",
      img2Alt: "A stack of corn tortillas on a cloth napkin",
      img2Cap: "Corn tortillas. Illustrative photo.",
      img3Alt: "Two corn masa quesadillas on a white plate",
      img3Cap: "Masa quesadillas. Illustrative photo.",
      cornerT: "The corner",
      cornerLead: "Jesús Carranza 110, on the corner of García Vigil, facing the Carmen Alto church. Look for the white awning and the smoke from the comal. You eat standing up.",
      ojoT: "Heads up:", ojo: "the empanada stand next door opens in the afternoon; we open in the morning.",
      howTo: "Directions",
      mapT: "Sketch of the corner of Jesús Carranza and García Vigil, with Carmen Alto church and the stand",
      mapChurch: "Carmen Alto", mapUs1: "Tacos del Carmen", mapUs2: "no. 110 · mornings", mapOther1: "Empanadas, no. 102", mapOther2: "afternoons",
      mapNote: "sketch, not to scale",
      hoursT: "Hours", hoursCap: "Opening hours by day",
      hoursNote: "When everything sells out they close, even before 14:00. If you want the chicharrón, come early.",
      closed: "Closed", today: "today",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      dicenT: "What people say", score: "4.5", scoreOf: "out of 5 on Google · 817 reviews",
      footDemo: "Unofficial proposal made by Go Star. Illustrative photos from Unsplash, not of the stand.",
      barAria: "Actions", barOrder: "Your order",
      st: {
        open: "Open · until 14:00",
        before: "Opening today at 7:30",
        after: "Closed now · {next} from 7:30",
        wed: "Closed on Wednesdays · {next} from 7:30",
        sun: "Closed on Sundays · {next} from 7:30",
        tomorrow: "tomorrow", onDay: "{day}"
      },
      dayLower: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      waHello: "Hola, buenos días. Les escribo desde su página. (El cliente habla inglés.)"
    }
  };

  /* ---------- La carte (seuls les plats sourcés dans info.json) ---------- */
  // n = nom affiché (identique ES/EN), wa = libellé dans le message (toujours en espagnol)
  var MENU = [
    { k: "tacos", t: { es: "Tacos", en: "Tacos" },
      intro: { es: "Tortilla grande hecha a mano, con asiento y frijol, enrollada con el guisado y de vuelta al comal.",
               en: "A large handmade tortilla spread with asiento (pork lard) and beans, rolled around the filling and put back on the comal to crisp." },
      items: [
        { id: "chorizo", n: "Chorizo", kind: "taco", wa: "Taco de chorizo",
          d: { es: "Chorizo con quesillo y frijoles.", en: "Spiced pork sausage with quesillo (Oaxaca’s stringy cheese) and beans." } },
        { id: "chile", n: "Chile relleno", kind: "taco", wa: "Taco de chile relleno",
          d: { es: "Chile de agua relleno de cerdo, con quesillo.", en: "Chile de agua, the local green chile, stuffed with pork, with quesillo." } },
        { id: "tinga", n: "Tinga de pollo", kind: "taco", wa: "Taco de tinga de pollo",
          d: { es: "Pollo deshebrado guisado, con quesillo.", en: "Shredded chicken stew, with quesillo." } },
        { id: "champi", n: "Champiñones", kind: "taco", wa: "Taco de champiñones",
          d: { es: "Champiñones con quesillo.", en: "Mushrooms with quesillo. Vegetarian." } },
        { id: "flor", n: "Flor de calabaza", kind: "taco", wa: "Taco de flor de calabaza",
          d: { es: "Flor de calabaza. Opción vegetariana.", en: "Squash blossoms. Vegetarian." } },
        { id: "chicharron", n: "Chicharrón", kind: "taco", wa: "Taco de chicharrón",
          d: { es: "Chicharrón de cerdo. Mejor temprano.", en: "Pork crackling. Come early for it." } }
      ] },
    { k: "quesadillas", t: { es: "Quesadillas", en: "Quesadillas" }, photo: 3,
      intro: { es: "Tortilla doblada, cerrada sobre el comal.", en: "A folded tortilla, sealed on the comal." },
      items: [
        { id: "q-flor", n: "Flor de calabaza con quesillo", s: "Flor de calabaza", kind: "quesadilla", wa: "Quesadilla de flor de calabaza con quesillo",
          d: { es: "La clásica de la temporada.", en: "Squash blossoms and quesillo, Oaxaca’s stringy cheese." } },
        { id: "q-champi", n: "Champiñones", kind: "quesadilla", wa: "Quesadilla de champiñones",
          d: { es: "Quesadilla de champiñones.", en: "Mushroom quesadilla. Vegetarian." } }
      ] },
    { k: "memelas", t: { es: "Memelas", en: "Memelas" },
      items: [
        { id: "memela", n: "Memela de queso", s: "De queso", kind: "memela", wa: "Memela de queso",
          d: { es: "Tortilla gruesa de borde pellizcado, con queso.", en: "A thick corn cake with a pinched rim, topped with cheese." } }
      ] },
    { k: "empanadas", t: { es: "Empanadas", en: "Empanadas" },
      items: [
        { id: "amarillo", n: "Empanada de amarillo", s: "De amarillo", kind: "empanada", wa: "Empanada de amarillo",
          d: { es: "Pollo en mole amarillo con hoja santa.", en: "Chicken in mole amarillo, Oaxaca’s yellow mole, with hoja santa, a peppery anise-scented leaf." } }
      ] },
    { k: "tlayudas", t: { es: "Tlayudas", en: "Tlayudas" },
      items: [
        { id: "tlayuda", n: "Tlayuda", kind: "tlayuda", wa: "Tlayuda",
          d: { es: "La tortilla grande y tostada de Oaxaca.", en: "Oaxaca’s big, crisp tortilla, about the size of a plate." } }
      ] },
    { k: "tomar", t: { es: "Para tomar", en: "To drink" },
      items: [
        { id: "agua", n: "Agua fresca", kind: "agua", wa: "Agua fresca",
          d: { es: "Aguas del día, como la de jamaica.", en: "Fresh water of the day, like jamaica (hibiscus)." } }
      ] }
  ];
  var ITEMS = [];
  MENU.forEach(function (g) { g.items.forEach(function (it) { ITEMS.push(it); }); });
  var BY_ID = {};
  ITEMS.forEach(function (it) { BY_ID[it.id] = it; });
  var KIND = {
    es: { taco: "taco", quesadilla: "quesadilla", memela: "memela", empanada: "empanada", tlayuda: "para compartir", agua: "para tomar" },
    en: { taco: "taco", quesadilla: "quesadilla", memela: "memela", empanada: "empanada", tlayuda: "to share", agua: "drink" }
  };

  /* Avis réels (info.json), affichés dans la langue choisie, jamais traduits */
  var REVIEWS = {
    es: [
      { q: "…estos taquitos son el top, te los recomendamos están exquisitos, hechos con tortillas de mano y todo al momento…", a: "Aldo D.", w: "hace 3 meses" },
      { q: "He ido en diferentes ocasiones y siempre me han atendido con mucha amabilidad. La comida es rica, de buen sabor y se nota que es preparada al momento.", a: "Itzel C.", w: "hace 2 meses" },
      { q: "…es muy sencillo todo pero realmente los sabores y la calidad de todos los ingredientes es exquisita.", a: "Ana S.", w: "hace un mes" }
    ],
    en: [
      { q: "Probably my favorite meal on my week long trip in Oaxaca. Make sure you arrive early so you can try the chicharrón.", a: "Christian E.", w: "a month ago" },
      { q: "…liked the stuffed chile the best. It was so good that we came back the next morning before leaving for the airport to get a few more to go.", a: "Jie Z.", w: "2 months ago" },
      { q: "…We ordered two different types of tacos and quesadillas, and both were amazing, especially paired with their salsas.", a: "Trung B.", w: "2 months ago" }
    ]
  };

  var PHOTOS = {
    2: "https://images.unsplash.com/photo-1693193433392-da83457dff20?w=1800&q=80&auto=format&fit=crop",
    3: "https://images.unsplash.com/photo-1741117126628-5ff5fdcfb7e4?w=1800&q=80&auto=format&fit=crop"
  };

  /* ---------- État ---------- */
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") === "en" || params.get("lang") === "es" ? params.get("lang") : (store.get("tdc-lang") || "es");
  if (lang !== "en") lang = "es";
  var order = new Map();   // id → quantité, dans l'ordre d'ajout
  var state = "hot";

  /* ---------- Heure d'Oaxaca ---------- */
  // ?now=2026-12-02T10:00 force une heure murale d'Oaxaca (debug, n'écrit rien, ne change que l'affichage)
  function oaxacaNow() {
    var forced = params.get("now");
    var m = forced && /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(forced);
    if (m) {
      var dow = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
      return { dow: dow, min: (+m[4]) * 60 + (+m[5]), forced: true };
    }
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { dow: days[o.weekday], min: (+o.hour % 24) * 60 + (+o.minute), forced: false };
  }
  function nextOpenDay(dow) {
    for (var i = 1; i <= 7; i++) { var d = (dow + i) % 7; if (OPEN_DAYS.indexOf(d) > -1) return { d: d, inDays: i }; }
  }
  function computeStatus(now) {
    var s = T[lang].st, isDay = OPEN_DAYS.indexOf(now.dow) > -1;
    var nx = nextOpenDay(now.dow);
    var nextTxt = nx.inDays === 1 ? s.tomorrow : s.onDay.replace("{day}", T[lang].dayLower[nx.d]);
    if (isDay && now.min >= OPEN && now.min < CLOSE) return { hot: true, text: s.open };
    if (isDay && now.min < OPEN) return { hot: false, text: s.before };
    if (isDay) return { hot: false, text: s.after.replace("{next}", nextTxt) };
    return { hot: false, text: (now.dow === 3 ? s.wed : s.sun).replace("{next}", nextTxt) };
  }

  /* ---------- Le comal en SVG ---------- */
  function el(name, attrs, parent) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  // bord irrégulier (chaux écaillée) : rayon qui ondule, pseudo-aléatoire mais stable
  function wobbly(cx, cy, r, amp, seed) {
    var pts = [], n = 120;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      var w = Math.sin(a * 3 + seed) * 0.45 + Math.sin(a * 7 + seed * 2.1) * 0.3 + Math.sin(a * 17 + seed * 0.7) * 0.25;
      var rr = r + w * amp;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + " " + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return "M" + pts.join(" L") + "Z";
  }
  function polar(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
  function arcPath(cx, cy, r, a0, a1) {
    var p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
    var large = (a1 - a0) % 360 > 180 ? 1 : 0;
    return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r + " " + r + " 0 " + large + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
  }
  // heure → angle sur un cadran de 12 h (midi en haut)
  function minToDeg(min) { return ((min / 60) % 12) / 12 * 360; }

  function drawDisc(svg, cx, cy, R, id) {
    var defs = el("defs", {}, svg);
    var grain = el("filter", { id: "grain" + id, x: "0", y: "0", width: "100%", height: "100%" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: "2", seed: "7", stitchTiles: "stitch" }, grain);
    el("feColorMatrix", { values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0" }, grain);
    var grainW = el("filter", { id: "grainw" + id, x: "0", y: "0", width: "100%", height: "100%" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "1.9", numOctaves: "1", seed: "11", stitchTiles: "stitch" }, grainW);
    el("feColorMatrix", { values: "0 0 0 0 0.85  0 0 0 0 0.74  0 0 0 0 0.62  0 0 0 1.2 -0.55" }, grainW);
    var veil = el("filter", { id: "veil" + id, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    el("feGaussianBlur", { stdDeviation: String(R * 0.06) }, veil);
    var soft = el("filter", { id: "soft" + id, x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
    el("feGaussianBlur", { stdDeviation: String(R * 0.02) }, soft);
    var lime = el("filter", { id: "lime" + id, x: "-5%", y: "-5%", width: "110%", height: "110%" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.035", numOctaves: "3", seed: "3", result: "n" }, lime);
    el("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: "6" }, lime);
    var glow = el("filter", { id: "glow" + id, x: "-100%", y: "-100%", width: "300%", height: "300%" }, defs);
    el("feGaussianBlur", { stdDeviation: "6" }, glow);
    var clip = el("clipPath", { id: "surf" + id }, defs);
    el("circle", { cx: cx, cy: cy, r: R * 0.84 }, clip);
    var clipRim = el("clipPath", { id: "rim" + id }, defs);
    el("path", { d: wobbly(cx, cy, R * 0.985, R * 0.012, 1.3) }, clipRim);

    // brique dessous, chaux dessus, liseré brique entre chaux et surface
    el("path", { d: wobbly(cx, cy, R * 0.99, R * 0.012, 1.3), class: "c-brick" }, svg);
    el("path", { d: wobbly(cx, cy, R * 0.955, R * 0.02, 4.2), class: "c-lime", filter: "url(#lime" + id + ")" }, svg);
    var blot = el("g", { "clip-path": "url(#rim" + id + ")", class: "c-blot" }, svg);
    el("rect", { x: 0, y: 0, width: cx * 2, height: cy * 2, filter: "url(#grain" + id + ")" }, blot);
    el("circle", { cx: cx, cy: cy, r: R * 0.855, class: "c-brickline" }, svg);
    el("circle", { cx: cx, cy: cy, r: R * 0.84, class: "c-surface" }, svg);
    // voiles de chaux (clairs, flous, asymétriques, surtout vers le bord) et marques de cuisson en arcs
    var sf = el("g", { "clip-path": "url(#surf" + id + ")" }, svg);
    var vg = el("g", { class: "c-veils", filter: "url(#veil" + id + ")" }, sf);
    [[-0.5, -0.52, 0.36, 0.22, -38, 0.5], [0.64, 0.2, 0.22, 0.44, 12, 0.42], [-0.18, 0.7, 0.42, 0.15, 8, 0.36],
     [0.22, -0.72, 0.3, 0.12, 4, 0.3], [-0.74, 0.3, 0.13, 0.3, 0, 0.38], [0.3, 0.42, 0.16, 0.1, 30, 0.16]].forEach(function (v) {
      var x = cx + v[0] * R, y = cy + v[1] * R;
      el("ellipse", { cx: x, cy: y, rx: v[2] * R, ry: v[3] * R, opacity: v[5], transform: "rotate(" + v[4] + " " + x + " " + y + ")" }, vg);
    });
    var mg = el("g", { class: "c-marks", filter: "url(#soft" + id + ")" }, sf);
    [[0.6, 205, 238, 0.045], [0.47, 28, 56, 0.03], [0.68, 118, 140, 0.028], [0.38, 300, 322, 0.026]].forEach(function (m) {
      el("path", { d: arcPath(cx, cy, m[0] * R, m[1], m[2]), "stroke-width": m[3] * R }, mg);
    });
    var g = el("g", { "clip-path": "url(#surf" + id + ")", class: "c-grain" }, svg);
    el("rect", { x: 0, y: 0, width: cx * 2, height: cy * 2, filter: "url(#grainw" + id + ")" }, g);
    return { glow: "url(#glow" + id + ")" };
  }

  function buildComal() {
    var svg = $("[data-comal-svg]");
    var C = 320, R = 320;
    var f = drawDisc(svg, C, C, R, "a");
    var ar = R * 0.808;   // sur le bord intérieur de la surface
    var clock = el("g", { class: "c-clock" }, svg);
    var a0 = minToDeg(OPEN), a1 = minToDeg(CLOSE) + 360;
    el("path", { d: arcPath(C, C, ar, a0, a1), class: "c-arc" }, clock);
    el("path", { d: arcPath(C, C, ar, a0, a0 + 0.1), class: "c-arc-done", "data-done": "" }, clock);
    var lr = R * 0.905, l0 = polar(C, C, lr, a0), l1 = polar(C, C, lr, a1);
    el("text", { x: l0[0], y: l0[1], class: "c-hour", "text-anchor": "middle", "dominant-baseline": "central", transform: "rotate(" + (a0 - 180) + " " + l0[0].toFixed(1) + " " + l0[1].toFixed(1) + ")" }, svg).textContent = "7:30";
    el("text", { x: l1[0], y: l1[1], class: "c-hour", "text-anchor": "middle", "dominant-baseline": "central", transform: "rotate(" + (a1 - 360) + " " + l1[0].toFixed(1) + " " + l1[1].toFixed(1) + ")" }, svg).textContent = "14:00";
    var ember = el("g", { class: "c-ember", "data-ember": "" }, svg);
    el("circle", { r: 15, class: "c-ember-glow", filter: f.glow }, ember);
    el("circle", { r: 8, class: "c-ember-dot" }, ember);
    el("circle", { r: 3.6, class: "c-ember-core" }, ember);
    svg._arc = { C: C, ar: ar, a0: a0 };
  }

  function buildPeek() {
    var svg = $("[data-peek-svg]");
    drawDisc(svg, 200, 206, 200, "b");
  }

  function paintComal(now) {
    var st = computeStatus(now);
    state = st.hot ? "hot" : "cold";
    $("[data-comal]").setAttribute("data-state", state);
    $("[data-peek]").setAttribute("data-state", state);
    var bits = st.text.split(" · "), stEl = $("[data-status]");
    stEl.textContent = "";
    bits.forEach(function (b, i) { var sp = document.createElement("span"); sp.className = i ? "st2" : "st1"; sp.textContent = b; stEl.appendChild(sp); if (i < bits.length - 1) { var sep = document.createElement("span"); sep.className = "sr"; sep.textContent = " · "; stEl.appendChild(sep); } });
    var svg = $("[data-comal-svg]"), A = svg._arc;
    var ember = $("[data-ember]"), done = $("[data-done]");
    if (st.hot) {
      var deg = minToDeg(now.min); if (deg < A.a0) deg += 360;
      var p = polar(A.C, A.C, A.ar, deg);
      ember.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      done.setAttribute("d", arcPath(A.C, A.C, A.ar, A.a0, Math.max(A.a0 + 0.1, deg)));
    } else {
      done.setAttribute("d", arcPath(A.C, A.C, A.ar, A.a0, A.a0 + 0.1));
    }
    var cn = $("[data-closed-note]");
    cn.hidden = st.hot; cn.textContent = T[lang].closedNote;
    paintHours(now);
  }

  function paintHours(now) {
    var tb = $("[data-hours]"), t = T[lang], rows = "";
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var open = OPEN_DAYS.indexOf(d) > -1, today = d === now.dow;
      var cls = (today ? "is-today " : "") + (open ? "" : "is-off");
      rows += "<tr" + (cls ? ' class="' + cls.trim() + '"' : "") + (today ? ' aria-current="date"' : "") + ">" +
        '<th scope="row">' + t.days[d] + (today ? ' <span class="hours__today">· ' + t.today + "</span>" : "") + "</th>" +
        "<td>" + (open ? "7:30 – 14:00" : t.closed) + "</td></tr>";
    });
    tb.innerHTML = rows;
  }

  /* ---------- Tortillas & commande ---------- */
  function spots(seed) {
    // taches de cuisson : petites marques brunes vers le bord, le centre reste lisible
    var s = [], x = seed * 9301 + 49297;
    function rnd() { x = (x * 9301 + 49297) % 233280; return x / 233280; }
    for (var i = 0; i < 9; i++) {
      var a = rnd() * Math.PI * 2, d = 30 + rnd() * 14;
      var px = 50 + Math.cos(a) * d, py = 50 + Math.sin(a) * d, r = 1.4 + rnd() * 2.6, o = 0.22 + rnd() * 0.3;
      s.push("radial-gradient(circle at " + px.toFixed(0) + "% " + py.toFixed(0) + "%, rgba(115,66,26," + o.toFixed(2) + ") 0 " + r.toFixed(1) + "%, transparent " + (r + 1.2).toFixed(1) + "%)");
    }
    return s.join(",");
  }
  function shape(seed) {
    var a = [48, 52, 50, 47, 51, 49, 53, 46];
    function p(i) { return a[(i + seed) % a.length]; }
    return p(0) + "% " + p(1) + "% " + p(2) + "% " + p(3) + "% / " + p(4) + "% " + p(5) + "% " + p(6) + "% " + p(7) + "%";
  }

  function buildTortillas() {
    var ul = $("[data-tortillas]"), html = "";
    ITEMS.forEach(function (it, i) {
      html += '<li class="tort" data-id="' + it.id + '">' +
        '<button type="button" class="tort__disc" data-add="' + it.id + '" style="border-radius:' + shape(i) + ";background-image:" + spots(i + 3) + '">' +
        '<span class="tort__kind" data-kind></span><span class="tort__name">' + (it.s || it.n) + '</span>' +
        '<span class="tort__n" data-n aria-hidden="true"></span></button>' +
        '<button type="button" class="tort__minus" data-minus="' + it.id + '" hidden>−</button></li>';
    });
    ul.innerHTML = html;
  }
  function labelTortillas() {
    $$(".tort").forEach(function (li) {
      var it = BY_ID[li.getAttribute("data-id")], q = order.get(it.id) || 0;
      $("[data-kind]", li).textContent = KIND[lang][it.kind];
      $("[data-add]", li).setAttribute("aria-label", T[lang].add + ": " + KIND[lang][it.kind] + " " + it.n + (q ? " (" + q + " " + T[lang].onComal + ")" : ""));
      $("[data-minus]", li).setAttribute("aria-label", T[lang].remove + ": " + it.n);
    });
  }

  // tortillas posées : d'abord une rangée sous le statut, puis une seconde, puis au-dessus du nom (en % du comal)
  var SLOTS = [[50, 79.5], [40.5, 79.5], [59.5, 79.5], [31, 78.5], [69, 78.5], [45.25, 87.5], [54.75, 87.5], [35.75, 86.5], [64.25, 86.5], [50, 18.5], [40.5, 19.5], [59.5, 19.5]];
  function slotPos(i) { var sl = SLOTS[i % SLOTS.length]; return { x: sl[0], y: sl[1] }; }

  function render() {
    var t = T[lang], total = 0, ids = Array.from(order.keys());
    order.forEach(function (q) { total += q; });
    // tortillas : compteur et bouton −
    $$(".tort").forEach(function (li) {
      var id = li.getAttribute("data-id"), q = order.get(id) || 0;
      li.classList.toggle("is-on", q > 0);
      $("[data-n]", li).textContent = q ? "×" + q : "";
      $("[data-minus]", li).hidden = !q;
    });
    labelTortillas();
    // jetons sur le comal
    var chips = $("[data-chips]"), ch = "";
    ids.forEach(function (id, i) {
      var p = slotPos(i), idx = ITEMS.indexOf(BY_ID[id]);
      ch += '<li class="chip" data-chip="' + id + '" style="left:' + p.x.toFixed(2) + "%;top:" + p.y.toFixed(2) + "%;border-radius:" + shape(idx) + ";background-image:" + spots(idx + 3) + '">' + order.get(id) + "</li>";
    });
    chips.innerHTML = ch;
    var pk = $("[data-peek-chips]"), ph = "";
    ids.forEach(function (id) {
      var idx = ITEMS.indexOf(BY_ID[id]);
      ph += '<li class="chip" data-pchip="' + id + '" style="border-radius:' + shape(idx) + ";background-image:" + spots(idx + 3) + '">' + order.get(id) + "</li>";
    });
    pk.innerHTML = ph;
    // papier
    var list = $("[data-list]"), lh = "";
    ids.forEach(function (id) {
      var it = BY_ID[id];
      lh += '<li><span class="paper__q">' + order.get(id) + '</span><span class="paper__item" lang="es">' + it.wa + '</span>' +
        '<span class="paper__ctl"><button type="button" data-minus="' + id + '" aria-label="' + t.remove + ": " + it.n + '">−</button>' +
        '<button type="button" data-add="' + id + '" data-noflight aria-label="' + t.add + ": " + it.n + '">+</button></span></li>';
    });
    list.innerHTML = lh;
    $("[data-empty]").hidden = total > 0;
    $("[data-count-text]").textContent = total ? "· " + total : "";
    $("[data-bar-n]").textContent = "(" + total + ")";
    var send = $("[data-send]");
    send.setAttribute("href", waLink());
    send.setAttribute("aria-disabled", total ? "false" : "true");
    $("[data-bar-wa]").setAttribute("href", total ? waLink() : "https://wa.me/" + WA + "?text=" + encodeURIComponent(t.waHello));
  }

  function waMessage() {
    var f = $("[data-form]");
    var name = f.elements.name.value.trim(), note = f.elements.note.value.trim();
    var mode = f.elements.mode.value === "aqui" ? "Para comer aquí" : "Para llevar";
    var lines = ["Hola, buenos días. Quisiera hacer un pedido:", ""];
    order.forEach(function (q, id) { lines.push("• " + q + " × " + BY_ID[id].wa); });
    lines.push("", mode);
    if (name) lines.push("Nombre: " + name);
    if (note) lines.push("Nota: " + note);
    lines.push("", "¿Me confirman el total? Gracias.");
    if (lang === "en") lines.push("(El cliente habla inglés.)");
    return lines.join("\n");
  }
  function waLink() { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(waMessage()); }

  var peekTimer, peekHold = false, peekUpd = function () {};
  function fly(fromEl, id) {
    if (reduced.matches) return;
    var from = fromEl.getBoundingClientRect(), target = null;
    var peek = $("[data-peek]");
    var comalRect = $("[data-comal]").getBoundingClientRect();
    var comalVisible = comalRect.top < innerHeight * 0.7 && comalRect.bottom > innerHeight * 0.3 && getComputedStyle($("[data-comal]")).visibility !== "hidden";
    if (comalVisible) {
      var chip = $('[data-chip="' + id + '"]');
      target = chip ? chip.getBoundingClientRect() : comalRect;
    } else if (innerWidth < 1024) {
      if (!peek.classList.contains("is-up")) {
        // on remonte le bord du comal le temps que la tortilla s'y pose
        peek.style.transition = "none"; peek.classList.add("is-up"); void peek.offsetWidth; peek.style.transition = "";
        peekHold = true;
      }
      if (peekHold) { clearTimeout(peekTimer); peekTimer = setTimeout(function () { peekHold = false; peekUpd(); }, 1800); }
      var pc = $('[data-pchip="' + id + '"]');
      target = pc ? pc.getBoundingClientRect() : peek.getBoundingClientRect();
    } else { return; }
    var d = document.createElement("div");
    d.className = "flyer";
    d.style.cssText = "left:" + from.left + "px;top:" + from.top + "px;width:" + from.width + "px;height:" + from.height + "px;border-radius:" + fromEl.style.borderRadius + ";background-image:" + fromEl.style.backgroundImage;
    document.body.appendChild(d);
    var dx = target.left + target.width / 2 - (from.left + from.width / 2);
    var dy = target.top + target.height / 2 - (from.top + from.height / 2);
    var s = Math.max(0.2, target.width / from.width);
    var anim = d.animate([
      { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
      { transform: "translate(" + dx * 0.55 + "px," + (dy * 0.55 - 40) + "px) scale(" + (1 + s) / 2 + ") rotate(90deg)", opacity: 1, offset: 0.6 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ") rotate(160deg)", opacity: 0.9 }
    ], { duration: 520, easing: "cubic-bezier(.3,.7,.3,1)" });
    var landed = $('[data-chip="' + id + '"]'), pl = $('[data-pchip="' + id + '"]');
    [landed, pl].forEach(function (x) { if (x) x.classList.add("is-landing"); });
    anim.onfinish = function () {
      d.remove();
      [landed, pl].forEach(function (x) { if (x) { x.classList.remove("is-landing"); x.classList.add("is-sizzle"); } });
    };
  }

  function add(id, srcBtn) {
    order.set(id, (order.get(id) || 0) + 1);
    render();
    if (srcBtn && !srcBtn.hasAttribute("data-noflight")) fly(srcBtn, id);
  }
  function minus(id) {
    var q = (order.get(id) || 0) - 1;
    if (q > 0) order.set(id, q); else order.delete(id);
    render();
  }

  /* ---------- Carte lisible ---------- */
  function renderMenu() {
    var box = $("[data-menu]"), html = "", t = T[lang];
    MENU.forEach(function (g, gi) {
      html += '<section class="grp" aria-labelledby="g-' + g.k + '"><h3 class="grp__t" id="g-' + g.k + '">' + g.t[lang] + "</h3>" +
        '<div class="grp__body">' + (g.intro ? '<p class="grp__intro">' + g.intro[lang] + "</p>" : "") + '<ul class="grp__list">';
      g.items.forEach(function (it) {
        html += '<li><span class="dish">' + it.n + '</span><span class="def">' + it.d[lang] + "</span></li>";
      });
      html += "</ul></div></section>";
      var ph = gi === 0 ? 2 : g.photo;
      if (ph) {
        html += '<figure class="bleed bleed--in"><img src="' + PHOTOS[ph] + '" alt="' + t["img" + ph + "Alt"] + '" loading="lazy" width="1800" height="1200"><figcaption>' + t["img" + ph + "Cap"] + "</figcaption></figure>";
      }
    });
    box.innerHTML = html;
  }

  function renderReviews() {
    var ul = $("[data-reviews]"), html = "";
    REVIEWS[lang].forEach(function (r, i) {
      html += '<li class="plate plate--' + (i % 2 ? "turq" : "rosa") + '"><figure class="plate__paper">' +
        '<blockquote lang="' + lang + '"><p>' + r.q + "</p></blockquote>" +
        "<figcaption>" + r.a + " · Google · " + r.w + "</figcaption></figure></li>";
    });
    ul.innerHTML = html;
  }

  /* ---------- Langue ---------- */
  function applyLang() {
    var t = T[lang];
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (t[k] != null) n.textContent = t[k]; });
    $$("[data-i18n-aria]").forEach(function (n) { var k = n.getAttribute("data-i18n-aria"); if (t[k]) n.setAttribute("aria-label", t[k]); });
    $$("[data-i18n-ph]").forEach(function (n) { var k = n.getAttribute("data-i18n-ph"); if (t[k]) n.setAttribute("placeholder", t[k]); });
    $$("[data-i18n-alt]").forEach(function (n) { var k = n.getAttribute("data-i18n-alt"); if (t[k]) n.setAttribute("alt", t[k]); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderMenu(); renderReviews();
    paintComal(oaxacaNow());
    render();
  }

  /* ---------- Mobile : le bord du comal qui dépasse ---------- */
  function setupPeek() {
    var peek = $("[data-peek]"), grid = $("[data-tortillas]"), ticking = false;
    var paper = $(".paper");
    function upd() {
      ticking = false;
      if (peekHold) return;
      if (innerWidth >= 1024) { peek.classList.remove("is-up"); return; }
      var r = grid.getBoundingClientRect(), pr = paper.getBoundingClientRect();
      // visible pendant qu'on choisit, rangé dès que le papier de la commande arrive
      peek.classList.toggle("is-up", r.top < innerHeight * 0.8 && r.bottom > 120 && pr.top > innerHeight - 110);
    }
    peekUpd = upd;
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    upd();
  }

  /* ---------- Démarrage ---------- */
  buildComal(); buildPeek(); buildTortillas();
  if (store.get("tdc-demo") === "off") $("[data-demo]").hidden = true;
  applyLang();
  setupPeek();
  if (!oaxacaNow().forced) setInterval(function () { paintComal(oaxacaNow()); }, 60000);

  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t.closest("[data-add]"); if (a) { add(a.getAttribute("data-add"), a); return; }
    var m = t.closest("[data-minus]"); if (m) { minus(m.getAttribute("data-minus")); return; }
    var l = t.closest("[data-lang]"); if (l) { lang = l.getAttribute("data-lang"); store.set("tdc-lang", lang); applyLang(); return; }
    if (t.closest("[data-demo-close]")) { $("[data-demo]").hidden = true; store.set("tdc-demo", "off"); return; }
    var s = t.closest("[data-send]");
    if (s && s.getAttribute("aria-disabled") === "true") { e.preventDefault(); $("[data-tortillas] button").focus(); }
  });
  $("[data-form]").addEventListener("input", render);
  $("[data-form]").addEventListener("submit", function (e) { e.preventDefault(); });

  // pour les tests : lecture seule de l'état
  window.__tdc = { waMessage: waMessage, waLink: waLink, status: function () { return computeStatus(oaxacaNow()); } };
})();
