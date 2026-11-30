/* sabich — les bacs, la coupe du batbout, le parasol (Africa/Casablanca), FR/EN */
(function () {
  "use strict";

  var WA = "212662113033";
  var TZ = "Africa/Casablanca";
  var OPEN = 10 * 60 + 30, CLOSE = 18 * 60 + 30, LAST = 18 * 60 + 15, STEP = 15;

  /* ------------------------------------------------------------ les données (info.json uniquement) */
  var BASES = [
    { id: "sabich", fr: "Sabich", en: "Sabich", msg: "Sabich (aubergine frite)",
      d: { fr: "aubergine frite, tahini · végétal et vegan", en: "fried aubergine, tahini · plant-based, vegan" },
      layer: { fr: "aubergine frite", en: "fried aubergine" }, c: "#4A2B3A" },
    { id: "beef", fr: "Bœuf effiloché", en: "Pulled beef", msg: "Bœuf effiloché",
      d: { fr: "le plus recommandé dans les avis, œuf dur possible", en: "the one reviews recommend most, boiled egg optional" },
      layer: { fr: "bœuf effiloché", en: "pulled beef" }, c: "#6B3A26" },
    { id: "falafel", fr: "Falafel", en: "Falafel", msg: "Falafel",
      d: { fr: "falafels maison, sauce tahini", en: "homemade falafel, tahini sauce" },
      layer: { fr: "falafels", en: "falafel" }, c: "#8A6A2E" },
    { id: "chicken", fr: "Poulet", en: "Chicken", msg: "Poulet",
      d: { fr: "préparé devant vous, à la minute", en: "made in front of you, to order" },
      layer: { fr: "poulet", en: "chicken" }, c: "#C9965A" }
  ];

  var GARN = [
    { id: "chou", fr: "Chou rouge mariné", short: "Chou rouge", en: "Pickled red cabbage", enShort: "Red cabbage", c: "#B0306A", t: "t-stripes" },
    { id: "tomate", fr: "Tomate", en: "Tomato", c: "#D8432E", t: "t-dice" },
    { id: "concombre", fr: "Concombre", en: "Cucumber", c: "#8DBF5A", t: "t-slices" },
    { id: "oignons", fr: "Oignons marinés", short: "Oignons", en: "Pickled onions", enShort: "Onions", c: "#E7A3B8", t: "t-rings" },
    { id: "pickles", fr: "Pickles maison", short: "Pickles", en: "House pickles", enShort: "Pickles", c: "#9C9A45", t: "t-stripes" },
    { id: "houmous", fr: "Houmous maison", short: "Houmous", en: "House hummus", enShort: "Hummus", c: "#E3C88F", t: "t-smooth" },
    { id: "tahini", fr: "Tahini", en: "Tahini", c: "#D9C3A0", t: "t-smooth" },
    { id: "labneh", fr: "Labneh", en: "Labneh", c: "#F1ECE1", t: "t-smooth" },
    { id: "grenade", fr: "Mélasse de grenade", short: "Grenade", en: "Pomegranate molasses", enShort: "Pomegranate", c: "#5B1A22", t: "t-gloss" },
    { id: "mayoail", fr: "Mayo à l'ail", en: "Garlic mayo", c: "#EDE0A6", t: "t-smooth" },
    { id: "mayoepi", fr: "Mayo vegan épicée", short: "Mayo épicée", en: "Spicy vegan mayo", enShort: "Spicy mayo", c: "#E39A4B", t: "t-smooth" },
    { id: "epices", fr: "Épices", en: "Spices", c: "#B4532E", t: "t-spice" }
  ];
  var EGG = { fr: "œuf dur", en: "boiled egg", c: "#F3E2A0" };

  /* la vitrine du premier écran : 10 bacs, tailles 1/1, 1/2, 1/3 */
  var HERO = [
    { g: "chou", w: 2.1, s2: true }, { g: "tomate", w: 1 }, { g: "concombre", w: 1.4 },
    { base: "sabich", w: 1.4 }, { g: "oignons", w: 1 }, { g: "houmous", w: 2.1, s2: true },
    { g: "pickles", w: 1 }, { g: "tahini", w: 1.4 }, { g: "labneh", w: 1 }, { g: "grenade", w: 1.3 }
  ];

  var SIDES = [
    { id: "pot-houmous", fr: "Un pot de houmous", en: "A pot of hummus", msg: "1 pot de houmous" },
    { id: "pot-labneh", fr: "Labneh aux tomates confites", en: "Labneh with candied tomatoes", msg: "1 labneh aux tomates confites" },
    { id: "jus", fr: "Jus maison", en: "Homemade juice", msg: "1 jus maison" },
    { id: "limonade", fr: "Limonade", en: "Lemonade", msg: "1 limonade" }
  ];

  var REVIEWS = {
    fr: [
      { a: "C Z", d: "il y a 1 semaine", t: "Très bon sandwich au poulet ! Les produits étaient frais et le sandwich préparé devant nous à la minute." },
      { a: "Lyna N.", d: "il y a 2 ans", t: "Nous sommes tombés par hasard sur ce petit stand et avons été conquis par la fraîcheur et la qualité des ingrédients disposés devant nous ! … Belle découverte à Marrakech :)" },
      { a: "Lovelyse L.", d: "il y a 1 mois", t: "Très bonne Pita au cœur de la médina. Le gérant est super sympa." }
    ],
    en: [
      { a: "Riva G.", d: "6 months ago", t: "Sabich was honestly one of our best food finds! The quality of the food was really good, fresh, and full of flavor." },
      { a: "Nishika P.", d: "a month ago", t: "Delicious beef sandwich with boiled egg! … the labneh and candied tomatoes are a yummy treat" },
      { a: "Amanda M.", d: "11 months ago", t: "Perfect lunch spot! We tried two - the beef and falafel - and both were so good. The veggies were very fresh." },
      { a: "Korchi S.", d: "2 months ago", t: "Great little spot in the Medina! Fresh sandwiches with traditional bread and Middle Eastern flavors like hummus, tahini and spices. … Everything was fresh and super clean, and the staff were lovely." }
    ]
  };

  var T = {
    fr: {
      skip: "Aller à la commande",
      demo: "Proposition de site réalisée par Go Star pour sabich — aperçu non officiel",
      demoShort: "Proposition Go Star pour sabich — aperçu non officiel",
      demoClose: "Fermer le bandeau",
      mine: "Mon batbout",
      open: "Ouvert · jusqu'à 18 h 30", closed: "Fermé · on rouvre à 10 h 30",
      lede: "Batbout garni à la minute, dans une ruelle de Dar El Bacha.",
      rating: "4,8 sur Google · 501 avis",
      composeLink: "Composer mon batbout ↓",
      composeTitle: "Composer mon batbout",
      composeIntro: "Un pain rond, ouvert en poche, garni devant vous. Choisissez ici, on prépare à votre passage.",
      step1: "La base", step2: "Les bacs", step2hint: "touchez pour garnir, dans l'ordre",
      egg: "+ œuf dur", qtyAria: "Quantité", less: "Un de moins", more: "Un de plus",
      add: "Ajouter ce batbout", addAnother: "Ajouter ce batbout",
      orderTitle: "Ma commande",
      empty: "Rien pour l'instant. Choisissez une base, touchez quelques bacs, ajoutez.",
      sidesTitle: "À côté", name: "Prénom", mode: "Comment", away: "À emporter", bench: "Sur le banc",
      slot: "Heure de passage", slotNote: "Heure de Marrakech.",
      send: "Envoyer sur WhatsApp", noPrice: "Le total vous est confirmé sur WhatsApp avant préparation.",
      remove: "Retirer",
      wallTitle: "Le pain, la ruelle",
      wall1: "Tout part du batbout : un pain rond et moelleux, ouvert en poche, qu'on garnit devant vous à la commande.",
      wall2: "Le houmous, les falafels et les pickles sont faits maison. À côté, un pot de labneh aux tomates confites et à la mélasse de grenade.",
      wall3: "Le sabich végétal est vegan : aubergine frite, tahini, mayo vegan épicée, beaucoup de légumes. Dites ce que vous ne mangez pas, on adapte.",
      photoAlt: "Un pain rond ouvert en poche, garni d'aubergine frite, tenu à la main",
      photoCap: "Photo d'illustration",
      papersTitle: "Ce qu'ils en disent", papersScore: "sur Google, 501 avis",
      findTitle: "Trouver le kiosque",
      landmark: "À l'entrée de la ruelle du Riad Luciano. Deux petits bancs en face, sinon à emporter.",
      hoursAria: "Horaires", call: "Appeler", route: "Itinéraire Google Maps", routeShort: "Itinéraire",
      planAlt: "Plan schématique : depuis Dar El Bacha, la rue Fatima Zahra, puis l'entrée de la ruelle du Riad Luciano, où se trouve le kiosque.",
      planStreet: "Rue Fatima Zahra", planAlley: "ruelle du Riad Luciano", planCap: "Plan schématique, pas à l'échelle.",
      foot: "sabich, Dar El Bacha, Marrakech · Maquette réalisée par Go Star, aperçu non officiel · Photo d'illustration Unsplash",
      mbarAria: "Actions rapides",
      days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
      hours: "10 h 30 – 18 h 30", today: "aujourd'hui",
      asap: "Dès que possible", todayAt: "Aujourd'hui · ", tomorrowAt: "Demain · ",
      cutEmpty: "Choisissez une base, puis touchez les bacs : la coupe se remplit dans l'ordre.",
      cutNoGarn: "Touchez les bacs pour garnir.",
      closedNote: "Le kiosque est fermé en ce moment : votre message sera lu à l'ouverture, à 10 h 30.",
      errLines: "Choisissez au moins une base pour votre batbout.",
      errName: "Indiquez votre prénom, pour qu'on vous appelle au comptoir.",
      added: function (n) { return "Ajouté à la commande. " + n + (n > 1 ? " batbouts" : " batbout") + " au total."; },
      layerAdded: function (g, k) { return g + " ajouté, couche " + k + "."; },
      layerRemoved: function (g) { return g + " retiré."; },
      count: function (n) { return n ? "· " + n + (n > 1 ? " batbouts" : " batbout") : ""; }
    },
    en: {
      skip: "Skip to ordering",
      demo: "Website proposal made by Go Star for sabich — unofficial preview",
      demoShort: "Go Star proposal for sabich — unofficial preview",
      demoClose: "Close banner",
      mine: "My batbout",
      open: "Open · until 6:30 pm", closed: "Closed · back at 10:30 am",
      lede: "Batbout bread filled to order, in a lane of Dar El Bacha.",
      rating: "4.8 on Google · 501 reviews",
      composeLink: "Build my batbout ↓",
      composeTitle: "Build my batbout",
      composeIntro: "A round bread, opened into a pocket, filled in front of you. Choose here, we make it when you come by.",
      step1: "The base", step2: "The trays", step2hint: "tap to fill, in order",
      egg: "+ boiled egg", qtyAria: "Quantity", less: "One less", more: "One more",
      add: "Add this batbout", addAnother: "Add this batbout",
      orderTitle: "My order",
      empty: "Nothing yet. Pick a base, tap a few trays, add it.",
      sidesTitle: "On the side", name: "First name", mode: "How", away: "To take away", bench: "On the bench",
      slot: "Pick-up time", slotNote: "Marrakech time.",
      send: "Send on WhatsApp", noPrice: "The total is confirmed on WhatsApp before we make it.",
      remove: "Remove",
      wallTitle: "The bread, the lane",
      wall1: "It all starts with batbout: a soft round bread, opened into a pocket and filled in front of you when you order.",
      wall2: "The hummus, falafel and pickles are homemade. On the side, a pot of labneh with candied tomatoes and pomegranate molasses.",
      wall3: "The plant-based sabich is vegan: fried aubergine, tahini, spicy vegan mayo, lots of vegetables. Tell us what you don't eat, we adapt.",
      photoAlt: "A round bread opened into a pocket, filled with fried aubergine, held in a hand",
      photoCap: "Illustration photo",
      papersTitle: "What people say", papersScore: "on Google, 501 reviews",
      findTitle: "Finding the kiosk",
      landmark: "At the entrance of the Riad Luciano lane. Two small benches opposite, otherwise take it with you.",
      hoursAria: "Opening hours", call: "Call", route: "Directions on Google Maps", routeShort: "Directions",
      planAlt: "Sketch map: from Dar El Bacha, rue Fatima Zahra, then the entrance of the Riad Luciano lane, where the kiosk stands.",
      planStreet: "Rue Fatima Zahra", planAlley: "Riad Luciano lane", planCap: "Sketch map, not to scale.",
      foot: "sabich, Dar El Bacha, Marrakech · Mock-up made by Go Star, unofficial preview · Illustration photo from Unsplash",
      mbarAria: "Quick actions",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      hours: "10:30 am – 6:30 pm", today: "today",
      asap: "As soon as possible", todayAt: "Today · ", tomorrowAt: "Tomorrow · ",
      cutEmpty: "Pick a base, then tap the trays: the cross-section fills up in order.",
      cutNoGarn: "Tap the trays to fill it.",
      closedNote: "The kiosk is closed right now: your message will be read when it opens, at 10:30 am.",
      errLines: "Pick at least one base for your batbout.",
      errName: "Add your first name, so we can call you at the counter.",
      added: function (n) { return "Added to the order. " + n + " batbout" + (n > 1 ? "s" : "") + " in total."; },
      layerAdded: function (g, k) { return g + " added, layer " + k + "."; },
      layerRemoved: function (g) { return g + " removed."; },
      count: function (n) { return n ? "· " + n + " batbout" + (n > 1 ? "s" : "") : ""; }
    }
  };

  /* ------------------------------------------------------------ utilitaires */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };
  var G = {}; GARN.forEach(function (g) { G[g.id] = g; });
  var B = {}; BASES.forEach(function (b) { B[b.id] = b; });
  var pad = function (x) { return (x < 10 ? "0" : "") + x; };
  var hhmm = function (m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var lang = store.get("sabich-lang") === "en" ? "en" : "fr";
  var qs = new URLSearchParams(location.search);
  if (qs.get("lang") === "en" || qs.get("lang") === "fr") lang = qs.get("lang");

  var cur = { base: null, garn: [], egg: false, q: 1 };
  var lines = [];
  try { lines = JSON.parse(store.get("sabich-order") || "[]").filter(function (l) { return l && B[l.base] && l.q > 0; }); } catch (e) { lines = []; }
  function save() { store.set("sabich-order", JSON.stringify(lines)); }
  function total() { return lines.reduce(function (s, l) { return s + l.q; }, 0); }

  /* ------------------------------------------------------------ l'heure à Marrakech */
  // ?now=2026-12-01T20:00 : heure murale de Marrakech, pour tester (inoffensif)
  function nowMarrakech() {
    var dbg = qs.get("now"), m = dbg && dbg.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (m) {
      var dd = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      return { day: dd.getUTCDay(), min: +m[4] * 60 + +m[5] };
    }
    var p = {};
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    } catch (e) {
      var d = new Date(); // repli : UTC+0
      p = { weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()], hour: String(d.getUTCHours()), minute: String(d.getUTCMinutes()) };
    }
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10) };
  }
  function isOpen(n) { return n.min >= OPEN && n.min < CLOSE; }

  /* créneaux : tous les 15 min, de 10:30 à 18:15 (dernier passage avant 18:30) */
  function slots(n) {
    var out = [];
    if (isOpen(n) && n.min <= CLOSE - 10) out.push({ v: "asap" });
    var start;
    if (n.min < OPEN) start = OPEN;
    else start = Math.ceil((n.min + 15) / STEP) * STEP;
    if (start < OPEN) start = OPEN;
    for (var m = start; m <= LAST; m += STEP) out.push({ v: "today-" + m, day: "today", m: m });
    if (!out.length) for (var k = OPEN; k <= LAST; k += STEP) out.push({ v: "tomorrow-" + k, day: "tomorrow", m: k });
    return out;
  }
  function slotLabel(s, L) {
    var d = T[L];
    if (s.v === "asap") return d.asap;
    var t = L === "fr" ? hhmm(s.m) : hhmm(s.m);
    return (s.day === "today" ? d.todayAt : d.tomorrowAt) + t;
  }
  function slotMsg(v) {
    if (v === "asap") return "dès que possible";
    var p = v.split("-");
    return (p[0] === "today" ? "aujourd'hui vers " : "demain vers ") + hhmm(+p[1]);
  }

  /* ------------------------------------------------------------ la nourriture dans les bacs : SVG seedé, stable */
  function rng(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5; var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var f1 = function (x) { return Math.round(x * 10) / 10; };
  function blob(r, cx, cy, rad, n) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + r() * 0.4, rr = rad * (0.7 + r() * 0.45);
      pts.push(f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr));
    }
    return "M" + pts.join(" L") + " Z";
  }
  function swirl(cx, cy, turns, maxR) {
    var d = "", steps = turns * 28;
    for (var i = 0; i <= steps; i++) {
      var t = i / steps, a = t * turns * Math.PI * 2, rr = 4 + t * maxR;
      d += (i ? " L" : "M") + f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr * 0.92);
    }
    return d;
  }
  var pick = function (r, arr) { return arr[Math.floor(r() * arr.length)]; };
  var rot = function (a, x, y) { return ' transform="rotate(' + f1(a) + " " + f1(x) + " " + f1(y) + ')"'; };
  var FOOD = {
    chou: function (r) {
      var s = '<rect width="200" height="200" fill="#8A1F51"/>';
      for (var i = 0; i < 240; i++) {
        var x = r() * 220 - 10, y = r() * 220 - 10, a = r() * Math.PI, L = 16 + r() * 34;
        var x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, bx = (x + x2) / 2 + (r() - .5) * 26, by = (y + y2) / 2 + (r() - .5) * 26;
        s += '<path d="M' + f1(x) + " " + f1(y) + " Q" + f1(bx) + " " + f1(by) + " " + f1(x2) + " " + f1(y2) + '" stroke="' + pick(r, ["#B0306A", "#C8467F", "#9A245A", "#DB6E9E", "#B0306A"]) + '" stroke-width="' + f1(1.4 + r() * 1.8) + '" stroke-linecap="round" fill="none"/>';
      }
      return s;
    },
    tomate: function (r) {
      var s = '<rect width="200" height="200" fill="#A72A1A"/>';
      for (var y = -6; y < 206; y += 17) for (var x = -6; x < 206; x += 17) {
        var w = 13 + r() * 6, h = 12 + r() * 6, cx = x + r() * 6, cy = y + r() * 6;
        s += "<g" + rot(r() * 40 - 20, cx, cy) + '><rect x="' + f1(cx - w / 2) + '" y="' + f1(cy - h / 2) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="2.5" fill="' + pick(r, ["#D8432E", "#E0533A", "#CC3B25", "#E4613F"]) + '"/>' +
          '<rect x="' + f1(cx - w / 2 + 2.5) + '" y="' + f1(cy - h / 2 + 2) + '" width="' + f1(w * .32) + '" height="2.2" rx="1.1" fill="#F7B09A" opacity=".85"/></g>';
      }
      return s;
    },
    concombre: function (r) {
      var s = '<rect width="200" height="200" fill="#C9DB9A"/>';
      for (var y = -10, row = 0; y < 215; y += 26, row++) for (var x = -10; x < 215; x += 26) {
        var cx = x + (r() - .5) * 12 + (row % 2 ? 13 : 0), cy = y + (r() - .5) * 10, R = 15 + r() * 3;
        s += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(R) + '" fill="#2F5A1E"/>' +
          '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(R - 2.6) + '" fill="#E9F2CB"/>' +
          '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(R * .5) + '" fill="#D3E6A3"/>';
        for (var k = 0; k < 5; k++) {
          var a = k / 5 * Math.PI * 2 + r(), d = R * .32, sx = cx + Math.cos(a) * d, sy = cy + Math.sin(a) * d;
          s += '<ellipse cx="' + f1(sx) + '" cy="' + f1(sy) + '" rx="1.7" ry="1"' + rot(a * 57.3, sx, sy) + ' fill="#F6FAE6"/>';
        }
      }
      return s;
    },
    aubergine: function (r) {
      var s = '<rect width="200" height="200" fill="#2E1822"/>';
      for (var y = 0; y < 215; y += 30) for (var x = 0; x < 215; x += 30) {
        var cx = x + (r() - .5) * 20, cy = y + (r() - .5) * 20, rad = 12 + r() * 8;
        s += '<path d="' + blob(r, cx, cy, rad, 7 + Math.floor(r() * 3)) + '" fill="' + pick(r, ["#5A2E3E", "#4A2B3A", "#663542", "#55302F"]) + '" stroke="#C98B3C" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="' + blob(r, cx - 2, cy - 2, rad * .45, 5) + '" fill="#8A5A3A" opacity=".55"/>';
      }
      return s;
    },
    oignons: function (r) {
      var s = '<rect width="200" height="200" fill="#ECC0CF"/>';
      for (var i = 0; i < 150; i++) {
        var cx = r() * 210 - 5, cy = r() * 210 - 5, R = 7 + r() * 8, a = r() * 360;
        var arc = "M" + f1(cx - R) + " " + f1(cy) + " A" + f1(R) + " " + f1(R) + " 0 0 1 " + f1(cx + R) + " " + f1(cy);
        s += '<path d="' + arc + '"' + rot(a, cx, cy) + ' fill="none" stroke="' + pick(r, ["#C9628A", "#D9789A", "#B84F7A"]) + '" stroke-width="3.6" stroke-linecap="round"/>' +
          '<path d="' + arc + '"' + rot(a, cx, cy) + ' fill="none" stroke="#FBEAF0" stroke-width="1" stroke-linecap="round"/>';
      }
      return s;
    },
    pickles: function (r) {
      var s = '<rect width="200" height="200" fill="#6E7A2C"/>';
      for (var i = 0; i < 46; i++) {
        var cx = r() * 210 - 5, cy = r() * 210 - 5, w = 30 + r() * 18, h = 9 + r() * 4;
        s += "<g" + rot(r() * 180, cx, cy) + '><rect x="' + f1(cx - w / 2) + '" y="' + f1(cy - h / 2) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + f1(h / 2) + '" fill="' + pick(r, ["#9C9A45", "#A9A64E", "#8E8C3A"]) + '" stroke="#55601F" stroke-width="1.2"/>' +
          '<path d="M' + f1(cx - w / 2 + 5) + " " + f1(cy) + " H" + f1(cx + w / 2 - 5) + '" stroke="#D6D28A" stroke-width="1.3" stroke-dasharray="2 4"/></g>';
      }
      return s;
    },
    houmous: function (r) {
      var cx = 92 + r() * 16, cy = 92 + r() * 16, s = '<rect width="200" height="200" fill="#E3C88F"/>';
      s += '<path d="' + swirl(cx, cy, 5, 120) + '" fill="none" stroke="#C9A96A" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
      s += '<path d="' + swirl(cx + 3, cy - 3, 5, 120) + '" fill="none" stroke="#F1DEB0" stroke-width="2.5" stroke-linecap="round"/>';
      s += '<ellipse cx="' + f1(cx) + '" cy="' + f1(cy) + '" rx="17" ry="13" fill="#C99A1E"/><ellipse cx="' + f1(cx - 4) + '" cy="' + f1(cy - 4) + '" rx="5" ry="2.5" fill="#F3D97A"/>';
      for (var i = 0; i < 26; i++) s += '<circle cx="' + f1(cx + (r() - .5) * 110) + '" cy="' + f1(cy + (r() - .5) * 110) + '" r="' + f1(1.2 + r() * 1.6) + '" fill="#B5432A"/>';
      return s;
    },
    tahini: function (r) {
      var s = '<rect width="200" height="200" fill="#D3BA92"/>';
      for (var k = 0; k < 7; k++) {
        var y = 12 + k * 28 + r() * 8, d = "M-5 " + f1(y);
        for (var x = 5, n = 0; x <= 210; x += 14, n++) d += " L" + x + " " + f1(y + (n % 2 ? -7 : 7) + (r() - .5) * 3);
        s += '<path d="' + d + '" fill="none" stroke="#EBDDBF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
      }
      return s;
    },
    labneh: function (r) {
      var cx = 100 + r() * 10, cy = 100 + r() * 10, s = '<rect width="200" height="200" fill="#F3EEE3"/>';
      s += '<path d="' + swirl(cx, cy, 4, 110) + '" fill="none" stroke="#E2D9C6" stroke-width="3" stroke-linecap="round"/>';
      var d = "M" + f1(20 + r() * 20) + " " + f1(40 + r() * 30);
      for (var i = 0; i < 4; i++) d += " Q" + f1(40 + i * 40 + r() * 20) + " " + f1(60 + r() * 90) + " " + f1(60 + i * 40) + " " + f1(80 + r() * 60);
      s += '<path d="' + d + '" fill="none" stroke="#8FA231" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
      for (var j = 0; j < 34; j++) {
        var x = r() * 200, y = r() * 200;
        s += '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="3.2" ry="1.4"' + rot(r() * 180, x, y) + ' fill="#4F7A2A"/>';
      }
      return s;
    },
    grenade: function (r) {
      var s = '<rect width="200" height="200" fill="#4A1219"/>';
      s += '<ellipse cx="' + f1(90 + r() * 20) + '" cy="125" rx="95" ry="70" fill="#561820"/>';
      s += '<path d="M34 46 Q90 22 150 40 Q96 34 40 58 Z" fill="#FFFFFF" opacity=".55"/>';
      s += '<ellipse cx="150" cy="150" rx="7" ry="3.5" fill="#FFFFFF" opacity=".45"/>';
      return s;
    },
    mayoail: function (r) {
      var cx = 100 + r() * 10, cy = 100 + r() * 10, s = '<rect width="200" height="200" fill="#EDE0A6"/>';
      s += '<path d="' + swirl(cx, cy, 5, 115) + '" fill="none" stroke="#D9C77C" stroke-width="4" stroke-linecap="round"/>';
      s += '<path d="' + swirl(cx + 2, cy - 2, 5, 115) + '" fill="none" stroke="#F8F0CC" stroke-width="1.8" stroke-linecap="round"/>';
      return s;
    },
    mayoepi: function (r) {
      var cx = 100 + r() * 10, cy = 100 + r() * 10, s = '<rect width="200" height="200" fill="#E39A4B"/>';
      s += '<path d="' + swirl(cx, cy, 5, 115) + '" fill="none" stroke="#C97A30" stroke-width="4" stroke-linecap="round"/>';
      s += '<path d="' + swirl(cx + 2, cy - 2, 5, 115) + '" fill="none" stroke="#F3BC7E" stroke-width="1.8" stroke-linecap="round"/>';
      for (var i = 0; i < 30; i++) s += '<circle cx="' + f1(r() * 200) + '" cy="' + f1(r() * 200) + '" r="' + f1(.9 + r()) + '" fill="#9E2E16"/>';
      return s;
    },
    epices: function (r) {
      var s = '<rect width="200" height="200" fill="#A9471F"/>';
      for (var i = 0; i < 520; i++) s += '<circle cx="' + f1(r() * 200) + '" cy="' + f1(r() * 200) + '" r="' + f1(.7 + r() * 1.3) + '" fill="' + pick(r, ["#7A2C12", "#C4652E", "#D98A45", "#8E3A18", "#E3B070"]) + '"/>';
      return s;
    }
  };
  var foodCache = {};
  function foodSVG(id, key) {
    var k = id + "|" + key;
    if (!foodCache[k]) foodCache[k] = '<svg class="food" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + FOOD[id](rng("sabich-" + k)) + "</svg>";
    return foodCache[k];
  }

  /* ------------------------------------------------------------ rendu : les bacs */
  function bacHTML(o, tag, extra) {
    return '<' + tag + ' class="bac' + (o.s2 ? " s2" : "") + '"' + (o.w ? ' style="--w:' + o.w + '"' : "") + (extra || "") + '>' +
      '<span class="pan">' + foodSVG(o.food, o.key) + '</span>' +
      '<span class="tag">' + esc(o.label) + (o.sub && o.sub !== o.label ? ' <small>' + esc(o.sub) + '</small>' : "") + '</span>' +
      (tag === "button" ? '<span class="order-no" aria-hidden="true"></span>' : "") +
      '</' + tag + '>';
  }
  function renderHero() {
    $("[data-hero-bacs]").innerHTML = HERO.map(function (h, i) {
      var o;
      if (h.base) o = { food: "aubergine", label: "Aubergine", sub: "Eggplant" };
      else { var g = G[h.g]; o = { food: g.id, label: g.short || g.fr, sub: g.enShort || g.en }; }
      o.w = h.w; o.s2 = h.s2; o.key = "hero" + i;
      return bacHTML(o, "div");
    }).join("");
  }
  function renderTray() {
    $("[data-tray]").innerHTML = GARN.map(function (g) {
      var main = lang === "fr" ? (g.short || g.fr) : (g.enShort || g.en);
      return bacHTML({ food: g.id, key: "tray", label: main }, "button",
        ' type="button" data-g="' + g.id + '" aria-pressed="false" aria-label="' + esc(lang === "fr" ? g.fr : g.en) + '"');
    }).join("");
    syncTray();
  }
  function syncTray() {
    $$("[data-tray] [data-g]").forEach(function (b) {
      var i = cur.garn.indexOf(b.getAttribute("data-g"));
      b.setAttribute("aria-pressed", String(i > -1));
      b.querySelector(".order-no").textContent = i > -1 ? String(i + 1) : "";
    });
  }
  function renderBases() {
    $("[data-bases]").innerHTML = BASES.map(function (b) {
      return '<label class="base"><input type="radio" name="base" value="' + b.id + '"' + (cur.base === b.id ? " checked" : "") + '>' +
        '<span class="base-in"><span class="base-mark" aria-hidden="true"></span><span class="base-name">' + esc(b[lang]) + '</span>' +
        '<span class="base-desc">' + esc(b.d[lang]) + '</span></span></label>';
    }).join("");
  }

  /* la coupe du batbout : demi-disque de pain, couches horizontales dans l'ordre */
  function wave(y, h) {
    var d = "M0 " + (y + h) + " V" + y, seg = 40;
    for (var x = 0; x < 320; x += seg) d += " Q" + (x + seg / 2) + " " + (y - 2.5) + " " + (x + seg) + " " + y;
    return d + " V" + (y + h) + " Z";
  }
  function renderCut() {
    var svg = $("[data-cut]");
    var layers = [];
    if (cur.base) {
      layers.push({ c: B[cur.base].c, base: true });
      if (cur.base === "beef" && cur.egg) layers.push({ c: EGG.c });
      cur.garn.forEach(function (id) { layers.push({ c: G[id].c }); });
    }
    var bottom = 146, top = 26;
    var baseH = 30, n = layers.length - 1;
    var gh = n > 0 ? Math.min(18, (bottom - top - baseH) / n) : 0;
    var y = bottom + 4, html = "";
    layers.forEach(function (l, i) {
      var h = l.base ? baseH : gh;
      y -= h;
      html += '<path class="layer" d="' + wave(y, h + 3) + '" fill="' + l.c + '"/>';
    });
    svg.innerHTML =
      '<defs><clipPath id="inside"><path d="M28 14 H292 A132 132 0 0 1 28 14 Z"/></clipPath></defs>' +
      '<path class="crust" d="M14 14 H306 A146 146 0 0 1 14 14 Z"/>' +
      '<path class="crumb" d="M28 14 H292 A132 132 0 0 1 28 14 Z"/>' +
      '<g clip-path="url(#inside)">' + (layers.length ? html : '<path class="ghost" d="M0 118 H320 M0 96 H320 M0 74 H320"/>') + '</g>' +
      '<path d="M14 14 H306" stroke="#A86F2C" stroke-width="2"/>';
    var cap = $("[data-cut-caption]"), d = T[lang];
    if (!cur.base) { cap.textContent = d.cutEmpty; return; }
    var parts = [B[cur.base].layer[lang]];
    if (cur.base === "beef" && cur.egg) parts.push(EGG[lang]);
    cur.garn.forEach(function (id) { parts.push((lang === "fr" ? G[id].fr : G[id].en).toLowerCase()); });
    cap.innerHTML = "<b>" + esc(B[cur.base][lang]) + "</b><br>" + esc(parts.slice(1).length ? parts.slice(1).join(", ") : d.cutNoGarn);
  }

  /* ------------------------------------------------------------ la commande */
  function lineName(l, L) {
    var b = B[l.base];
    return b[L] + (l.base === "beef" && l.egg ? " + " + EGG[L] : "");
  }
  function renderOrder() {
    var d = T[lang];
    $("[data-lines]").innerHTML = lines.map(function (l, i) {
      var g = l.garn.map(function (id) { return (lang === "fr" ? G[id].fr : G[id].en).toLowerCase(); }).join(", ");
      var strip = [B[l.base].c].concat(l.base === "beef" && l.egg ? [EGG.c] : [], l.garn.map(function (id) { return G[id].c; }))
        .map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("");
      return '<li><span class="line-name">' + l.q + ' × ' + esc(lineName(l, lang)) + '</span>' +
        '<span class="line-g">' + esc(g || "—") + '</span><span class="line-strip" aria-hidden="true">' + strip + '</span>' +
        '<button type="button" class="line-x" data-rm="' + i + '">' + esc(d.remove) + '<span class="sr"> ' + esc(lineName(l, lang)) + '</span></button></li>';
    }).join("");
    $("[data-empty]").hidden = lines.length > 0;
    var n = total();
    $("[data-order-n]").textContent = d.count(n);
    $$("[data-count]").forEach(function (el) { el.textContent = n; });
  }
  function renderSides() {
    var checked = $$("[data-sides] input:checked").map(function (i) { return i.value; });
    $("[data-sides]").innerHTML = SIDES.map(function (s) {
      return '<label><input type="checkbox" name="side" value="' + s.id + '"' + (checked.indexOf(s.id) > -1 ? " checked" : "") + '> <span>' + esc(s[lang]) + '</span></label>';
    }).join("");
  }
  function syncAdd() {
    $("[data-add]").disabled = !cur.base;
    $("[data-egg]").hidden = cur.base !== "beef";
    $("[data-egg-input]").checked = cur.egg;
    $("[data-qty-out]").textContent = cur.q;
  }
  function addCurrent() {
    if (!cur.base) return false;
    lines.push({ base: cur.base, garn: cur.garn.slice(), egg: cur.base === "beef" && cur.egg, q: cur.q });
    save();
    cur = { base: null, garn: [], egg: false, q: 1 };
    renderBases(); syncTray(); renderCut(); syncAdd(); renderOrder();
    $("[data-live]").textContent = T[lang].added(total());
    return true;
  }

  function buildMessage(f) {
    var out = ["Bonjour sabich ! Je voudrais commander :", ""];
    lines.forEach(function (l) {
      var b = B[l.base];
      out.push("• " + l.q + " × " + b.msg + (l.base === "beef" && l.egg ? " + œuf dur" : ""));
      out.push("   garnitures : " + (l.garn.length ? l.garn.map(function (id) { return G[id].fr.toLowerCase(); }).join(", ") : "comme vous le faites"));
    });
    if (f.sides.length) {
      out.push("");
      out.push("À côté : " + f.sides.map(function (id) { return SIDES.filter(function (s) { return s.id === id; })[0].msg; }).join(", "));
    }
    out.push("");
    out.push("Prénom : " + f.name);
    out.push(f.mode === "bench" ? "Sur place, sur le banc" : "À emporter");
    out.push("Passage : " + slotMsg(f.slot) + " (heure de Marrakech)");
    out.push("");
    out.push("Pouvez-vous me confirmer le total ? Merci !");
    if (lang === "en") out.push("(Client anglophone)");
    return out.join("\n");
  }
  function waURL(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  /* ------------------------------------------------------------ statut, parasol, horaires */
  var wasOpen = null;
  function tick() {
    var n = nowMarrakech(), open = isOpen(n), d = T[lang];
    $("[data-status]").textContent = open ? d.open : d.closed;
    var p = $("[data-parasol]");
    if (wasOpen !== open) {
      p.classList.toggle("is-open", open);
      p.classList.toggle("is-closed", !open);
      if (!open && !reduced) {
        p.classList.add("is-folding");
        setTimeout(function () { p.classList.remove("is-folding"); }, 1000);
      }
      wasOpen = open;
    }
    var cn = $("[data-closed-note]"); cn.hidden = open; cn.textContent = d.closedNote;
    renderHours(n);
    renderSlots(n);
  }
  function renderHours(n) {
    var d = T[lang];
    $("[data-hours]").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (i) {
      var today = i === n.day;
      return '<tr' + (today ? ' class="is-today"' : "") + '><th scope="row">' + d.days[i] + (today ? '<span class="today-lbl">' + d.today + '</span>' : "") + '</th><td>' + d.hours + '</td></tr>';
    }).join("");
  }
  var lastSlotsKey = "";
  function renderSlots(n) {
    var list = slots(n), sel = $("[data-slot]"), key = lang + list.map(function (s) { return s.v; }).join(",");
    if (key === lastSlotsKey) return;
    lastSlotsKey = key;
    var prev = sel.value;
    sel.innerHTML = list.map(function (s) { return '<option value="' + s.v + '">' + esc(slotLabel(s, lang)) + '</option>'; }).join("");
    if (prev && list.some(function (s) { return s.v === prev; })) sel.value = prev;
  }

  /* ------------------------------------------------------------ langue */
  function applyLang() {
    var d = T[lang];
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (typeof d[k] === "string") el.textContent = d[k]; });
    $$("[data-i18n-html]").forEach(function (el) { var k = el.getAttribute("data-i18n-html"); if (typeof d[k] === "string") el.textContent = d[k]; });
    $$("[data-i18n-aria]").forEach(function (el) { var k = el.getAttribute("data-i18n-aria"); if (d[k]) el.setAttribute("aria-label", d[k]); });
    $$("[data-i18n-alt]").forEach(function (el) { var k = el.getAttribute("data-i18n-alt"); if (d[k]) el.setAttribute("alt", d[k]); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    var hello = waURL(lang === "fr" ? "Bonjour sabich !" : "Bonjour sabich ! (Client anglophone) Hello!");
    $$("[data-wa-hello], [data-wa-bar]").forEach(function (a) { a.href = hello; });
    var r = REVIEWS[lang];
    var list = $("[data-papers]");
    list.style.setProperty("--n", r.length);
    var rot = [-1, 0.8, -0.6, 1];
    list.innerHTML = r.map(function (x, i) {
      return '<li class="paper" style="--r:' + rot[i % 4] + 'deg"><figure><blockquote lang="' + lang + '">« ' + esc(x.t) + ' »</blockquote>' +
        '<figcaption>' + esc(x.a) + ' <span>· Google, ' + esc(x.d) + '</span></figcaption></figure></li>';
    }).join("");
    if (lang === "en") list.innerHTML = list.innerHTML.replace(/« /g, "“").replace(/ »/g, "”");
    lastSlotsKey = "";
    renderBases(); renderTray(); renderCut(); renderSides(); renderOrder(); syncAdd(); tick();
  }

  /* ------------------------------------------------------------ événements */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var lb = t.closest("[data-lang]");
    if (lb) { lang = lb.getAttribute("data-lang"); store.set("sabich-lang", lang); applyLang(); return; }
    if (t.closest("[data-demo-close]")) { $("[data-demo]").hidden = true; store.set("sabich-demo", "off"); return; }
    var gb = t.closest("[data-g]");
    if (gb) {
      var id = gb.getAttribute("data-g"), i = cur.garn.indexOf(id), name = lang === "fr" ? G[id].fr : G[id].en;
      if (i > -1) { cur.garn.splice(i, 1); $("[data-live]").textContent = T[lang].layerRemoved(name); }
      else { cur.garn.push(id); $("[data-live]").textContent = T[lang].layerAdded(name, cur.garn.length + 1); }
      syncTray(); renderCut();
      return;
    }
    var q = t.closest("[data-qty]");
    if (q) { cur.q = Math.max(1, Math.min(20, cur.q + +q.getAttribute("data-qty"))); syncAdd(); return; }
    if (t.closest("[data-add]")) { addCurrent(); return; }
    var rm = t.closest("[data-rm]");
    if (rm) { lines.splice(+rm.getAttribute("data-rm"), 1); save(); renderOrder(); return; }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "base") { cur.base = t.value; if (cur.base !== "beef") cur.egg = false; renderCut(); syncAdd(); }
    if (t.hasAttribute("data-egg-input")) { cur.egg = t.checked; renderCut(); }
  });
  $("[data-form]").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("[data-error]"), d = T[lang];
    if (!lines.length && cur.base) addCurrent();
    var name = $("#f-name").value.trim();
    if (!lines.length) { err.textContent = d.errLines; err.hidden = false; return; }
    if (!name) { err.textContent = d.errName; err.hidden = false; $("#f-name").focus(); return; }
    err.hidden = true;
    var f = {
      name: name,
      mode: ($("[name=mode]:checked") || {}).value || "away",
      slot: $("[data-slot]").value,
      sides: $$("[data-sides] input:checked").map(function (i) { return i.value; })
    };
    var url = waURL(buildMessage(f));
    window.__sabichLastWA = url;
    window.open(url, "_blank", "noopener");
  });

  if (store.get("sabich-demo") === "off") $("[data-demo]").hidden = true;
  renderHero();
  applyLang();
  setInterval(tick, 30000);
})();
