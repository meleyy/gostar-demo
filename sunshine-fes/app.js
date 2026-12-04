/* Sunshine, Fès — panorama horaire, carte, réservation WhatsApp. Vanilla, sans build. */
(() => {
  'use strict';

  const TZ = 'Africa/Casablanca';
  const LAT = 34.0628, LNG = -4.982;
  const OPEN = 12 * 60, CLOSE = 22 * 60;
  const WA = '212663811828';
  const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Sunshine Restaurant rooftop, 206 Derb Jamala, Talaa Kebira, Fès');
  const params = new URLSearchParams(location.search);

  /* ================= textes ================= */
  const T = {
    fr: {
      demo: 'Proposition de site réalisée par Go Star pour Sunshine — aperçu non officiel', demoS: 'Proposition Go Star pour Sunshine — aperçu non officiel', close: 'Fermer',
      sceneAlt: "Les toits de la médina de Fès vus depuis le rooftop de Sunshine, avec le Borj Nord sur la colline. Le soleil du logo Sunshine se place dans le ciel selon l'heure à Fès.",
      what: 'Coffee & restaurant · Rooftop', rating: '4,8 sur Google · 1 344 avis',
      goBook: 'Réserver au rooftop →', goMenu: 'La carte ↓',
      open: 'Ouvert', closed: 'Fermé', until: "jusqu'à 22:00",
      ssToday: t => `coucher du soleil aujourd'hui à ${t}`, ssDone: t => `soleil couché à ${t}`, ssNow: t => `le soleil se couche à ${t}`,
      relight: 'on rallume le soleil à 12:00', clock: t => `il est ${t} à Fès`,
      menuTitle: 'La carte', menuLede: "Ce qu'on mange sur les terrasses, de midi au soir : cuisine marocaine de famille, quelques pâtes, des pancakes, et beaucoup de choses à boire.",
      menuNote: 'Prix indicatifs en dirhams (DH), relevés sur la carte du restaurant.',
      bookTitle: 'Votre table au rooftop', bookLede: "Touchez l'étage où vous aimeriez vous asseoir, choisissez le jour et l'heure : la demande part sur WhatsApp, le restaurant vous répond.",
      noPref: 'Pas de préférence', coupeCap: 'Coupe schématique de la maison — un souhait de place, pas une garantie.',
      fDate: 'Jour', fTime: 'Heure', fPeople: 'Personnes', fName: 'Prénom', fNote: 'Note', optional: '(facultatif)',
      notePh: 'Anniversaire, végétarien, poussette…', nameErr: 'Indiquez votre prénom pour que le restaurant sache à qui répondre.',
      minus: 'Une personne de moins', plus: 'Une personne de plus',
      preview: 'Aperçu du message', send: 'Envoyer la demande sur WhatsApp',
      sendFoot: "Réservation confirmée par le restaurant sur WhatsApp. Rien n'est réservé tant qu'ils n'ont pas répondu.",
      tip: (ss, s) => `Coucher du soleil ce jour-là : <strong>${ss}</strong> — prenez ${s} pour la vue.`,
      tipLate: ss => `Coucher du soleil ce jour-là : <strong>${ss}</strong>.`,
      noSlot: "Plus de créneau aujourd'hui : choisissez un autre jour.",
      today: "Aujourd'hui", tomorrow: 'Demain',
      whyTitle: "Ce qu'on vient chercher",
      why1: 'La vue sur les toits de la médina et, le soir, le Borj Nord allumé sur sa colline.',
      why1s: 'Plus on monte, plus on voit : la terrasse du haut est la plus demandée.',
      why2: 'Un thé à la menthe pendant que le soleil descend sur les terrasses.',
      why2s: t => `Ce soir, le soleil se couche à ${t} à Fès. Venez une demi-heure avant.`,
      why3: 'Une cuisine de famille : tajines, couscous, harira, pastilla.',
      why3s: "« Family kitchen », c'est ainsi qu'ils se présentent. Et une limonade au gingembre quand il fait chaud.",
      revTitle: "Ce qu'ils disent", revScore: 'sur Google<br>1 344 avis', revSrc: "Extraits d'avis Google, cités tels quels, dans leur langue.",
      findTitle: 'Pour nous trouver', findLede: 'Dans la médina, demandez la Talaa Kebira ; nous sommes à quelques minutes de la médersa Bou Inania.',
      planInania: 'Médersa Bou Inania', planCap: "Plan schématique, pas à l'échelle.",
      route: 'Itinéraire Google Maps →', hoursTitle: 'Horaires', contactTitle: 'Contact', phone: 'Téléphone',
      footLine: '· coffee & restaurant · rooftop · 206 Derb Jamala, Talaa Kebira, Fès · tous les jours 12:00-22:00',
      footDemo: "Maquette proposée par Go Star — aperçu non officiel. Logo redessiné d'après celui du restaurant, à valider. Photos : Unsplash.",
      barBook: 'Réserver', barRoute: 'Itinéraire',
      days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
      daysShort: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
      months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
      hoursRow: '12:00 – 22:00',
      levels: { top: 'Terrasse du haut', cov: 'Terrasse couverte', mid: 'Étage', low: 'Salle du bas' },
      levelsMsg: { top: 'sur la terrasse du haut', cov: 'sur la terrasse couverte', mid: "à l'étage", low: 'dans la salle du bas' },
      msg: (o) => `Bonjour, je voudrais réserver une table pour ${o.n} ${o.n > 1 ? 'personnes' : 'personne'} le ${o.day} à ${o.time}${o.lvl ? ', de préférence ' + o.lvl : ''}.\nPrénom : ${o.name || '…'}${o.note ? '\nNote : ' + o.note : ''}\nMerci !`,
      photoTajine: "Tajine d'agneau aux pruneaux, il est à la carte (photo d'illustration).",
      photoTea: "Thé à la menthe versé de haut (photo d'illustration).",
      sub: { milk: 'Milkshakes', soda: 'Sodas & eaux' }
    },
    en: {
      demo: 'Website proposal made by Go Star for Sunshine — unofficial preview', demoS: 'Go Star proposal for Sunshine — unofficial preview', close: 'Close',
      sceneAlt: "The rooftops of the Fez medina seen from Sunshine's rooftop, with Borj Nord on the hill. The Sunshine logo sun sits in the sky according to the time in Fez.",
      what: 'Coffee & restaurant · Rooftop', rating: '4.8 on Google · 1,344 reviews',
      goBook: 'Book the rooftop →', goMenu: 'The menu ↓',
      open: 'Open', closed: 'Closed', until: 'until 22:00',
      ssToday: t => `sunset today at ${t}`, ssDone: t => `sun set at ${t}`, ssNow: t => `the sun sets at ${t}`,
      relight: "we switch the sun back on at 12:00", clock: t => `it is ${t} in Fez`,
      menuTitle: 'The menu', menuLede: 'What we eat on the terraces from noon to night: Moroccan family cooking, a few pasta dishes, pancakes and plenty to drink.',
      menuNote: "Indicative prices in dirhams (DH), taken from the restaurant's printed menu.",
      bookTitle: 'Your table on the rooftop', bookLede: "Tap the floor you'd like to sit on, pick the day and time: the request goes out on WhatsApp and the restaurant replies.",
      noPref: 'No preference', coupeCap: 'Simplified cross-section of the house — a seating wish, not a guarantee.',
      fDate: 'Day', fTime: 'Time', fPeople: 'Guests', fName: 'First name', fNote: 'Note', optional: '(optional)',
      notePh: 'Birthday, vegetarian, pushchair…', nameErr: 'Add your first name so the restaurant knows who to reply to.',
      minus: 'One guest fewer', plus: 'One guest more',
      preview: 'Message preview', send: 'Send the request on WhatsApp',
      sendFoot: 'Your booking is confirmed by the restaurant on WhatsApp. Nothing is booked until they reply.',
      tip: (ss, s) => `Sunset that day: <strong>${ss}</strong> — come at ${s} for the view.`,
      tipLate: ss => `Sunset that day: <strong>${ss}</strong>.`,
      noSlot: 'No time slots left today: pick another day.',
      today: 'Today', tomorrow: 'Tomorrow',
      whyTitle: 'Why people come',
      why1: 'The view over the medina rooftops and, at night, Borj Nord lit up on its hill.',
      why1s: 'The higher you climb, the more you see: the top terrace is the one everybody asks for.',
      why2: 'A glass of mint tea while the sun goes down over the terraces.',
      why2s: t => `Tonight the sun sets at ${t} in Fez. Come half an hour before.`,
      why3: 'Family cooking: tagines, couscous, harira, pastilla.',
      why3s: "“Family kitchen” is how they describe themselves. And a ginger lemonade when it's hot.",
      revTitle: 'What guests say', revScore: 'on Google<br>1,344 reviews', revSrc: 'Excerpts from Google reviews, quoted as written, in their original language.',
      findTitle: 'Finding us', findLede: 'In the medina, ask for Talaa Kebira; we are a few minutes from the Bou Inania madrasa.',
      planInania: 'Bou Inania madrasa', planCap: 'Simplified map, not to scale.',
      route: 'Directions on Google Maps →', hoursTitle: 'Opening hours', contactTitle: 'Contact', phone: 'Phone',
      footLine: '· coffee & restaurant · rooftop · 206 Derb Jamala, Talaa Kebira, Fez · every day 12:00-22:00',
      footDemo: "Mock-up proposed by Go Star — unofficial preview. Logo redrawn from the restaurant's own, to be approved. Photos: Unsplash.",
      barBook: 'Book', barRoute: 'Directions',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      hoursRow: '12:00 – 22:00',
      levels: { top: 'Top terrace', cov: 'Covered terrace', mid: 'First floor', low: 'Ground floor' },
      levelsMsg: { top: 'on the top terrace', cov: 'on the covered terrace', mid: 'on the first floor', low: 'on the ground floor' },
      msg: (o) => `Hello, I would like to book a table for ${o.n} ${o.n > 1 ? 'people' : 'person'} on ${o.day} at ${o.time}${o.lvl ? ', preferably ' + o.lvl : ''}.\nName: ${o.name || '…'}${o.note ? '\nNote: ' + o.note : ''}\nThank you! (client parle anglais)`,
      photoTajine: 'Lamb tagine with prunes, on the menu (illustrative photo).',
      photoTea: 'Mint tea poured from high (illustrative photo).',
      sub: { milk: 'Milkshakes', soda: 'Soft drinks & water' }
    }
  };

  /* ================= carte (info.json) ================= */
  // [fr, en, prix, glose fr, glose en]
  const MENU = [
    { id: 'entrees', fr: 'Entrées', en: 'Starters', items: [
      ['Falafel bowl', 'Falafel bowl', 70, 'Concombre, tomate, laitue', 'Cucumber, tomato, lettuce'],
      ['Sunshine salad', 'Sunshine salad', 65, 'Olives, pommes de terre, carotte, zaâlouk', 'Olives, potato, carrot, zaalouk'],
      ['Salade marocaine', 'Moroccan salad', 55, 'Oignon, concombre, tomate, maïs', 'Onion, cucumber, tomato, sweetcorn']
    ]},
    { id: 'soupes', fr: 'Soupes', en: 'Soups', items: [
      ['Harira', 'Harira', 40, null, null, 'Soupe de tomate, lentilles et pois chiches, servie avec chebakiya (gâteau au miel), une datte et du pain.', 'Tomato, lentil and chickpea soup, served with chebakiya (honey pastry), a date and bread.'],
      ['Soupe de légumes de saison', 'Seasonal vegetable soup', 30]
    ]},
    { id: 'tajines', fr: 'Tajines', en: 'Tagines', tall: true, photo: 'tajine', items: [
      ['Poulet citron-olives', 'Chicken, preserved lemon & olives', 70],
      ['Poulet aux légumes de saison', 'Chicken & seasonal vegetables', 75],
      ['Agneau aux pruneaux', 'Lamb with prunes', 85],
      ['Agneau aux légumes de saison', 'Lamb & seasonal vegetables', 85],
      ['Agneau aux abricots', 'Lamb with apricots', 90],
      ['Légumes de saison', 'Seasonal vegetables', 60],
      ['Kefta aux œufs', 'Kefta meatballs with eggs', 75],
      ['Mrouzia', 'Mrouzia', 100, null, null, "Agneau confit au miel, raisins secs et amandes, parfumé au ras el hanout ; le tajine des fêtes.", 'Lamb slow-cooked with honey, raisins and almonds, spiced with ras el hanout; the festive tagine.']
    ]},
    { id: 'couscous', fr: 'Couscous', en: 'Couscous', items: [
      ['Poulet aux légumes', 'Chicken & vegetables', 85],
      ['Poulet tfaya', 'Chicken tfaya', 85, null, null, 'Tfaya : oignons caramélisés et raisins secs, sucré-salé.', 'Tfaya: caramelised onions and raisins, sweet and savoury.'],
      ['Agneau aux légumes', 'Lamb & vegetables', 80],
      ['Agneau tfaya', 'Lamb tfaya', 80],
      ['Légumes', 'Vegetables', 70]
    ]},
    { id: 'pastilla', fr: 'Pastilla', en: 'Pastilla', items: [
      ['Poulet', 'Chicken', 85, 'Œufs, amandes', 'Eggs, almonds', 'Feuilles de brick croustillantes, farce sucrée-salée, cannelle et sucre glace sur le dessus.', 'Crisp layered pastry, sweet-savoury filling, cinnamon and icing sugar on top.'],
      ['Légumes', 'Vegetables', 75],
      ['Fruits de mer', 'Seafood', 85, 'Aux vermicelles', 'With vermicelli']
    ]},
    { id: 'pates', fr: 'Pâtes', en: 'Pasta', items: [
      ['Napolitaine', 'Napoletana', 70],
      ['Bolognaise', 'Bolognese', 80],
      ['Carbonara', 'Carbonara', 85, 'Poulet, dinde fumée', 'Chicken, smoked turkey']
    ]},
    { id: 'desserts', fr: 'Desserts', en: 'Desserts', items: [
      ['Pâtisseries marocaines', 'Moroccan pastries', 40],
      ['Sunshine dessert', 'Sunshine dessert', 50],
      ['Pancakes Nutella banane', 'Nutella & banana pancakes', 40],
      ['Pancakes amlou noix', 'Amlou & walnut pancakes', 50, null, null, "Amlou : pâte d'amandes grillées, huile d'argan et miel.", 'Amlou: toasted almond paste with argan oil and honey.']
    ]},
    { id: 'chaud', fr: 'Thés & cafés', en: 'Teas & coffees', drink: true, photo: 'tea', items: [
      ['Thé à la menthe', 'Mint tea', 20],
      ['Thé aux herbes marocain', 'Moroccan herb tea', 20],
      ['Thé louiza (verveine)', 'Louiza tea (lemon verbena)', 20],
      ['Espresso', 'Espresso', 25],
      ['Café au lait', 'Café au lait', 25],
      ['Café marocain épicé', 'Spiced Moroccan coffee', 25],
      ['Americano', 'Americano', 25],
      ['Chocolat chaud', 'Hot chocolate', 30],
      ['Lait chaud au miel', 'Hot milk with honey', 30],
      ['Gingembre chaud, miel', 'Hot ginger & honey', 35],
      ['Gingembre chaud, citron', 'Hot ginger & lemon', 35]
    ]},
    { id: 'jus', fr: 'Jus & smoothies', en: 'Juices & smoothies', drink: true, tall: true, items: [
      ['Orange pressée', 'Fresh orange juice', 25],
      ['Limonade gingembre', 'Ginger lemonade', 35],
      ['Limonade menthe', 'Mint lemonade', 35],
      ['Smoothie fruits', 'Fruit smoothie', 35],
      ['Smoothie carotte-gingembre', 'Carrot & ginger smoothie', 35],
      ['Smoothie banane', 'Banana smoothie', 30],
      ['Smoothie avocat', 'Avocado smoothie', 35],
      ['Smoothie betterave', 'Beetroot smoothie', 35],
      ['Café glacé', 'Iced coffee', 35],
      ['Lassi banane', 'Banana lassi', 35],
      { sub: 'milk' },
      ['Avocat · Oreo · chocolat · datte · amande', 'Avocado · Oreo · chocolate · date · almond', 35],
      ['Banane', 'Banana', 30],
      { sub: 'soda' },
      ['Coca, Sprite, Poms, Hawaï, Schweppes', 'Coke, Sprite, Poms, Hawaï, Schweppes', 20],
      ['Eau, grande / petite', 'Water, large / small', '20 / 15']
    ]}
  ];

  const PHOTOS = {
    tajine: 'https://images.unsplash.com/photo-1643019237176-8ae0859f1123?w=700&q=75&auto=format&fit=crop',
    tea: 'https://images.unsplash.com/photo-1591299089616-c9604047b1a6?w=700&q=75&auto=format&fit=crop'
  };

  // avis Google relevés dans info.json, texte original
  const REVIEWS = [
    { a: 'Pierre-Charles D.', l: 'fr', t: 'Nous sommes allés sur le Rooftop et le soleil nous a bien réchauffé. La vue est magnifique…' },
    { a: 'Ben & Syl', l: 'fr', t: 'Très belle vue sur le borj, nous l’avons fait le soir, il était illuminé, c’était magnifique.' },
    { a: 'Clothilde M.', l: 'fr', t: 'Superbe terasse avec une vue magnifique. En soirée, il y fait bon vivre et ambiance calme.' },
    { a: 'Mark F.', l: 'en', t: 'Soup was piping hot and tasty. Lamb couscous was the best I’ve had so far in Morocco. Views from the rooftop at night are great.' }
  ];

  /* ================= heure de Fès ================= */
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function partsOf(date) {
    const o = {};
    for (const p of fmt.formatToParts(date)) o[p.type] = p.value;
    return { y: +o.year, m: +o.month, d: +o.day, min: (+o.hour % 24) * 60 + +o.minute };
  }
  const forced = (() => {
    const v = params.get('now');
    const m = v && v.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})/);
    return m ? { y: +m[1], m: +m[2], d: +m[3], min: +m[4] * 60 + +m[5] } : null;
  })();
  const fesNow = () => forced || partsOf(new Date());
  const dow = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const addDays = (p, n) => { const t = new Date(Date.UTC(p.y, p.m - 1, p.d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
  const hhmm = min => String(Math.floor(min / 60) % 24).padStart(2, '0') + ':' + String(Math.round(min) % 60).padStart(2, '0');

  // décalage du fuseau ce jour-là, d'après Intl (pas de correction manuelle)
  function tzOffset(y, m, d) {
    const p = partsOf(new Date(Date.UTC(y, m - 1, d, 12)));
    let off = p.min - 720;
    if (p.d !== d) off += p.d > d || (p.d === 1 && d > 27) ? 1440 : -1440;
    return off;
  }
  // coucher du soleil, formule NOAA simplifiée, en minutes heure de Fès
  function sunset(y, m, d) {
    const N = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
    const g = 2 * Math.PI / 365 * (N - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const r = Math.PI / 180;
    const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(LAT * r) * Math.cos(de)) - Math.tan(LAT * r) * Math.tan(de)) / r;
    return 720 - 4 * (LNG - ha) - eq + tzOffset(y, m, d);
  }

  /* ================= langue ================= */
  let lang = (params.get('lang') || localStorage.getItem('sunshine-lang') || 'fr') === 'en' ? 'en' : 'fr';
  const L = () => T[lang];

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = L()[el.dataset.i18n];
      if (typeof v === 'string') { if (v.includes('<br>')) el.innerHTML = v; else el.textContent = v; }
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', L()[el.dataset.i18nAria]));
    document.querySelectorAll('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', L()[el.dataset.i18nPh]));
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.title = lang === 'fr' ? 'Sunshine · Coffee & restaurant, rooftop · Talaa Kebira, Fès' : 'Sunshine · Coffee & restaurant, rooftop · Talaa Kebira, Fez';
    renderMenu(); renderReviews(); renderHours(); renderCoupeLabels(); fillDates(true); tick();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; try { localStorage.setItem('sunshine-lang', lang); } catch (e) {}
    applyLang();
  }));

  /* ================= SVG utilitaires ================= */
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const f1 = n => Math.round(n * 10) / 10;

  /* ================= palettes du ciel (aplats) ================= */
  const PAL = {
    day:     { sky: ['#E8CC98', '#EDD7AC', '#F1E0BC', '#F4E8D0'], hill: ['#C9B992', '#BBA97F'], olive: '#8C8A5A', borj: ['#C7A97E', '#B39469'], bwin: '#8F7350',
               far: ['#DCC5A0', '#D1B98F'], mid: ['#CDAF86', '#BC9D72'], near: ['#BD9468', '#A98156'], win: ['#A8885F', '#8E6D48'], lit: null,
               mina: ['#EFE5D2', '#DCCDB2'], green: '#4F7F60', tank: '#5E4B3C', star: null },
    sunset:  { sky: ['#B9614E', '#CF7860', '#E2916B', '#EEAA77'], hill: ['#B06A55', '#9C5B48'], olive: '#7A4A3A', borj: ['#A65F49', '#934F3B'], bwin: '#6E3A2B',
               far: ['#BC7C61', '#AF7056'], mid: ['#A2614A', '#91543F'], near: ['#83493A', '#733E31'], win: ['#6B3A2D', '#5E3226'], lit: '#F2B53A',
               mina: ['#D09A7D', '#BE876B'], green: '#4F5E48', tank: '#4A2A22', star: null },
    evening: { sky: ['#141B32', '#19223D', '#202B4A', '#283558'], hill: ['#27314F', '#212A45'], olive: '#1A2137', borj: ['#D49A47', '#B37B33'], bwin: '#FFE29A',
               far: ['#2A3355', '#252E4D'], mid: ['#212A47', '#1C2440'], near: ['#192039', '#151B31'], win: ['#141A30', '#11172A'], lit: '#F2B53A',
               mina: ['#3A456A', '#2F3A5C'], green: '#2C4A47', tank: '#10152A', star: '#E9DFCF' },
    closed:  { sky: ['#0E1325', '#11172C', '#151C34', '#19213B'], hill: ['#1A2139', '#161C31'], olive: '#12182A', borj: ['#1E2642', '#1A213A'], bwin: '#141a30',
               far: ['#1B223B', '#181E35'], mid: ['#161C31', '#13192C'], near: ['#11162A', '#0E1324'], win: ['#0D1222', '#0B0F1D'], lit: null,
               mina: ['#232B47', '#1E2640'], green: '#1C2B33', tank: '#0B0F1D', star: '#9AA1B8' }
  };

  /* ================= panorama ================= */
  const scene = document.getElementById('scene');
  let P = null; // références du panorama courant

  function buildPanorama() {
    const W = Math.max(320, scene.clientWidth), H = Math.max(320, scene.clientHeight);
    const mob = W < 700;
    const R = rng(206);
    const k = mob ? 0.78 : Math.min(1.25, Math.max(.8, W / 1440));
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', role: 'presentation' });
    const defs = el('defs', {}, svg);

    // motif zellige : octogones blancs + petits carrés cobalt
    const zs = mob ? 12 : 19;
    const pat = el('pattern', { id: 'zel', width: zs, height: zs, patternUnits: 'userSpaceOnUse', patternTransform: 'matrix(1 0 0 0.45 0 0)' }, defs);
    el('rect', { width: zs, height: zs, fill: '#1F4AA8' }, pat);
    const c = zs * .29;
    el('path', { d: `M${c} 0.6H${zs - c}L${zs - 0.6} ${c}V${zs - c}L${zs - c} ${zs - 0.6}H${c}L0.6 ${zs - c}V${c}Z`, fill: '#F2EFE6' }, pat);
    el('path', { d: `M${zs / 2} ${zs * .2}L${zs * .8} ${zs / 2}L${zs / 2} ${zs * .8}L${zs * .2} ${zs / 2}Z`, fill: 'none', stroke: '#DAD3C4', 'stroke-width': .8 }, pat);

    const G = name => el('g', { 'data-l': name }, svg);
    const gSky = G('sky'), gStars = G('stars'), gSun = el('g', { class: 'sun' }, svg), gHill = G('hill'), gBorj = G('borj'),
          gFar = G('far'), gMid = G('mid'), gNear = G('near'), gFront = G('front');

    // ---- ciel : 4 bandes nettes, plus serrées vers l'horizon
    const horizon = H * (mob ? 0.50 : 0.58);
    const cuts = [0, .40, .66, .84, 1.06].map(t => t * horizon);
    const skyRects = [];
    for (let i = 0; i < 4; i++) skyRects.push(el('rect', { x: 0, y: f1(cuts[i]), width: W, height: f1((i === 3 ? H : cuts[i + 1]) - cuts[i] + 1) }, gSky));
    const stars = [];
    for (let i = 0; i < (mob ? 14 : 26); i++) {
      const x = R() * W, y = R() * horizon * .62, s = R() < .25 ? 1.6 : 1;
      stars.push(el('rect', { x: f1(x), y: f1(y), width: s * 1.6, height: s * 1.6 }, gStars));
    }

    // ---- collines : gauche douce, droite haute (Borj Nord)
    const bx = W * (mob ? 0.80 : 0.80), crest = H * (mob ? 0.355 : 0.395);
    const hillY = x => {
      const vx = (x - W * (mob ? .42 : .43)) / (W * (mob ? .16 : .13));
      const left = H * (mob ? .455 : .52) + Math.sin(x / W * 5.2 + .6) * H * .014 + Math.exp(-vx * vx) * H * (mob ? .12 : .12);
      const d = (x - bx) / (W * (mob ? .32 : .26));
      const bump = Math.exp(-d * d * 1.25) * (left - crest);
      return left - bump + (x < bx ? 0 : (x - bx) / W * H * .05);
    };
    let hp = `M0 ${H}`;
    for (let x = 0; x <= W + 8; x += 8) hp += `L${x} ${f1(hillY(x))}`;
    hp += `L${W} ${H}Z`;
    const hill1 = el('path', { d: hp }, gHill);
    // seconde colline plus proche, à gauche
    let hp2 = `M0 ${H}`;
    for (let x = 0; x <= W + 8; x += 8) {
      const y = H * (mob ? .49 : .56) - Math.exp(-Math.pow((x - W * .1) / (W * .2), 2)) * H * .045 + Math.max(0, (x - W * .26)) / W * H * .4;
      hp2 += `L${x} ${f1(y)}`;
    }
    hp2 += `L${W} ${H}Z`;
    const hill2 = el('path', { d: hp2 }, gHill);
    // quelques touffes d'oliviers en aplat, sur les pentes
    let od = '';
    const tufts = mob ? [.08, .16, .66, .9, .95] : [.05, .11, .19, .58, .64, .7, .9, .95];
    for (const tx of tufts) {
      const x = tx * W, y = hillY(x) + (10 + R() * 14) * k, r = (mob ? 4 : 5.5) * k;
      for (const [dx, dy, rr] of [[0, 0, 1], [r * .9, r * .25, .8], [-r * .85, r * .3, .75]]) {
        const q = r * rr;
        od += `M${f1(x + dx - q)} ${f1(y + dy)}a${f1(q)} ${f1(q * .82)} 0 1 0 ${f1(2 * q)} 0a${f1(q)} ${f1(q * .82)} 0 1 0 ${f1(-2 * q)} 0`;
      }
    }
    const olives = el('path', { d: od }, gHill);

    // ---- Borj Nord : fortin trapu à murs talutés, bastions d'angle
    const bs = (mob ? 0.62 : 1.12) * Math.max(.85, k);
    const by = hillY(bx) + 5 * bs;
    const borj = el('g', { transform: `translate(${f1(bx)} ${f1(by)}) scale(${f1(bs * 100) / 100})` }, gBorj);
    const borjMain = el('path', { d: 'M-74 0L-70 -30H-78V-38H-56V-34H-44V-46H44V-34H56V-38H78V-30H70L74 0Z' }, borj);
    const borjSide = el('path', { d: 'M44 -34H56V-38H78V-30H70L74 0H44Z' }, borj);
    // créneaux
    let cr = '';
    for (let x = -42; x < 44; x += 8) cr += `M${x} -46h4v-4h-4z`;
    cr += 'M-77 -38h4v-3h-4zM-68 -38h4v-3h-4zM-60 -38h4v-3h-4zM58 -38h4v-3h-4zM66 -38h4v-3h-4zM74 -38h3v-3h-3z';
    const borjCren = el('path', { d: cr }, borj);
    // ouvertures
    let wd = '';
    for (const x of [-34, -22, -10, 2, 14, 26]) wd += `M${x} -31h3v7h-3z`;
    wd += 'M-67 -25h3v6h-3zM63 -25h3v6h-3zM-40 -14h3v5h-3zM36 -14h3v5h-3z';
    const borjWin = el('path', { d: wd }, borj);
    const borjGlow = el('path', { d: 'M-80 2L-74 0H74L80 2Z', opacity: .9 }, borj);

    // ---- maisons de la médina
    const rowTops = [];
    function row(cfg) {
      const g = cfg.g, rr = rng(cfg.seed);
      let face = '', shade = '', wins = '', lits = '', tanks = '', caps = '';
      const tops = [];
      let x = -rr() * 30;
      while (x < W + 20) {
        const w = (cfg.w0 + rr() * (cfg.w1 - cfg.w0)) * k;
        const base = cfg.base(x + w / 2);
        const h = (cfg.h0 + rr() * (cfg.h1 - cfg.h0)) * k * (mob ? 1.15 : 1);
        const top = base - h;
        face += `M${f1(x)} ${H}V${f1(top)}H${f1(x + w)}V${H}Z`;
        tops.push([x, x + w, top]);
        // face d'ombre à droite (cube)
        const sw = Math.min(w * (cfg.shade || .22), 14 * k);
        shade += `M${f1(x + w - sw)} ${f1(base + 1)}V${f1(top)}H${f1(x + w)}V${f1(base + 1)}Z`;
        // acrotère : petits redans aux angles
        if (rr() < cfg.cap) { const q = k * (cfg.gs || 1); caps += `M${f1(x)} ${f1(top)}v${f1(-3 * q)}h${f1(4 * q)}v${f1(3 * q)}zM${f1(x + w - 4 * q)} ${f1(top)}v${f1(-3 * q)}h${f1(4 * q)}v${f1(3 * q)}z`; }
        // fenêtres
        if (cfg.win) {
          const nw = Math.floor(rr() * 3);
          for (let i = 0; i < nw; i++) {
            const ww = cfg.win * k, wh = cfg.win * 1.5 * k;
            const wx = x + ww + rr() * Math.max(1, w - sw - 3 * ww), wy = top + ww * 1.6 + rr() * Math.max(1, h * .55 - wh);
            const s = `M${f1(wx)} ${f1(wy)}h${f1(ww)}v${f1(wh)}h${f1(-ww)}z`;
            if (rr() < .2) lits += s; else wins += s;
          }
        }
        // réservoirs et paraboles, sobres
        const kk = k * (cfg.gs || 1);
        const roll = rr();
        if (cfg.gear && roll < cfg.gear) {
          const tx = x + 5 * kk + rr() * Math.max(1, w - 20 * kk);
          if (rr() < .55) { // réservoir sur pieds
            tanks += `M${f1(tx)} ${f1(top)}v${f1(-4 * kk)}h${f1(1.4 * kk)}v${f1(4 * kk)}zM${f1(tx + 8 * kk)} ${f1(top)}v${f1(-4 * kk)}h${f1(1.4 * kk)}v${f1(4 * kk)}zM${f1(tx - 1 * kk)} ${f1(top - 4 * kk)}h${f1(11.4 * kk)}v${f1(-7 * kk)}h${f1(-11.4 * kk)}z`;
          } else { // parabole
            const r = 5 * kk;
            tanks += `M${f1(tx)} ${f1(top)}h${f1(1.2 * kk)}v${f1(-5 * kk)}h${f1(-1.2 * kk)}zM${f1(tx - r * .7)} ${f1(top - 5 * kk)}a${f1(r)} ${f1(r * .55)} -25 0 1 ${f1(r * 1.9)} ${f1(-r * .9)}l${f1(-r * .5)} ${f1(r * .8)}z`;
          }
        }
        x += w - (rr() < .3 ? 2 * k : 0);
      }
      const o = {
        face: el('path', { d: face }, g), shade: el('path', { d: shade }, g), caps: el('path', { d: caps }, g),
        tanks: el('path', { d: tanks }, g), wins: el('path', { d: wins }, g), lits: el('path', { d: lits }, g)
      };
      rowTops.push(tops);
      return o;
    }
    const baseFar = x => H * (mob ? .575 : .655) + Math.sin(x / W * 3.4 + 1.2) * H * .012 - Math.max(0, x - W * .62) / W * H * .06;
    const baseMid = x => H * (mob ? .70 : .79) + Math.sin(x / W * 2.6) * H * .015;
    const baseNear = x => H - (mob ? 40 : 56) + 3;
    const yFar = x => baseFar(x) - 30 * k - Math.max(0, x - W * .62) / W * H * .12;
    const yNear = x => baseNear(x);
    const cx0 = W * .5, D = yNear(cx0) - yFar(cx0);
    const rowsOut = [];
    let yc = 0, seed = 100, minaDone = false, greensDone = false, mina = null;
    const greens = [];
    while (yc <= D) {
      const u = yc / D, sc = 1 + (mob ? 2.1 : 3.2) * u;
      const key = u < .36 ? 'far' : u < .72 ? 'mid' : 'near';
      const g = key === 'far' ? gFar : key === 'mid' ? gMid : gNear;
      const base = x => yFar(x) + (yNear(x) - yFar(x)) * u;
      if (!minaDone && u >= .4) { mina = drawMinaret(g, base); minaDone = true; }
      if (!greensDone && u >= .46) { for (const gx of (mob ? [.6] : [.5, .68])) greens.push(drawGreen(g, base, W * gx)); greensDone = true; }
      const o = row({ g, seed: seed++, base, w0: 12 * sc, w1: 34 * sc, h0: 6 * sc, h1: 15 * sc, cap: .12 + .3 * u, gear: .06 + .22 * u, gs: .5 + .55 * u, win: u < .12 ? 0 : .9 * sc, shade: .26 });
      rowsOut.push([o, key]);
      yc += Math.max(4.5, .85 * 6 * sc * k * (mob ? 1.1 : 1));
    }

    // minaret générique (non nommé) : tour carrée, bandeau vert, lanternon et ses boules
    function drawMinaret(g, base) {
      const mx = W * (mob ? .24 : .30), mw = (mob ? 18 : 26) * Math.max(.85, k);
      const mTop = base(mx) - mw * 4.6;
      const m = el('g', {}, g);
      const body = el('path', { d: `M${f1(mx - mw / 2)} ${H}V${f1(mTop)}H${f1(mx + mw / 2)}V${H}Z` }, m);
      const shade = el('path', { d: `M${f1(mx + mw * .2)} ${H}V${f1(mTop)}H${f1(mx + mw / 2)}V${H}Z` }, m);
      const u = mw / 22;
      let mcr = '';
      for (let i = 0; i < 4; i++) mcr += `M${f1(mx - mw / 2 + i * mw / 4 + 1 * u)} ${f1(mTop)}v${f1(-4 * u)}h${f1(mw / 4 - 2 * u)}v${f1(4 * u)}z`;
      const lw = mw * .42, lh = mw * .62;
      mcr += `M${f1(mx - lw / 2)} ${f1(mTop - 1)}V${f1(mTop - lh)}H${f1(mx + lw / 2)}V${f1(mTop - 1)}Z`;
      mcr += `M${f1(mx - lw / 2 - 1.5 * u)} ${f1(mTop - lh)}h${f1(lw + 3 * u)}l${f1(-lw / 2 - 1.5 * u)} ${f1(-lw * .55)}z`;
      mcr += `M${f1(mx - .6 * u)} ${f1(mTop - lh - lw * .5)}v${f1(-12 * u)}h${f1(1.2 * u)}v${f1(12 * u)}z`;
      for (const [dy, r] of [[-3 * u, 2.2 * u], [-7 * u, 1.8 * u], [-10.5 * u, 1.4 * u]]) mcr += `M${f1(mx - r)} ${f1(mTop - lh - lw * .55 + dy)}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0`;
      const top = el('path', { d: mcr }, m);
      const band = el('path', { d: `M${f1(mx - mw / 2)} ${f1(mTop + 5 * u)}h${f1(mw)}v${f1(6 * u)}h${f1(-mw)}zM${f1(mx - mw * .3)} ${f1(mTop + 18 * u)}h${f1(mw * .6)}v${f1(12 * u)}h${f1(-mw * .6)}z` }, m);
      const win = el('path', { d: `M${f1(mx - mw * .1)} ${f1(mTop + 44 * u)}h${f1(mw * .2)}v${f1(10 * u)}h${f1(-mw * .2)}zM${f1(mx - mw * .1)} ${f1(mTop + 74 * u)}h${f1(mw * .2)}v${f1(10 * u)}h${f1(-mw * .2)}z` }, m);
      return { body, shade, top, band, win };
    }
    // toits de tuiles vertes (zaouïa, médersa) : discrets
    function drawGreen(g, base, cx) {
      const gw = (mob ? 64 : 92) * k, gh = 13 * k, gb = base(cx) - (mob ? 40 : 46) * k;
      const body = el('path', { d: `M${f1(cx - gw / 2)} ${H}V${f1(gb)}H${f1(cx + gw / 2)}V${H}Z` }, g);
      let tl = '';
      for (let i = 1; i < 4; i++) tl += `M${f1(cx - gw / 2 + 3 * k + i * 1.2 * k)} ${f1(gb - gh * i / 4)}H${f1(cx + gw / 2 - 3 * k - i * 1.2 * k)}`;
      const roof = el('path', { d: `M${f1(cx - gw / 2 - 3 * k)} ${f1(gb + 1)}L${f1(cx - gw / 2 + 8 * k)} ${f1(gb - gh)}H${f1(cx + gw / 2 - 8 * k)}L${f1(cx + gw / 2 + 3 * k)} ${f1(gb + 1)}Z` }, g);
      const lines = el('path', { d: tl, fill: 'none', 'stroke-width': 1.2 * k }, g);
      return { body, roof, lines };
    }

    // ---- premier plan : parapet rouge terre, niche bleue, coin de table zellige
    const pH = (mob ? 40 : 56);
    const pTop = H - pH;
    // table ronde en zellige, vue en légère plongée, pied en fer forgé ; thé à la menthe et théière
    {
      const ts = mob ? .56 : Math.max(.9, Math.min(1.15, k));
      const tcx = W * (mob ? .84 : .77), tcy = pTop - 5 - 19 * ts - 24 * ts, rx = 92 * ts, ry = 19 * ts, th = 5 * ts;
      const iron = '#2A1D16';
      // pied : fût et volutes, coupé par le bas du cadre
      el('path', { d: `M${f1(tcx - 3 * ts)} ${H}V${f1(tcy + ry)}h${f1(6 * ts)}V${H}Z`, fill: iron }, gFront);
      el('path', { d: `M${f1(tcx)} ${f1(tcy + ry + 16 * ts)}c${f1(-14 * ts)} 0 ${f1(-30 * ts)} ${f1(-4 * ts)} ${f1(-38 * ts)} ${f1(-14 * ts)}m${f1(38 * ts)} ${f1(14 * ts)}c${f1(14 * ts)} 0 ${f1(30 * ts)} ${f1(-4 * ts)} ${f1(38 * ts)} ${f1(-14 * ts)}M${f1(tcx - 40 * ts)} ${f1(tcy + ry - 1 * ts)}a${f1(4 * ts)} ${f1(4 * ts)} 0 1 0 ${f1(3 * ts)} ${f1(6 * ts)}M${f1(tcx + 40 * ts)} ${f1(tcy + ry - 1 * ts)}a${f1(4 * ts)} ${f1(4 * ts)} 0 1 1 ${f1(-3 * ts)} ${f1(6 * ts)}`, fill: 'none', stroke: iron, 'stroke-width': f1(2.4 * ts), 'stroke-linecap': 'round' }, gFront);
      // épaisseur du plateau + cerclage métal
      el('ellipse', { cx: f1(tcx), cy: f1(tcy + th), rx: f1(rx), ry: f1(ry), fill: iron }, gFront);
      el('ellipse', { cx: f1(tcx), cy: f1(tcy), rx: f1(rx), ry: f1(ry), fill: 'url(#zel)', stroke: '#3B2D24', 'stroke-width': f1(2 * ts) }, gFront);
      // verre de thé à la menthe : verre ciselé, thé ambré, feuilles
      const gx = tcx - 34 * ts, gy = tcy - 1 * ts;
      el('path', { d: `M${f1(gx - 6 * ts)} ${f1(gy - 24 * ts)}h${f1(12 * ts)}l${f1(-1.8 * ts)} ${f1(24 * ts)}h${f1(-8.4 * ts)}z`, fill: '#EDE6D6' }, gFront);
      el('path', { d: `M${f1(gx - 5.4 * ts)} ${f1(gy - 18 * ts)}h${f1(10.8 * ts)}l${f1(-1.4 * ts)} ${f1(17 * ts)}h${f1(-8 * ts)}z`, fill: '#C27A22' }, gFront);
      el('path', { d: `M${f1(gx - 5.6 * ts)} ${f1(gy - 12 * ts)}h${f1(11.2 * ts)}v${f1(2 * ts)}h${f1(-11.2 * ts)}zM${f1(gx - 5.2 * ts)} ${f1(gy - 7 * ts)}h${f1(10.4 * ts)}v${f1(1.6 * ts)}h${f1(-10.4 * ts)}z`, fill: '#E3B34A' }, gFront);
      el('path', { d: `M${f1(gx - 1 * ts)} ${f1(gy - 19 * ts)}c${f1(-6 * ts)} ${f1(-2 * ts)} ${f1(-8 * ts)} ${f1(-8 * ts)} ${f1(-5 * ts)} ${f1(-12 * ts)}c${f1(3 * ts)} ${f1(3 * ts)} ${f1(6 * ts)} ${f1(7 * ts)} ${f1(5 * ts)} ${f1(12 * ts)}zM${f1(gx + 1 * ts)} ${f1(gy - 19 * ts)}c${f1(5 * ts)} ${f1(-3 * ts)} ${f1(9 * ts)} ${f1(-7 * ts)} ${f1(7 * ts)} ${f1(-13 * ts)}c${f1(-4 * ts)} ${f1(2 * ts)} ${f1(-7 * ts)} ${f1(7 * ts)} ${f1(-7 * ts)} ${f1(13 * ts)}z`, fill: '#3E7B3C' }, gFront);
      // théière en métal argenté (berrad) : pied, panse, col, couvercle conique, bec, anse
      const px = tcx + 24 * ts, py = tcy + 1 * ts, P2 = (d) => d.replace(/(-?\d+(\.\d+)?)/g, v => f1(+v * ts));
      const T = (d, attrs) => el('path', Object.assign({ d: P2(d), transform: `translate(${f1(px)} ${f1(py)})` }, attrs), gFront);
      T('M-11 -7C-18 -9 -21 -19 -27 -26', { fill: 'none', stroke: '#A9AEB2', 'stroke-width': f1(2.6 * ts), 'stroke-linecap': 'round' });
      T('M5 -21C15 -23 18 -9 10 -6', { fill: 'none', stroke: '#8E9499', 'stroke-width': f1(2.6 * ts), 'stroke-linecap': 'round' });
      T('M-12 -2C-15 -10 -10 -18 -5 -20H5C10 -18 15 -10 12 -2Z', { fill: '#C9CDD0' });
      T('M2 -20H5C10 -18 15 -10 12 -2H4C7 -9 6 -16 2 -20Z', { fill: '#A3A9AE' });
      T('M-9 0H9V-2.5H-9Z', { fill: '#8E9499' });
      T('M-5 -20H5V-23H-5Z', { fill: '#B5BABE' });
      T('M-6 -23L0 -33L6 -23Z', { fill: '#C9CDD0' });
      el('circle', { cx: f1(px), cy: f1(py - 35 * ts), r: f1(1.8 * ts), fill: '#A3A9AE' }, gFront);
    }
    const parapet = el('path', { d: `M0 ${H}V${pTop}H${W}V${H}Z`, fill: 'var(--wall)' }, gFront);
    const coping = el('path', { d: `M0 ${pTop - 5}H${W}V${pTop + 3}H0Z`, fill: '#C25A3D' }, gFront);
    const copingShadow = el('rect', { x: 0, y: pTop + 3, width: W, height: 3, fill: '#000', opacity: .14 }, gFront);
    // niche en arc soulignée de bleu
    const nx = W * (mob ? .6 : .62), nw2 = mob ? 9 : 12, nTop = pTop + (mob ? 8 : 10), nBot = H - (mob ? 4 : 6);
    el('path', { d: `M${f1(nx - nw2 - 3)} ${nBot + 2}V${f1(nTop + nw2)}A${nw2 + 3} ${nw2 + 3} 0 0 1 ${f1(nx + nw2 + 3)} ${f1(nTop + nw2)}V${nBot + 2}Z`, fill: '#1F4AA8' }, gFront);
    el('path', { d: `M${f1(nx - nw2)} ${nBot}V${f1(nTop + nw2)}A${nw2} ${nw2} 0 0 1 ${f1(nx + nw2)} ${f1(nTop + nw2)}V${nBot}Z`, fill: '#5E2416' }, gFront);
    // ---- le soleil (logo redessiné) : disque or, 16 rayons orange, « Sunshine » en Damion
    const Rs = mob ? 40 : Math.max(52, Math.min(78, H * .085));
    const sunInner = el('g', {}, gSun);
    const halo = el('circle', { r: f1(Rs * 2.3), fill: 'none' }, sunInner);
    const halo2 = el('circle', { r: f1(Rs * 1.85), fill: 'none' }, sunInner);
    const rays = el('g', { class: 'sun__rays' }, sunInner);
    let rd = '';
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, long = i % 2 === 0;
      const r0 = Rs * 1.1, r1 = Rs * (long ? 1.62 : 1.38), hw = (long ? .085 : .07);
      const p = (ang, r) => `${f1(Math.cos(ang) * r)} ${f1(Math.sin(ang) * r)}`;
      rd += `M${p(a - hw, r0)}L${p(a, r1)}L${p(a + hw, r0)}Z`;
    }
    const rayPath = el('path', { d: rd, 'stroke-linejoin': 'round' }, rays);
    const disk = el('circle', { r: f1(Rs) }, sunInner);
    const word = el('text', { 'text-anchor': 'middle', y: f1(Rs * .2), 'font-family': 'Damion, cursive', 'font-size': f1(Rs * .56) }, sunInner);
    word.textContent = 'Sunshine';

    scene.replaceChildren(svg);

    const topAt = x => {
      let m = hillY(x);
      for (const tops of rowTops) for (const [a, b, t] of tops) if (x >= a && x < b && t < m) m = t;
      return m;
    };

    P = { W, H, mob, Rs, horizon, skyRects, stars, hill1, hill2, olives, borjMain, borjSide, borjCren, borjWin, borjGlow,
          rows: rowsOut, mina, greens, gSun, halo, halo2, rayPath, disk, word, topAt };
  }

  function paint(state, sunPos) {
    if (!P) return;
    const c = PAL[state];
    P.skyRects.forEach((r, i) => r.setAttribute('fill', c.sky[i]));
    P.stars.forEach(s => { s.setAttribute('fill', c.star || 'none'); });
    P.hill1.setAttribute('fill', c.hill[0]); P.hill2.setAttribute('fill', c.hill[1]); P.olives.setAttribute('fill', c.olive);
    P.borjMain.setAttribute('fill', c.borj[0]); P.borjSide.setAttribute('fill', c.borj[1]); P.borjCren.setAttribute('fill', c.borj[0]);
    P.borjWin.setAttribute('fill', c.bwin); P.borjGlow.setAttribute('fill', state === 'evening' ? '#F2B53A' : 'none');
    for (const [rw, key] of P.rows) {
      const col = c[key], wc = key === 'far' ? col[1] : c.win[key === 'mid' ? 0 : 1];
      rw.face.setAttribute('fill', col[0]); rw.shade.setAttribute('fill', col[1]); rw.caps.setAttribute('fill', col[0]);
      rw.tanks.setAttribute('fill', col[1]); rw.wins.setAttribute('fill', wc);
      rw.lits.setAttribute('fill', c.lit || wc);
    }
    const M = P.mina;
    M.body.setAttribute('fill', c.mina[0]); M.shade.setAttribute('fill', c.mina[1]); M.top.setAttribute('fill', c.mina[0]);
    M.band.setAttribute('fill', c.green); M.win.setAttribute('fill', c.win[0]);
    P.greens.forEach(g => { g.body.setAttribute('fill', c.mid[0]); g.roof.setAttribute('fill', c.green); g.lines.setAttribute('stroke', c.mid[1]); });
    scene.style.background = c.sky[3];

    // soleil
    const off = state === 'closed';
    P.disk.setAttribute('fill', off ? 'none' : '#F2B53A');
    P.disk.setAttribute('stroke', off ? '#6F7898' : 'none');
    P.disk.setAttribute('stroke-width', off ? 1.6 : 0);
    P.rayPath.setAttribute('fill', off ? 'none' : '#EE7F1B');
    P.rayPath.setAttribute('stroke', off ? '#6F7898' : 'none');
    P.rayPath.setAttribute('stroke-width', off ? 1.3 : 0);
    P.word.setAttribute('fill', off ? 'none' : '#2A1D16');
    P.word.setAttribute('stroke', off ? '#6F7898' : 'none');
    P.word.setAttribute('stroke-width', off ? .8 : 0);
    const lantern = state === 'evening';
    P.halo.setAttribute('fill', lantern ? '#2B365C' : 'none');
    P.halo2.setAttribute('fill', lantern ? '#36416B' : 'none');
    P.gSun.style.transform = `translate(${f1(sunPos.x)}px, ${f1(sunPos.y)}px)`;
  }

  // position du soleil sur son arc selon l'état
  function sunPosition(state, min, ss) {
    const { W, H, Rs, mob, topAt } = P;
    const xs = W * (mob ? .52 : .56), xe = W * (mob ? .42 : .43);
    const yHigh = Math.max(Rs * 1.75 + 8, H * (mob ? .2 : .2));
    if (state === 'day') {
      const p = Math.min(1, Math.max(0, (min - OPEN) / Math.max(30, ss - 40 - OPEN)));
      const x = xs + (xe - xs) * p * .8;
      const yLow = topAt(x) - Rs * 1.25;
      return { x, y: yHigh + (yLow - yHigh) * Math.pow(p, 1.5) };
    }
    if (state === 'sunset') {
      const q = Math.min(1, Math.max(0, (min - (ss - 40)) / 65));
      const x = xs + (xe - xs) * (.8 + .2 * q);
      const t = topAt(x);
      return { x, y: t - Rs * 1.25 + Rs * 1.55 * q };
    }
    const x = W * (mob ? .45 : .45);
    return { x, y: P.topAt(x) - Rs * 1.75 };
  }

  /* ================= état ouvert / fermé ================= */
  let lastState = null;
  function tick() {
    const n = fesNow();
    const ss = sunset(n.y, n.m, n.d);
    const ssT = hhmm(ss);
    let state;
    if (n.min < OPEN || n.min >= CLOSE) state = 'closed';
    else if (n.min < ss - 40) state = 'day';
    else if (n.min <= ss + 25) state = 'sunset';
    else state = 'evening';
    document.body.dataset.state = state;

    const t = L();
    document.getElementById('stateMain').textContent = state === 'closed' ? t.closed : t.open;
    let rest;
    if (state === 'closed') rest = ' · ' + t.relight;
    else if (state === 'evening') rest = ` · ${t.until} · ${t.ssDone(ssT)}`;
    else if (state === 'sunset') rest = ` · ${t.ssNow(ssT)} · ${t.until}`;
    else rest = ` · ${t.until} · ${t.ssToday(ssT)}`;
    document.getElementById('stateRest').textContent = rest;
    document.getElementById('clock').textContent = t.clock(hhmm(n.min));
    const w2 = document.getElementById('why2s');
    if (w2) w2.textContent = t.why2s(ssT);

    if (P) paint(state, sunPosition(state, n.min, ss));
    if (state !== lastState) { lastState = state; renderHours(); }
  }

  /* ================= carte ================= */
  const openRub = { soupes: true, tajines: true };
  function renderMenu() {
    const wide = matchMedia('(min-width: 760px)').matches;
    const box = document.getElementById('menu');
    const t = L(), en = lang === 'en';
    box.replaceChildren();
    if (!wide) {
      const row = document.createElement('div');
      row.className = 'niches';
      for (const k of ['tajine', 'tea']) {
        const fig = document.createElement('figure');
        fig.className = 'niche';
        fig.innerHTML = `<div class="niche__frame"><img loading="lazy" src="${PHOTOS[k]}" alt="" width="600" height="750"></div>`;
        fig.querySelector('img').alt = k === 'tajine' ? t.photoTajine : t.photoTea;
        row.appendChild(fig);
      }
      box.appendChild(row);
    }
    for (const r of MENU) {
      const sec = document.createElement('div');
      sec.className = 'rub' + (r.drink ? ' rub--drink' : '') + (r.tall ? ' rub--tall' : '');
      if (r.photo && wide) {
        const fig = document.createElement('figure');
        fig.className = 'niche';
        fig.innerHTML = `<div class="niche__frame"><img loading="lazy" src="${PHOTOS[r.photo]}" alt="" width="600" height="750"></div><figcaption>${r.photo === 'tajine' ? t.photoTajine : t.photoTea}</figcaption>`;
        fig.querySelector('img').alt = r.photo === 'tajine' ? t.photoTajine : t.photoTea;
        sec.appendChild(fig);
      }
      const det = document.createElement('details');
      det.open = wide || !!openRub[r.id];
      det.addEventListener('toggle', () => { if (!wide) openRub[r.id] = det.open; });
      const sum = document.createElement('summary');
      const h = document.createElement('h3');
      h.className = 'cart'; h.textContent = en ? r.en : r.fr;
      const cnt = document.createElement('span');
      cnt.className = 'rub__n'; cnt.textContent = r.items.filter(i => !i.sub).length + (en ? ' items' : ' choix');
      sum.append(h, cnt);
      if (wide) sum.addEventListener('click', e => e.preventDefault());
      det.appendChild(sum);
      for (const it of r.items) {
        if (it.sub) { const s = document.createElement('p'); s.className = 'sub'; s.textContent = t.sub[it.sub]; det.appendChild(s); continue; }
        const [fr, enN, price, dFr, dEn, gFr, gEn] = it;
        const d = document.createElement('div');
        d.className = 'dish';
        const desc = en ? dEn : dFr, gloss = en ? gEn : gFr;
        d.innerHTML = `<span class="dish__n"></span><span class="dish__p">${price}<small>DH</small></span>` +
          (desc ? '<span class="dish__d"></span>' : '') + (gloss ? '<span class="dish__g"></span>' : '');
        d.querySelector('.dish__n').textContent = en ? enN : fr;
        if (desc) d.querySelector('.dish__d').textContent = desc;
        if (gloss) d.querySelector('.dish__g').textContent = gloss;
        det.appendChild(d);
      }
      sec.appendChild(det);
      box.appendChild(sec);
    }
  }

  /* ================= avis ================= */
  function renderReviews() {
    const ul = document.getElementById('reviews');
    const list = lang === 'en' ? [REVIEWS[3], REVIEWS[1], REVIEWS[0], REVIEWS[2]] : REVIEWS;
    ul.replaceChildren(...list.map(r => {
      const li = document.createElement('li');
      li.innerHTML = '<blockquote></blockquote><cite></cite>';
      const q = li.querySelector('blockquote'); q.textContent = '« ' + r.t + ' »'; q.lang = r.l;
      if (r.l === 'en' || lang === 'en') q.textContent = '“' + r.t + '”';
      li.querySelector('cite').textContent = r.a;
      return li;
    }));
  }

  /* ================= horaires ================= */
  function renderHours() {
    const n = fesNow(), today = dow(n.y, n.m, n.d), t = L();
    const tb = document.getElementById('hours');
    tb.replaceChildren();
    for (let i = 0; i < 7; i++) {
      const d = (i + 1) % 7; // lundi d'abord
      const tr = document.createElement('tr');
      if (d === today) tr.className = 'today';
      tr.innerHTML = '<td></td><td></td>';
      tr.cells[0].textContent = t.days[d].charAt(0).toUpperCase() + t.days[d].slice(1);
      tr.cells[1].textContent = t.hoursRow;
      tb.appendChild(tr);
    }
  }

  /* ================= coupe de la maison ================= */
  const LEVELS = ['top', 'cov', 'mid', 'low'];
  let level = 'top';
  function buildCoupe() {
    const box = document.getElementById('coupe');
    const svg = el('svg', { viewBox: '0 0 420 540', role: 'radiogroup', 'aria-label': 'Étage' });
    const S = { fill: 'none', stroke: '#2A1D16', 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
    const line = (d, extra = {}) => el('path', Object.assign({ d }, S, extra), svg);
    // niveaux (x 150 → 400) : sol à y 510, 400, 290, 190 ; acrotère 150
    const X0 = 160, X1 = 404;
    const bands = { top: [112, 190], cov: [190, 290], mid: [290, 400], low: [400, 510] };
    // zones cliquables (dessous du dessin)
    const lv = {};
    for (const id of LEVELS) {
      const [y0, y1] = bands[id];
      const g = el('g', { class: 'lvl', role: 'radio', tabindex: 0, 'data-lvl': id }, svg);
      el('rect', { class: 'lvl__fill', x: X0 + 2, y: y0 + 2, width: X1 - X0 - 4, height: y1 - y0 - 4 }, g);
      el('rect', { class: 'lvl__hit', x: 0, y: y0, width: 420, height: y1 - y0 }, g);
      const ly = (y0 + y1) / 2 + 4;
      el('path', { d: `M150 ${ly - 4}H${X0 - 4}`, fill: 'none', stroke: '#2A1D16', 'stroke-width': 1, 'stroke-dasharray': '2 3' }, g);
      el('circle', { class: 'lvl__mark', cx: 143, cy: ly - 4, r: 6 }, g);
      const tx = el('text', { class: 'lvl__lbl', x: 0, y: ly }, g);
      lv[id] = { g, tx };
    }
    // gros œuvre
    line(`M20 510H412`, { 'stroke-width': 2.4 });           // sol de la rue
    line(`M${X0} 510V150M${X1} 510V150`, { 'stroke-width': 2.4 }); // murs
    line(`M${X0} 400H${X1}M${X0} 290H${X1}M${X0} 190H${X1}`, { 'stroke-width': 3 }); // planchers
    line(`M${X0 - 6} 150H${X1 + 6}M${X0} 150V140M${X1} 150V140`, { 'stroke-width': 2 }); // acrotère
    // hachures de coupe sur les planchers
    let hd = '';
    for (const y of [400, 290, 190]) for (let x = X0 + 4; x < X1; x += 9) hd += `M${x} ${y + 3}l5 -6`;
    line(hd, { 'stroke-width': .8, opacity: .55 });
    // rez-de-chaussée : porte en arc, banquette, table
    line(`M${X0} 510V470M${X0} 470A0 0 0 0 1 ${X0} 470`);
    line(`M356 510V466A16 16 0 0 1 388 466V510`);          // passage en arc
    line(`M262 510V486H330V510M254 486H338`);             // table + plateau
    line(`M244 510v-12h10v12M338 510v-12h10v12`, { 'stroke-width': 1.2 });
    // suspension osier
    line(`M296 400V428M286 428Q296 446 306 428Z`);
    // étage : niche bleue, banquette avec coussins, fenêtre
    el('path', { d: 'M352 392V346A14 14 0 0 1 380 346V392Z', fill: 'none', stroke: '#1F4AA8', 'stroke-width': 2.4 }, svg);
    line(`M246 400V378H334V400`);
    line(`M254 378q8 -14 16 0M280 378q8 -14 16 0M306 378q8 -14 16 0`, { 'stroke-width': 1.3 });
    line(`M${X1} 316V352`, { 'stroke-width': 5, stroke: '#F6EFE3' });
    line(`M${X1 - 3} 314V354M${X1 + 3} 314V354`, { 'stroke-width': 1.2 });
    // terrasse couverte : poteaux verts, canisse
    el('path', { d: `M${X0 + 92} 290V214M${X1 - 40} 290V214`, stroke: '#2F6B4F', 'stroke-width': 4 }, svg);
    line(`M${X0} 214H${X1}`, { 'stroke-width': 2, stroke: '#2F6B4F' });
    let cn = '';
    for (let x = X0 + 4; x < X1; x += 5) cn += `M${x} 208V214`;
    line(cn, { 'stroke-width': 1, stroke: '#8A6B3A' });
    line(`M262 290V266H330V290M256 266H336`);
    line(`M296 214V232M288 232Q296 248 304 232Z`, { 'stroke-width': 1.2 });
    // terrasse du haut : table zellige, tabourets, parasol non ; la vue
    line(`M270 190V168H352V190M262 168H360`);
    el('path', { d: 'M266 164h90', stroke: '#1F4AA8', 'stroke-width': 4 }, svg);
    line(`M236 190v-12h14v12M374 190v-12h14v12`, { 'stroke-width': 1.2 });
    // la vue : toits et Borj au-delà de l'acrotère, en pointillé
    line(`M${X1 + 2} 120H${X1 - 30}V104H${X1 - 50}V112H${X1 - 74}V96H${X1 - 96}`, { 'stroke-dasharray': '3 3', 'stroke-width': 1, opacity: .6 });
    // petit soleil au-dessus du toit
    const sx = 220, sy = 70;
    let sr = '';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; sr += `M${f1(sx + Math.cos(a) * 17)} ${f1(sy + Math.sin(a) * 17)}L${f1(sx + Math.cos(a) * (i % 2 ? 23 : 27))} ${f1(sy + Math.sin(a) * (i % 2 ? 23 : 27))}`; }
    el('path', { d: sr, stroke: '#EE7F1B', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    el('circle', { cx: sx, cy: sy, r: 13, fill: '#F2B53A' }, svg);
    // l'escalier vert : volées raides en zigzag contre le mur gauche
    const st = (x0, y0, x1, y1, n) => {
      let d = `M${x0} ${y0}`;
      const dx = (x1 - x0) / n, dy = (y1 - y0) / n;
      for (let i = 0; i < n; i++) d += `v${f1(dy)}h${f1(dx)}`;
      el('path', { d, fill: 'none', stroke: '#2F6B4F', 'stroke-width': 3.2, 'stroke-linejoin': 'miter' }, svg);
      el('path', { d: `M${x0} ${f1(y0 + dy)}L${f1(x1 - dx)} ${y1}`, stroke: '#2F6B4F', 'stroke-width': 1.6 }, svg);
    };
    st(232, 510, 168, 400, 9);
    st(168, 400, 232, 290, 9);
    st(232, 290, 168, 190, 8);
    box.replaceChildren(svg);

    const select = id => {
      level = id;
      for (const k of LEVELS) lv[k].g.setAttribute('aria-checked', String(k === id));
      document.getElementById('noPref').setAttribute('aria-pressed', String(id === null));
      updatePreview();
    };
    for (const id of LEVELS) {
      lv[id].g.addEventListener('click', () => select(id));
      lv[id].g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const i = LEVELS.indexOf(id) + (e.key === 'ArrowDown' ? 1 : -1);
          const nx = LEVELS[(i + 4) % 4]; select(nx); lv[nx].g.focus();
        }
      });
    }
    document.getElementById('noPref').addEventListener('click', () => select(null));
    buildCoupe.lv = lv;
    select('top');
  }
  function renderCoupeLabels() {
    const lv = buildCoupe.lv; if (!lv) return;
    for (const id of LEVELS) lv[id].tx.textContent = L().levels[id];
  }

  /* ================= réservation ================= */
  const fDate = document.getElementById('fDate'), slotsBox = document.getElementById('slots');
  let people = 2, slot = null;
  const dateKey = p => `${p.y}-${p.m}-${p.d}`;
  function slotsFor(p) {
    const n = fesNow();
    const isToday = p.y === n.y && p.m === n.m && p.d === n.d;
    const out = [];
    for (let m = OPEN; m <= CLOSE - 30; m += 30) if (!isToday || m > n.min) out.push(m);
    return out;
  }
  function fillDates(keep) {
    const prev = fDate.value;
    const n = fesNow(), t = L();
    fDate.replaceChildren();
    for (let i = 0; i <= 30; i++) {
      const p = addDays(n, i);
      if (i === 0 && !slotsFor(p).length) continue;
      const o = document.createElement('option');
      o.value = dateKey(p);
      const wd = dow(p.y, p.m, p.d);
      const label = `${t.daysShort[wd]} ${p.d} ${t.months[p.m - 1]}`;
      o.textContent = i === 0 ? `${t.today} · ${label}` : i === 1 ? `${t.tomorrow} · ${label}` : label.charAt(0).toUpperCase() + label.slice(1);
      fDate.appendChild(o);
    }
    if (keep && prev && [...fDate.options].some(o => o.value === prev)) fDate.value = prev;
    renderSlots();
  }
  const selDate = () => { const [y, m, d] = fDate.value.split('-').map(Number); return { y, m, d }; };
  function renderSlots() {
    const p = selDate(), t = L();
    const ss = sunset(p.y, p.m, p.d);
    const sunSlot = Math.floor((ss - 30) / 30) * 30;
    const list = slotsFor(p);
    const tip = document.getElementById('sunsetTip');
    const sunIcon = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><g stroke="#EE7F1B" stroke-width="2.4" stroke-linecap="round"><path d="M10 1v3M10 16v3M1 10h3M16 10h3M3.6 3.6l2.1 2.1M14.3 14.3l2.1 2.1M3.6 16.4l2.1-2.1M14.3 5.7l2.1-2.1"/></g><circle cx="10" cy="10" r="4.2" fill="#F2B53A"/></svg>';
    tip.innerHTML = sunIcon + '<span>' + (list.includes(sunSlot) ? t.tip(hhmm(ss), hhmm(sunSlot)) : t.tipLate(hhmm(ss))) + '</span>';
    if (slot === null || !list.includes(slot)) slot = list.includes(sunSlot) ? sunSlot : list[0] ?? null;
    slotsBox.replaceChildren();
    if (!list.length) { const pz = document.createElement('p'); pz.className = 'slots__none'; pz.textContent = t.noSlot; slotsBox.appendChild(pz); }
    for (const m of list) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot' + (m === sunSlot ? ' slot--sun' : '');
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(m === slot));
      b.textContent = hhmm(m);
      b.addEventListener('click', () => { slot = m; renderSlots(); });
      slotsBox.appendChild(b);
    }
    updatePreview();
  }
  fDate.addEventListener('change', () => { slot = null; renderSlots(); });

  const pOut = document.getElementById('pOut'), pMinus = document.getElementById('pMinus'), pPlus = document.getElementById('pPlus');
  function setPeople(v) { people = Math.max(1, Math.min(20, v)); pOut.textContent = people; pMinus.disabled = people <= 1; pPlus.disabled = people >= 20; updatePreview(); }
  pMinus.addEventListener('click', () => setPeople(people - 1));
  pPlus.addEventListener('click', () => setPeople(people + 1));

  const fName = document.getElementById('fName'), fNote = document.getElementById('fNote'), send = document.getElementById('send');
  fName.addEventListener('input', () => { document.getElementById('nameErr').hidden = true; updatePreview(); });
  fNote.addEventListener('input', updatePreview);

  function message() {
    const p = selDate(), t = L();
    const wd = dow(p.y, p.m, p.d);
    const day = `${t.days[wd]} ${p.d}/${p.m}`;
    return t.msg({ n: people, day, time: slot === null ? '…' : hhmm(slot), lvl: level ? t.levelsMsg[level] : '', name: fName.value.trim(), note: fNote.value.trim() });
  }
  function updatePreview() {
    if (!fDate.value) return;
    const m = message();
    document.getElementById('preview').textContent = m;
    send.href = `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
  }
  send.addEventListener('click', e => {
    if (!fName.value.trim()) { e.preventDefault(); document.getElementById('nameErr').hidden = false; fName.focus(); }
  });

  /* ================= divers ================= */
  document.getElementById('mapsLink').href = MAPS;
  document.getElementById('mbarMap').href = MAPS;
  const waHello = lang => `https://wa.me/${WA}?text=${encodeURIComponent(lang === 'en' ? 'Hello Sunshine, ' : 'Bonjour Sunshine, ')}`;
  document.getElementById('mbarWa').href = waHello(lang);

  const demo = document.getElementById('demo');
  document.getElementById('demoClose').addEventListener('click', () => { demo.hidden = true; document.body.classList.add('nodemo'); requestAnimationFrame(rebuild); });

  // barre mobile : seulement après le premier écran
  const mbar = document.getElementById('mbar');
  new IntersectionObserver(([e]) => mbar.classList.toggle('on', !e.isIntersecting), { threshold: 0 }).observe(document.getElementById('ledge'));

  function rebuild() { buildPanorama(); lastState = null; tick(); renderMenu(); }
  let rz, lastW = 0;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(innerWidth - lastW) > 2 || !P || Math.abs(scene.clientHeight - P.H) > 40) { lastW = innerWidth; rebuild(); } }, 150); });

  // démarrage
  buildCoupe();
  lastW = innerWidth;
  buildPanorama();
  setPeople(2);
  applyLang();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (P) P.word.textContent = 'Sunshine'; });
  if (!forced) setInterval(() => { tick(); }, 30000);
})();
