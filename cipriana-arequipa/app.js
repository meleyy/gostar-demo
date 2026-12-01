/* Cipriana — portada de sillar, carta en tiempos, mesa del patio (reserva WhatsApp) */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var NS = "http://www.w3.org/2000/svg";
  var WA = "51941547953";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- horaires (America/Lima) ---------------- */
  // 0 = dimanche … 6 = samedi ; minutes depuis minuit
  var HOURS = {
    0: [14 * 60 + 30, 20 * 60],
    1: [660, 1290], 2: [660, 1290], 3: [660, 1290], 4: [660, 1290], 5: [660, 1290],
    6: [660, 1320]
  };

  // Heure de Lima. Pour tester : ?t=2026-12-01T23:10 (heure locale de Lima).
  function limaNow() {
    var q = new URLSearchParams(location.search).get("t");
    if (q && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(q)) {
      var p = q.split(/[-T:]/).map(Number);
      return { y: p[0], m: p[1], d: p[2], min: p[3] * 60 + p[4], dow: new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay() };
    }
    var parts = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Lima", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; });
    var y = +parts.year, m = +parts.month, d = +parts.day;
    return { y: y, m: m, d: d, min: (+parts.hour % 24) * 60 + +parts.minute, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }
  function hhmm(min) { return pad(Math.floor(min / 60)) + ":" + pad(min % 60); }
  function ampm(min) {
    var h = Math.floor(min / 60), mm = min % 60, s = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + (mm ? ":" + pad(mm) : "") + " " + s;
  }

  /* ---------------- textes ES / EN ---------------- */
  var T = {
    es: {
      demo: "Propuesta de sitio web hecha por Go Star para Cipriana — vista previa no oficial",
      demoClose: "Cerrar aviso",
      reserve: "Reservar",
      walkNear: "· a 100 m de San Francisco",
      walkRate: "en Google · 386 reseñas",
      walkBook: "Reservar mesa →",
      walkMenu: "Ver la carta ↓",
      rTitle: "Al llegar, cancha. Al final, una infusión.",
      rText: "Antes de pedir te traen canchita para picar mientras lees la carta con calma. Al terminar, una infusión para la digestión.",
      cTitle: "La carta",
      cSub: "en tiempos del almuerzo, como llega a la mesa",
      cNote: "Cocina criolla creativa con producto de Arequipa y de los Andes. Precios en la carta del local.",
      cFoot: "Fotos de referencia, no del local. Pregunta en mesa por los platos disponibles.",
      ph1: "El chupe llega en olla de barro.", ph1alt: "Camarones en una olla de barro con caldo rojo",
      ph2: "Rocoto relleno, emblema arequipeño.", ph2alt: "Rocoto relleno al horno",
      ph3: "Ceviche con choclo y camote.", ph3alt: "Ceviche con choclo, camote y calamares fritos",
      mTitle: "Tu mesa en el patio",
      mLead: "Elige día, hora y cuántos vienen. Te preparamos el mensaje y lo envías por WhatsApp; el local confirma la reserva.",
      fDate: "Fecha", fTime: "Hora", fPeople: "Personas", fName: "Nombre", fNote: "Nota (opcional)",
      fNotePh: "cumpleaños, vegetariano, silla para bebé…",
      fPreview: "Tu mensaje", fSend: "Enviar reserva por WhatsApp",
      pMinus: "Una persona menos", pPlus: "Una persona más",
      person: "persona", people: "personas",
      chooseTime: "Elige una hora",
      noSlots: "Hoy ya no quedan horarios. Elige otro día.",
      needDate: "Elige una fecha.", needTime: "Elige una hora.", needName: "Escribe tu nombre.",
      dTitle: "Lo que dicen", dRate: "en Google · 386 reseñas",
      lTitle: "Cómo llegar",
      plano: "Plano esquemático · a unos 100 m de San Francisco, en el Centro Histórico.",
      hTitle: "Horario",
      hNote: "Horario de Google Maps; el del domingo, por confirmar.",
      call: "Llamar · 941 547 953", maps: "Cómo llegar en Google Maps",
      libro: "Libro de reclamaciones disponible en el local.",
      foot: "Cocina libre con origen · C. Puente Grau 111, Arequipa",
      footDemo: "Vista previa no oficial hecha por Go Star · fotos de platos: Unsplash",
      barBook: "Reservar", barMap: "Cómo llegar",
      open: "Abierto", until: "hasta las ",
      closed: "Cerrado", opensToday: "abrimos hoy a las ", opensTomorrow: "abrimos mañana a las ", opensOn: "abrimos el ", at: " a las ",
      days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      daysShort: ["Domingo", "Lunes a viernes", "Sábado"],
      months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
    },
    en: {
      demo: "Website proposal made by Go Star for Cipriana — unofficial preview",
      demoClose: "Close notice",
      reserve: "Book",
      walkNear: "· 100 m from San Francisco church",
      walkRate: "on Google · 386 reviews",
      walkBook: "Book a table →",
      walkMenu: "See the menu ↓",
      rTitle: "Cancha to start. A herbal tea to finish.",
      rText: "Before you order, a bowl of cancha (toasted Andean corn) arrives to nibble while you take your time with the menu. At the end, a herbal tea for digestion.",
      cTitle: "The menu",
      cSub: "in the order of a Peruvian lunch",
      cNote: "Creative criollo cooking with produce from Arequipa and the Andes. Prices on the menu at the restaurant.",
      cFoot: "Reference photos, not taken at Cipriana. Ask your server what's available.",
      ph1: "The chupe comes in a clay pot.", ph1alt: "Shrimp in a clay pot with red broth",
      ph2: "Rocoto relleno, Arequipa's emblem.", ph2alt: "Baked stuffed rocoto pepper",
      ph3: "Ceviche with corn and sweet potato.", ph3alt: "Ceviche with corn, sweet potato and fried squid",
      mTitle: "Your table in the patio",
      mLead: "Pick a day, a time and how many of you are coming. We write the message, you send it on WhatsApp, and the restaurant confirms.",
      fDate: "Date", fTime: "Time", fPeople: "Guests", fName: "Name", fNote: "Note (optional)",
      fNotePh: "birthday, vegetarian, high chair…",
      fPreview: "Your message (sent in Spanish)", fSend: "Send booking on WhatsApp",
      pMinus: "One guest fewer", pPlus: "One more guest",
      person: "guest", people: "guests",
      chooseTime: "Pick a time",
      noSlots: "No times left today. Please pick another day.",
      needDate: "Pick a date.", needTime: "Pick a time.", needName: "Add your name.",
      dTitle: "What guests say", dRate: "on Google · 386 reviews",
      lTitle: "Getting here",
      plano: "Schematic map · about 100 m from San Francisco church, in the historic centre.",
      hTitle: "Opening hours",
      hNote: "Hours from Google Maps; Sunday to be confirmed.",
      call: "Call · +51 941 547 953", maps: "Directions on Google Maps",
      libro: "Complaints book (Libro de reclamaciones) available at the restaurant.",
      foot: "Cocina libre con origen · C. Puente Grau 111, Arequipa",
      footDemo: "Unofficial preview made by Go Star · dish photos: Unsplash",
      barBook: "Book", barMap: "Directions",
      open: "Open", until: "until ",
      closed: "Closed", opensToday: "we open today at ", opensTomorrow: "we open tomorrow at ", opensOn: "we open on ", at: " at ",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      daysShort: ["Sunday", "Monday to Friday", "Saturday"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    }
  };

  /* ---------------- la carta (sans prix) ---------------- */
  var CARTA = [
    { es: ["Para empezar", "Ceviches y entradas"], en: ["To start", "Ceviches and starters"], dishes: [
      ["Ceviche clásico", "Pescado crudo marinado en leche de tigre: limón y ají.", "Raw fish cured in leche de tigre: lime and chilli."],
      ["Ceviche Puka", "Trucha salmonada del Colca en leche de tigre.", "Salmon trout from the Colca valley in leche de tigre."],
      ["Anticucho andino", "Brocheta de alpaca a la parrilla, ligeramente picante.", "Grilled alpaca skewer, slightly spicy."],
      ["Ensalada de quinua", "La quinua de los Andes, en ensalada fresca.", "Andean quinoa as a fresh salad."],
      ["Causa de pollo", "Causa de papa amarilla, con pollo.", "Peru's layered yellow-potato causa, with chicken."]
    ] },
    { es: ["De fondo", "Los platos de Arequipa y del Perú"], en: ["Mains", "Dishes from Arequipa and Peru"], dishes: [
      ["Chupe de camarones", "La sopa de Arequipa, con camarones de río, servida en olla de barro.", "Arequipa's shrimp chowder, made with river shrimp and served in a clay pot.", true],
      ["Rocoto relleno", "El rocoto de Arequipa, relleno y al horno.", "Arequipa's red rocoto pepper, stuffed and baked."],
      ["Alpaca a los 4 quesos", "Filete de alpaca a punto sobre pasta cremosa, con salsa de cuatro quesos.", "Alpaca fillet cooked medium, on creamy pasta with a four-cheese sauce.", true],
      ["Lomo saltado", "Lomo de res salteado con cebolla, tomate y papas fritas.", "Beef tenderloin stir-fried with onion, tomato and fries."],
      ["Chanchito crocante", "Panceta de cerdo crocante.", "Crispy pork belly."],
      ["Cuy chactado", "Cuy frito y prensado, a la manera arequipeña.", "Guinea pig, pressed and fried the Arequipa way."]
    ] },
    { es: ["Libres", "La cocina libre"], en: ["Libres", "Free-style cooking"], dishes: [
      ["Rocoto mac & cheese", "El rocoto de Arequipa se cruza con un mac & cheese.", "Arequipa's rocoto pepper meets mac & cheese."],
      ["Linguini con lomo", "Pasta larga con lomo de res.", "Linguine with beef tenderloin."],
      ["Hamburguesas artesanales", "Elaboradas artesanalmente, con carne jugosa e ingredientes frescos.", "Handmade, with juicy beef and fresh toppings."]
    ] },
    { es: ["Para tomar", "Jugos, cócteles y vino"], en: ["To drink", "Juices, cocktails and wine"], dishes: [
      ["Pisco sour", "El cóctel peruano, con pisco, limón y clara.", "Peru's cocktail: pisco, lime and egg white."],
      ["Chilcano de aguaymanto", "Pisco con aguaymanto, la fruta dorada de los Andes.", "Pisco with aguaymanto, the Andean golden berry."],
      ["Limonada de menta y muña", "Con muña, la menta andina.", "Lemonade with mint and muña, the Andean mint."],
      ["Jugos de fruta", "Fresa, mango y naranja; piña, maracuyá y papaya arequipeña.", "Strawberry, mango and orange; pineapple, passion fruit and Arequipa papaya."],
      ["Vino de Ica", "Tinto peruano del valle de Ica.", "Peruvian red from the Ica valley."]
    ] }
  ];
  var TAG = { es: "favorito en las reseñas", en: "reviewers' favourite" };

  /* ---------------- avis (originaux, jamais traduits) ---------------- */
  var REVIEWS = {
    es: [
      ["El local es muy agradable, cuenta con una decoración tradicional y dispone de dos áreas principales: en el patio con mucha luz natural y el salón dentro, cubierto por muros de sillar.", "Alexa C.", "Google"],
      ["La comida también sumamente rica, en especial el chupe de camarones… mucho sabor y el caldito buenazo. Se nota que es fresco.", "Maria Pia J.", "Google"],
      ["Un chupe de camarones exquisito de verdad. Además carne de alpaca y regado todo con un vino tinto de Ica.", "Lorenzo G.", "Google"],
      ["Hemos comido camarones a la patilla y rocoto, estaba buenísimo… el lugar limpio y decorado con mucho gusto.", "Cristina C.", "Google"]
    ],
    en: [
      ["An absolute gem. The service was incredibly attentive, with staff explaining which ingredients were locally sourced and clearly very proud of it.", "Lara N.", "Google"],
      ["Supa de cameron was the best dish we had in latin america. You have to wait a while, but they tell you beforehand. IT IS TOTALLY WORTH TO WAIT!", "Emily Z.", "Google"],
      ["Excellent food. Quiet location with a beautiful white stone dining room.", "François", "Google"],
    ]
  };

  var lang = "es";
  try { var s = localStorage.getItem("cipriana-lang"); if (s === "en" || s === "es") lang = s; } catch (e) {}
  if (/[?&]lang=en/.test(location.search)) lang = "en";

  /* ---------------- PRNG ---------------- */
  function rng(seed) {
    return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function mix(a, b, t) {
    var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); });
    var pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
    return "rgb(" + pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * t); }).join(",") + ")";
  }

  /* ---------------- le mur de sillar ---------------- */
  function buildWall() {
    var svg = document.getElementById("wall");
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var R = rng(111);
    var course = W < 700 ? 54 : 86, J = W < 700 ? 1.6 : 1.8;
    var defs = el("defs", {}, svg);
    var f = el("filter", { id: "grain", x: "0", y: "0", width: "100%", height: "100%" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: "2", stitchTiles: "stitch", seed: "4" }, f);
    el("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.35  0 0 0 0 0.31  0 0 0 0 0.26  0 0 0 0.9 -0.35" }, f);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#C9C3B7" }, svg);
    var blocks = el("g", {}, svg), pores = el("g", { fill: "rgba(110,100,86,.16)" }, svg);
    var rows = Math.ceil(H / course) + 1;
    // les rangs partent du bas (le trottoir) pour que la porte « pose » sur un joint
    // zócalo : un rang de pierres plus hautes au pied du mur
    var zH = Math.round(course * 1.15), zx = -R() * course;
    while (zx < W) {
      var zw = course * (2.2 + R() * 1);
      el("rect", { x: (zx + J / 2).toFixed(1), y: (H - zH + J / 2).toFixed(1), width: (zw - J).toFixed(1), height: (zH - J).toFixed(1), fill: mix("#E4E0D8", "#DEDAD1", R()) }, blocks);
      zx += zw;
    }
    el("rect", { x: 0, y: H - zH - 1, width: W, height: 3, fill: "#F3F0EB" }, svg);
    el("rect", { x: 0, y: H - zH + 2, width: W, height: 3, fill: "rgba(70,60,48,.10)" }, svg);
    for (var r = 0; r < rows; r++) {
      var y = H - zH - (r + 1) * course;
      var x = -R() * course * 2.4;
      while (x < W) {
        var w = course * (1.5 + R() * 1.5);
        var t = R();
        var fill = t < .7 ? mix("#EEEBE5", "#E8E4DD", R()) : mix("#EAE7E0", "#E3DFD7", R());
        el("rect", { x: (x + J / 2).toFixed(1), y: (y + J / 2).toFixed(1), width: (w - J).toFixed(1), height: (course - J).toFixed(1), fill: fill }, blocks);
        el("rect", { x: (x + J / 2).toFixed(1), y: (y + J / 2).toFixed(1), width: (w - J).toFixed(1), height: 1.2, fill: "rgba(255,255,255,.55)" }, blocks);
        el("rect", { x: (x + J / 2).toFixed(1), y: (y + course - J / 2 - 1.2).toFixed(1), width: (w - J).toFixed(1), height: 1.2, fill: "rgba(70,60,48,.07)" }, blocks);
        var np = 4 + Math.floor(R() * 8);
        for (var i = 0; i < np; i++) {
          el("circle", { cx: (x + 4 + R() * (w - 8)).toFixed(1), cy: (y + 4 + R() * (course - 8)).toFixed(1), r: (.5 + R() * 1.1).toFixed(2) }, pores);
        }
        x += w;
      }
    }
    el("rect", { x: 0, y: 0, width: W, height: H, filter: "url(#grain)", opacity: ".55" }, svg);
  }

  /* ---------------- l'encadrement de pierre ---------------- */
  function buildFrame() {
    var svg = document.getElementById("frame"), op = document.getElementById("opening");
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var cs = getComputedStyle(document.documentElement);
    var jamb = parseFloat(cs.getPropertyValue("--jamb")), lintel = parseFloat(cs.getPropertyValue("--lintel"));
    var cor = parseFloat(cs.getPropertyValue("--cornice")), step = parseFloat(cs.getPropertyValue("--step"));
    var ow = op.clientWidth, oh = op.clientHeight;
    var off = jamb * .5;                 // le svg déborde de jamb/2 de chaque côté
    var L = off + jamb, Rr = L + ow;     // bords de l'embrasure
    var top = cor + lintel, bot = top + oh;
    var stone = "#F2EFEA", stone2 = "#E9E5DD", jc = "#C9C3B7";
    var g = el("g", {}, svg);
    // ombre portée de l'encadrement sur le mur
    el("rect", { x: off - 3, y: cor + 4, width: ow + 2 * jamb + 6, height: H - cor - 4, fill: "rgba(60,50,40,.10)" }, g);
    // montants : pierres alternées (harpes)
    var n = Math.max(4, Math.round(oh / (jamb * 1.25)));
    var bh = oh / n;
    for (var i = 0; i < n; i++) {
      var y = top + i * bh, wide = i % 2 === 0;
      var wl = wide ? jamb + off * .55 : jamb;
      el("rect", { x: L - wl, y: y + 1, width: wl - 1, height: bh - 2, fill: i % 3 ? stone : stone2, stroke: jc, "stroke-width": 1 }, g);
      el("rect", { x: Rr + 1, y: y + 1, width: wl - 1, height: bh - 2, fill: i % 3 ? stone2 : stone, stroke: jc, "stroke-width": 1 }, g);
    }
    // chanfrein intérieur
    el("rect", { x: L - 6, y: top, width: 6, height: oh, fill: "#E4DFD6" }, g);
    el("rect", { x: Rr, y: top, width: 6, height: oh, fill: "#DCD6CC" }, g);
    el("line", { x1: L - 6, y1: top, x2: L - 6, y2: bot, stroke: "rgba(70,60,48,.18)" }, g);
    el("line", { x1: Rr + 6, y1: top, x2: Rr + 6, y2: bot, stroke: "rgba(70,60,48,.18)" }, g);
    // linteau en trois pierres, clé au centre
    var lx0 = off * .45 - 2, lx1 = Rr + jamb + off * .55 + 2, lw = lx1 - lx0, kw = lw * .2;
    var kx = lx0 + (lw - kw) / 2;
    el("rect", { x: lx0, y: cor, width: kx - lx0 - 1, height: lintel, fill: stone, stroke: jc }, g);
    el("rect", { x: kx + kw + 1, y: cor, width: lx1 - kx - kw - 1, height: lintel, fill: stone2, stroke: jc }, g);
    el("rect", { x: kx, y: cor - 4, width: kw, height: lintel + 4, fill: "#F5F2ED", stroke: jc }, g);
    el("line", { x1: kx + kw * .5, y1: cor + 6, x2: kx + kw * .5, y2: cor + lintel - 6, stroke: "rgba(70,60,48,.10)" }, g);
    el("rect", { x: lx0, y: cor + lintel - 5, width: lw, height: 5, fill: "rgba(70,60,48,.06)" }, g);
    // corniche
    var cx0 = 0, cx1 = W;
    el("rect", { x: cx0, y: 0, width: cx1 - cx0, height: cor, fill: "#F4F1EC", stroke: jc }, g);
    el("rect", { x: cx0, y: 0, width: cx1 - cx0, height: cor * .35, fill: "#FBF9F6" }, g);
    el("rect", { x: cx0 + 2, y: cor, width: cx1 - cx0 - 4, height: 4, fill: "rgba(60,50,40,.16)" }, g);
    // seuil
    el("rect", { x: off - 10, y: bot, width: ow + 2 * jamb + 20, height: step, fill: "#D4CEC3", stroke: "#BDB6AA" }, g);
    el("rect", { x: off - 10, y: bot, width: ow + 2 * jamb + 20, height: 2, fill: "rgba(255,255,255,.5)" }, g);
  }

  /* ---------------- la voûte en berceau (seule profondeur) ---------------- */
  function buildVault() {
    var svg = document.getElementById("vault");
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var defs = el("defs", {}, svg);
    var gr = el("linearGradient", { id: "vg", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el("stop", { offset: "0", "stop-color": "#A79E90" }, gr);
    el("stop", { offset: "1", "stop-color": "#E2DCD0" }, gr);
    var gw = el("linearGradient", { id: "wg", x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    el("stop", { offset: "0", "stop-color": "#B9B1A4" }, gw);
    el("stop", { offset: "1", "stop-color": "#D9D3C7" }, gw);
    var gw2 = el("linearGradient", { id: "wg2", x1: 1, y1: 0, x2: 0, y2: 0 }, defs);
    el("stop", { offset: "0", "stop-color": "#B3AB9E" }, gw2);
    el("stop", { offset: "1", "stop-color": "#D3CCC0" }, gw2);

    var vx = W / 2;
    var fw = W * .36, fx0 = vx - fw / 2, fx1 = vx + fw / 2;
    var fSpring = H * .5, fFloor = H * .7, fry = fw / 2 * .95;
    var nSpring = H * .34;
    // plafond
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#vg)" }, svg);
    // côtes de la voûte (rangs d'arcs qui reculent)
    for (var k = 1; k <= 6; k++) {
      var t = k / 7, tt = 1 - Math.pow(1 - t, 1.8);
      var hw = (W * .95) * (1 - tt) + (fw / 2) * tt;
      var sp = nSpring * (1 - tt) + fSpring * tt;
      var ry = hw * .95;
      el("path", { d: "M" + (vx - hw) + " " + sp + " A" + hw + " " + ry + " 0 0 1 " + (vx + hw) + " " + sp, fill: "none", stroke: "rgba(60,52,42," + (.16 - k * .015) + ")", "stroke-width": 1.2 }, svg);
    }
    // murs latéraux
    el("polygon", { points: "0," + nSpring + " " + fx0 + "," + fSpring + " " + fx0 + "," + fFloor + " 0," + H, fill: "url(#wg)" }, svg);
    el("polygon", { points: W + "," + nSpring + " " + fx1 + "," + fSpring + " " + fx1 + "," + fFloor + " " + W + "," + H, fill: "url(#wg2)" }, svg);
    // sol
    el("polygon", { points: "0," + H + " " + fx0 + "," + fFloor + " " + fx1 + "," + fFloor + " " + W + "," + H, fill: "#8E8679" }, svg);
    for (var j = 1; j < 6; j++) {
      var u = j / 6;
      el("line", { x1: W * u, y1: H, x2: fx0 + fw * u, y2: fFloor, stroke: "rgba(255,255,255,.10)" }, svg);
    }
    [.25, .5, .72].forEach(function (p) {
      var yy = fFloor + (H - fFloor) * p * p * 1.1;
      el("line", { x1: 0, y1: yy, x2: W, y2: yy, stroke: "rgba(255,255,255,.08)" }, svg);
    });
    // mur du fond, éclairé, avec l'arc
    el("path", { d: "M" + fx0 + " " + fFloor + " V" + fSpring + " A" + (fw / 2) + " " + fry + " 0 0 1 " + fx1 + " " + fSpring + " V" + fFloor + " Z", fill: "#EEE9DF" }, svg);
    // bar du fond : étagères + comptoir
    var bw = fw * .74, bx = vx - bw / 2;
    el("rect", { x: bx, y: fFloor - (fFloor - fSpring) * .42, width: bw, height: 1.6, fill: "#3A2E26" }, svg);
    el("rect", { x: bx, y: fFloor - (fFloor - fSpring) * .7, width: bw, height: 1.6, fill: "#3A2E26" }, svg);
    for (var b = 0; b < 7; b++) {
      el("rect", { x: bx + 3 + b * (bw - 6) / 7, y: fFloor - (fFloor - fSpring) * .7 - 6, width: 2.4, height: 6, fill: "#5A4636" }, svg);
    }
    el("rect", { x: bx - 4, y: fFloor - (fFloor - fSpring) * .26, width: bw + 8, height: (fFloor - fSpring) * .26, fill: "#4A3426" }, svg);
    // suspensions noires
    for (var p2 = 0; p2 < 5; p2++) {
      var lx = fx0 + fw * (.18 + p2 * .16), ly = fSpring - fry * .55;
      el("line", { x1: lx, y1: fSpring - fry * Math.sqrt(1 - Math.pow((lx - vx) / (fw / 2), 2)), x2: lx, y2: ly, stroke: "#2A2725", "stroke-width": .8 }, svg);
      el("path", { d: "M" + (lx - 3.2) + " " + (ly + 4) + " L" + (lx - 1.2) + " " + ly + " H" + (lx + 1.2) + " L" + (lx + 3.2) + " " + (ly + 4) + " Z", fill: "#2A2725" }, svg);
    }
    // éclairage doux à l'entrée du sol
    el("rect", { x: 0, y: H - 3, width: W, height: 3, fill: "rgba(0,0,0,.18)" }, svg);
  }

  function drawPortada() { buildWall(); buildFrame(); buildVault(); }

  /* ---------------- état d'ouverture = la porte ---------------- */
  function nextOpening(now) {
    var h = HOURS[now.dow];
    if (now.min < h[0]) return { offset: 0, min: h[0] };
    for (var k = 1; k <= 7; k++) {
      var dow = (now.dow + k) % 7;
      return { offset: k, min: HOURS[dow][0], dow: dow };
    }
  }
  function statusText() {
    var now = limaNow(), h = HOURS[now.dow], L = T[lang];
    var fmt = lang === "en" ? ampm : hhmm;
    if (now.min >= h[0] && now.min < h[1]) {
      return { open: true, a: L.open, b: L.until + fmt(h[1]) };
    }
    var n = nextOpening(now), b;
    if (n.offset === 0) b = L.opensToday + fmt(n.min);
    else if (n.offset === 1) b = L.opensTomorrow + fmt(n.min);
    else b = L.opensOn + L.days[n.dow] + L.at + fmt(n.min);
    return { open: false, a: L.closed, b: b };
  }
  var doorShown = false;
  function setDoor() {
    var st = statusText();
    var door = document.getElementById("door");
    document.getElementById("stA").textContent = st.a;
    document.getElementById("stB").textContent = st.b;
    document.getElementById("noteA").textContent = st.a;
    document.getElementById("noteB").textContent = st.b;
    if (!doorShown) {
      doorShown = true;
      if (st.open) {
        if (reduce) door.classList.add("is-open");
        else setTimeout(function () { door.classList.add("is-open"); }, 450);
      }
    } else {
      door.classList.toggle("is-open", st.open);
    }
  }

  /* ---------------- carta ---------------- */
  var ZZ = '<svg class="frieze" viewBox="0 0 480 10" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><defs><pattern id="zzp" width="16" height="10" patternUnits="userSpaceOnUse"><polyline points="0,8 4,2 8,8 12,2 16,8" fill="none" stroke="#F0A030" stroke-width="1.6"/><polyline points="0,2 4,8 8,2 12,8 16,2" fill="none" stroke="#963234" stroke-width="1.6"/></pattern></defs><rect width="480" height="10" fill="url(#zzp)"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderCarta() {
    var box = document.getElementById("tiempos"), html = "";
    CARTA.forEach(function (t, i) {
      var h = t[lang];
      html += '<section class="tiempo rv" aria-labelledby="t' + i + '"><div class="tiempo-h"><h3 id="t' + i + '">' + esc(h[0]) + "</h3><p>" + esc(h[1]) + "</p>" + ZZ.replace('id="zzp"', 'id="zzp' + i + '"').replace("url(#zzp)", "url(#zzp" + i + ")") + '</div><ul class="dishes">';
      t.dishes.forEach(function (d) {
        html += '<li class="dish"><h4>' + esc(d[0]) + (d[3] ? " <small>" + TAG[lang] + "</small>" : "") + "</h4><p>" + esc(lang === "en" ? d[2] : d[1]) + "</p></li>";
      });
      html += "</ul></section>";
    });
    box.innerHTML = html;
  }

  /* ---------------- avis gravés ---------------- */
  function revHTML(r) {
    return '<figure class="blk rev"><blockquote>« ' + esc(r[0]) + ' »</blockquote><figcaption>' + esc(r[1]) + "<span>· " + r[2] + "</span></figcaption></figure>";
  }
  function renderReviews() {
    var R = REVIEWS[lang];
    document.getElementById("revA").innerHTML = '<span class="blk pad" style="flex:.35"></span>' + revHTML(R[0]) + revHTML(R[1]);
    document.getElementById("revB").innerHTML = revHTML(R[2]) + (R[3] ? revHTML(R[3]) : '<span class="blk pad" style="flex:1.6"></span>') + '<span class="blk pad" style="flex:.45"></span>';
    if (lang === "en") document.getElementById("revB").querySelectorAll("blockquote").forEach(function (b) { b.parentNode.setAttribute("lang", "en"); });
  }

  /* ---------------- horaires ---------------- */
  function renderHours() {
    var now = limaNow(), L = T[lang], fmt = lang === "en" ? ampm : hhmm;
    var rows = [
      [L.daysShort[1], HOURS[1], now.dow >= 1 && now.dow <= 5],
      [L.daysShort[2], HOURS[6], now.dow === 6],
      [L.daysShort[0], HOURS[0], now.dow === 0]
    ];
    document.getElementById("hours").innerHTML = rows.map(function (r) {
      return '<li' + (r[2] ? ' class="today"' : "") + "><span>" + r[0] + "</span><span>" + fmt(r[1][0]) + " – " + fmt(r[1][1]) + "</span></li>";
    }).join("");
  }

  /* ---------------- réservation : la mesa ---------------- */
  var fDate = document.getElementById("fDate"), fTime = document.getElementById("fTime");
  var fName = document.getElementById("fName"), fNote = document.getElementById("fNoteIn");
  var pOut = document.getElementById("pOut"), hint = document.getElementById("hint");
  var people = 4, shownChairs = 0;

  function dateParts(v) { var p = v.split("-").map(Number); return { y: p[0], m: p[1], d: p[2], dow: new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay() }; }
  function slotsFor(v) {
    var dp = dateParts(v), h = HOURS[dp.dow], now = limaNow(), out = [];
    var isToday = v === iso(now.y, now.m, now.d);
    for (var m = h[0]; m <= h[1] - 60; m += 30) out.push({ min: m, off: isToday && m < now.min + 30 });
    return out;
  }
  function fillTimes() {
    var prev = fTime.value, L = T[lang], fmt = lang === "en" ? ampm : hhmm;
    fTime.innerHTML = '<option value="">' + L.chooseTime + "</option>";
    if (!fDate.value) return;
    var slots = slotsFor(fDate.value), any = false;
    slots.forEach(function (s) {
      var o = document.createElement("option");
      o.value = hhmm(s.min); o.textContent = fmt(s.min); o.disabled = s.off;
      if (!s.off) any = true;
      fTime.appendChild(o);
    });
    if (prev && fTime.querySelector('option[value="' + prev + '"]:not([disabled])')) fTime.value = prev;
    hint.textContent = any ? "" : L.noSlots;
  }
  function longDate(v, lg) {
    var dp = dateParts(v), L = T[lg];
    return lg === "en" ? L.days[dp.dow] + ", " + L.months[dp.m - 1] + " " + dp.d : L.days[dp.dow] + " " + dp.d + " de " + L.months[dp.m - 1];
  }
  function message() {
    var lines = ["Hola Cipriana, quisiera reservar una mesa."];
    lines.push("Fecha: " + (fDate.value ? longDate(fDate.value, "es") : "—"));
    lines.push("Hora: " + (fTime.value || "—"));
    lines.push("Personas: " + people);
    lines.push("Nombre: " + (fName.value.trim() || "—"));
    if (fNote.value.trim()) lines.push("Nota: " + fNote.value.trim());
    if (lang === "en") lines.push("(Cliente habla inglés)");
    lines.push("¡Gracias!");
    return lines.join("\n");
  }
  function waUrl() { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(message()); }
  function update() {
    document.getElementById("msg").textContent = message();
    var L = T[lang];
    document.getElementById("patioCap").textContent = people + " " + (people === 1 ? L.person : L.people);
    document.getElementById("setting").classList.toggle("on", !!(fDate.value && fTime.value));
  }
  function renderChairs() {
    var box = document.getElementById("chairs"), table = document.getElementById("table");
    var desk = window.innerWidth >= 900;
    var base = desk ? 200 : 168;
    var size = base + Math.max(0, people - 6) * (desk ? 14 : 11);
    table.style.width = table.style.height = size + "px";
    var R = size / 2 + (desk ? 19 : 16);
    while (box.children.length < people) { var c = document.createElement("span"); c.className = "chair"; box.appendChild(c); }
    while (box.children.length > people) box.removeChild(box.lastChild);
    Array.prototype.forEach.call(box.children, function (c, i) {
      var a = (i / people) * 360 - 90;
      c.style.transform = "rotate(" + (a + 90) + "deg) translateY(" + (-R) + "px) rotate(" + (((i * 37) % 9) - 4) + "deg)";
      if (i >= shownChairs) {
        c.classList.remove("on");
        (function (cc, d) { setTimeout(function () { cc.classList.add("on"); }, reduce ? 0 : d); })(c, (i - shownChairs) * 90 + 30);
      } else c.classList.add("on");
    });
    shownChairs = people;
    document.getElementById("pMinus").disabled = people <= 1;
    document.getElementById("pPlus").disabled = people >= 12;
    pOut.textContent = people;
    update();
  }

  function initForm() {
    var now = limaNow();
    fDate.min = iso(now.y, now.m, now.d);
    var max = new Date(Date.UTC(now.y, now.m - 1, now.d + 90));
    fDate.max = iso(max.getUTCFullYear(), max.getUTCMonth() + 1, max.getUTCDate());
    fDate.addEventListener("change", function () { fillTimes(); update(); });
    fTime.addEventListener("change", update);
    fName.addEventListener("input", update);
    fNote.addEventListener("input", update);
    document.getElementById("pMinus").addEventListener("click", function () { if (people > 1) { people--; renderChairs(); } });
    document.getElementById("pPlus").addEventListener("click", function () { if (people < 12) { people++; renderChairs(); } });
    document.getElementById("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var L = T[lang];
      if (!fDate.value) { hint.textContent = L.needDate; fDate.focus(); return; }
      if (!fTime.value) { hint.textContent = L.needTime; fTime.focus(); return; }
      if (!fName.value.trim()) { hint.textContent = L.needName; fName.focus(); return; }
      hint.textContent = "";
      window.__lastWa = waUrl();
      window.open(window.__lastWa, "_blank", "noopener");
    });
    fillTimes();
    renderChairs();
  }

  /* ---------------- langue ---------------- */
  function applyLang() {
    var L = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (L[k] != null) n.textContent = L[k]; });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { var k = n.getAttribute("data-i18n-aria"); if (L[k]) n.setAttribute("aria-label", L[k]); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) { var k = n.getAttribute("data-i18n-alt"); if (L[k]) n.alt = L[k]; });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (n) { var k = n.getAttribute("data-i18n-ph"); if (L[k]) n.placeholder = L[k]; });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    var wa = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lang === "en" ? "Hola Cipriana, quisiera hacer una consulta. (Cliente habla inglés)" : "Hola Cipriana, quisiera hacer una consulta.");
    document.getElementById("waLink").href = wa;
    document.getElementById("barWa").href = wa;
    renderCarta(); renderReviews(); renderHours(); setDoor(); fillTimes(); update(); observe();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("cipriana-lang", lang); } catch (e) {}
      applyLang();
    });
  });

  /* ---------------- bandeau démo ---------------- */
  document.getElementById("demoClose").addEventListener("click", function () {
    document.getElementById("demo").classList.add("gone");
    try { sessionStorage.setItem("cipriana-demo", "x"); } catch (e) {}
    drawPortada();
  });
  try { if (sessionStorage.getItem("cipriana-demo")) document.getElementById("demo").classList.add("gone"); } catch (e) {}

  /* ---------------- révélations ---------------- */
  var io = "IntersectionObserver" in window && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observe() {
    document.querySelectorAll(".rv:not(.in)").forEach(function (n) { if (io) io.observe(n); else n.classList.add("in"); });
  }
  [".ritual-in", ".carta-head", ".shots", ".mesa-head", ".patio", ".form", ".llegar-in > div", ".info"].forEach(function (s) {
    document.querySelectorAll(s).forEach(function (n) { n.classList.add("rv"); });
  });

  /* ---------------- init ---------------- */
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { drawPortada(); renderChairs(); }, 150); });
  drawPortada();
  initForm();
  applyLang();
  setInterval(setDoor, 60000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawPortada);
})();
