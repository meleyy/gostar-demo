/* De Tradición — « Las capas » · maqueta Go Star (vanilla) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const FORCE_CLOSED = params.get('closed') === '1';
  const WA = '51984891624';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = params.get('lang') === 'en' ? 'en' : 'es';

  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

  /* ---------------- textes ---------------- */
  const EN = {
    demo: 'Website proposal made by Go Star for De Tradición — unofficial preview',
    skip: 'Skip to the display case', mybox: 'My box', sub1: 'Pastry shop · Café',
    lede: 'Passion fruit cheesecake, tres leches, alfajores and empanadas, with your coffee. To take away, or to eat upstairs on the second floor.',
    ongoogle: 'on Google', reviews93: '93 reviews', fig: 'fig. 1 — passion fruit cheesecake, cross-section',
    today: 'Today', act1: 'Reserve pastries', act2: 'Getting here',
    cap2: 'Tres leches, cross-section', cap3: 'Alfajor, cross-section', cap4: 'Chocolate cake, cross-section',
    vitrinaT: 'The display case', vitrinaN: 'What is usually in the case. It changes every day: tap + to put it in your box and we set it aside.',
    vitrinaF: 'Prices at the shop. A whole cake? Ask us on WhatsApp.',
    cajaT: 'Build your box', cajaN: 'Pick your pastries, tell us when you will come by and send us the list on WhatsApp. We set it aside; you pick it up on calle Recoleta.',
    boxEmpty: 'Your pastries go here', boxHint: 'Tap + in the display case or alongside. Tap a slice to take it out of the box.',
    fName: 'Name', fDay: 'Pick-up day', fTime: 'Time', dayHint: 'Monday to Saturday, 7:00 to 21:00. Closed on Sunday.',
    fNote: 'Note', opt: '(optional)', msgK: 'The message as it arrives (in Spanish, for the shop)',
    send: 'Reserve on WhatsApp', sendNote: 'Subject to the day’s availability. Pay on pick-up: cash, card or Yape.',
    dicenT: 'What people say', score1: 'out of 5 on Google, from 93 reviews.', score2: '79 of them five-star.',
    ilus: 'Illustrative image', pisoK: 'Up the stairs', pisoT: 'Go up to the<br>second floor',
    pisoP: 'Downstairs, the display case and the counter. Upstairs, a quiet space to eat: a coffee, a slice, and time for a second one.',
    llegarT: 'Getting here', d1: 'Monday', d2: 'Tuesday', d3: 'Wednesday', d4: 'Thursday', d5: 'Friday', d6: 'Saturday', d0: 'Sunday',
    closed: 'Closed', hol: '8 and 9 December (public holidays): hours may change.', call: 'Call', maps: 'Open in Maps',
    pay: 'Payment', payV: 'Cash · Card · Yape',
    credit: 'Mockup by Go Star. Logo and copy: proposal, not official. Photos: Unsplash, illustrative.'
  };
  const ES = {};
  $$('[data-i18n]').forEach(el => { ES[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-html]').forEach(el => { ES[el.dataset.i18nHtml] = el.innerHTML; });
  const t = (k) => (lang === 'en' ? EN[k] : ES[k]) ?? ES[k] ?? k;

  const L = {
    es: {
      open: 'Abierto · hasta las 21:00', closedToday: 'Cerrado · abrimos hoy a las 7:00',
      closedTomorrow: 'Cerrado · abrimos mañana a las 7:00', closedMonday: 'Cerrado · abrimos el lunes a las 7:00',
      clock: (h) => `Son las ${h} en Cusco`, add: (n) => `Agregar ${n} a la caja`, remove: (n) => `Sacar ${n} de la caja`,
      less: 'Quitar uno', more: 'Agregar uno', today: 'Hoy', tomorrow: 'Mañana', holiday: 'feriado',
      days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
      months: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'set.', 'oct.', 'nov.', 'dic.'],
      holWarn: 'Feriado: el horario podría cambiar; se lo confirmamos por WhatsApp.',
      needName: 'Escriba su nombre para separar.', namePh: 'Para quién separamos', notePh: 'Velas, un mensaje, una alergia…',
      more_n: (n) => `+${n} más`, ilus: 'imagen ilustrativa', inbox: (n) => `×${n}`
    },
    en: {
      open: 'Open · until 21:00', closedToday: 'Closed · we open today at 7:00',
      closedTomorrow: 'Closed · we open tomorrow at 7:00', closedMonday: 'Closed · we open on Monday at 7:00',
      clock: (h) => `It is ${h} in Cusco`, add: (n) => `Add ${n} to the box`, remove: (n) => `Take ${n} out of the box`,
      less: 'Remove one', more: 'Add one', today: 'Today', tomorrow: 'Tomorrow', holiday: 'holiday',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      holWarn: 'Public holiday: hours may change; we will confirm on WhatsApp.',
      needName: 'Write your name so we can set it aside.', namePh: 'Who is it for', notePh: 'Candles, a message, an allergy…',
      more_n: (n) => `+${n} more`, ilus: 'illustrative image', inbox: (n) => `×${n}`
    }
  };
  const l = () => L[lang];

  /* ---------------- carte ---------------- */
  const IMG = (id, w = 1000) => `https://images.unsplash.com/${id}?w=${w}&q=78&auto=format&fit=crop`;
  const FAM = [
    { es: 'Tortas y tres leches', en: 'Cakes & tres leches', cut: 'tl', items: [
      { id: 'tresleches', n: 'Tres leches', k: 'tl', es: 'Bizcocho empapado en tres leches, con crema batida y canela.', en: 'Sponge soaked in three milks, with whipped cream and cinnamon.' },
      { id: 'chocolate', n: 'Torta de chocolate', k: 'choc', es: 'Capas oscuras de bizcocho y chocolate.', en: 'Dark layers of sponge and chocolate.' },
      { id: 'brazo', n: 'Brazo gitano', k: 'roll', es: 'Enrollado con chantilly, con fresas o chocolate según el día.', en: 'Rolled sponge with whipped cream, strawberries or chocolate depending on the day.' } ] },
    { es: 'Cheesecakes y tartas', en: 'Cheesecakes & tarts', cut: 'cc',
      photo: { id: 'photo-1670819916757-e8d5935a6c65', es: 'Tartaletas de fruta', en: 'Fruit tartlets', alt: 'Tartaletas con kiwi, fresas, frambuesas y arándanos sobre fondo oscuro' }, items: [
      { id: 'cc-mara', n: 'Cheesecake de maracuyá', k: 'cc', es: 'Base de galleta, crema de queso y maracuyá con sus pepas.', en: 'Biscuit base, cream cheese and passion fruit, seeds and all.' },
      { id: 'cc-sauco', n: 'Cheesecake de sauco', k: 'ccs', es: 'La misma crema, con sauco por encima.', en: 'The same cream, topped with sauco (Andean elderberry).' },
      { id: 'tarta', n: 'Tarta de frutas', k: 'tart', es: 'Masa sablé y fruta fresca con brillo: kiwi, fresa, uva, durazno.', en: 'Shortcrust and glazed fresh fruit: kiwi, strawberry, grape, peach.' } ] },
    { es: 'Alfajores y trufas', en: 'Alfajores & truffles', cut: 'alf',
      photo: { id: 'photo-1611755294724-1350aa86c569', es: 'Galletas rellenas', en: 'Sandwich biscuits', alt: 'Galletas rellenas de dulce de leche apiladas sobre una base de torta blanca' }, items: [
      { id: 'alfajor', n: 'Alfajor', k: 'alf', es: 'Dos galletas suaves, manjar blanco al medio, azúcar en polvo.', en: 'Two soft biscuits, manjar blanco in between, icing sugar on top.' },
      { id: 'trufas', n: 'Trufas', k: 'truf', es: 'De chocolate, para llevar de a varias.', en: 'Chocolate truffles, best taken by the handful.' },
      { id: 'brownie', n: 'Brownie', k: 'brownie', es: 'Un cuadrado de chocolate.', en: 'A square of chocolate.' } ] },
    { es: 'Salados: empanadas', en: 'Savoury: empanadas', cut: 'emp', items: [
      { id: 'empanada', n: 'Empanada', k: 'emp', es: 'Masa dorada. Pregunte por los rellenos del día.', en: 'Golden pastry. Ask for today’s fillings.' },
      { id: 'hojaldre', n: 'Salados de hojaldre', k: 'hoj', es: 'Hojaldre crujiente, salado.', en: 'Flaky savoury puff pastry.' } ] },
    { es: 'Café', en: 'Coffee', cut: 'frappe',
      photo: { id: 'photo-1728324109472-1483619ba6b5', es: 'Cappuccino', en: 'Cappuccino', alt: 'Cappuccino con canela en taza blanca sobre una mesa de madera' }, items: [
      { id: 'cappuccino', n: 'Cappuccino', k: 'cup', es: 'Con espuma de leche.', en: 'With milk foam.' },
      { id: 'cafe', n: 'Café', k: 'cup', es: 'Negro o con leche.', en: 'Black or with milk.' },
      { id: 'frappe', n: 'Frappé de café con leche', k: 'frappe', es: 'Frío, para la tarde.', en: 'Iced, for the afternoon.' },
      { id: 'te', n: 'Té', k: 'cup', es: 'Una selección de tés.', en: 'A selection of teas.' } ] }
  ];
  const ITEMS = {}; FAM.forEach(f => f.items.forEach(i => { ITEMS[i.id] = i; }));
  const DRINK = new Set(['cup', 'frappe']);

  /* ---------------- parts dessinées ---------------- */
  // Chaque part : [largeur, hauteur, contenu SVG] en unités de viewBox (= px à --u:1)
  function seedsSVG(x0, y0, w, h, n, s, dark = '#1E1611', halo = '#FFD36B') {
    const r = rng(s); let o = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * w, y = y0 + r() * h, a = Math.round(r() * 180), q = 1.1 + r() * .6;
      o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"><ellipse rx="${(q * 1.9).toFixed(2)}" ry="${(q * 1.3).toFixed(2)}" fill="${halo}" opacity=".6"/><ellipse rx="${q.toFixed(2)}" ry="${(q * .68).toFixed(2)}" fill="${dark}"/></g>`;
    }
    return o;
  }
  const jag = (x0, x1, y, amp, n, s) => { const r = rng(s); let d = `M${x0} ${y}`; for (let i = 1; i <= n; i++) d += ` L${(x0 + (x1 - x0) * i / n).toFixed(1)} ${(y + (r() - .5) * amp).toFixed(1)}`; return d; };
  const SH = (w, y) => `<ellipse cx="${w / 2}" cy="${y}" rx="${w * .46}" ry="2.2" fill="#3B2219" opacity=".18"/>`;

  const PART = {
    cc: (s) => [100, 62, `${SH(100, 61)}
      <path d="${jag(0, 100, 46, 2.4, 22, s)} L100 61 L0 61 Z" fill="#C58B4E" filter="url(#f-crumb)"/>
      <path d="M0 18 H100 V47 H0 Z" fill="#FBF4E6" filter="url(#f-grain)"/>
      <path d="M0 18 H100 V21 H0 Z" fill="#F5D58E" opacity=".6"/>
      <path d="M1 6 C20 4 40 7 60 5 S90 4 99 6 L100 19 H0 Z" fill="#F2A516"/>
      <path d="M0 17 H100 V19.5 H0 Z" fill="#D98A08" opacity=".55"/>
      ${seedsSVG(3, 8, 94, 8, 9, s + 3)}
      <path d="M8 8 C30 6.5 50 8 72 6.6" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" fill="none" stroke-linecap="round"/>`],
    ccs: (s) => [100, 62, `${SH(100, 61)}
      <path d="${jag(0, 100, 46, 2.4, 22, s)} L100 61 L0 61 Z" fill="#C58B4E" filter="url(#f-crumb)"/>
      <path d="M0 18 H100 V47 H0 Z" fill="#FBF4E6" filter="url(#f-grain)"/>
      <path d="M0 18 H100 V21 H0 Z" fill="#C9A3B6" opacity=".45"/>
      <path d="M1 6 C20 4 40 7 60 5 S90 4 99 6 L100 19 H0 Z" fill="#5A2140"/>
      ${seedsSVG(3, 8, 94, 8, 11, s + 7, '#24091A', '#8A3A62')}
      <path d="M8 8 C30 6.5 50 8 72 6.6" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" fill="none" stroke-linecap="round"/>`],
    tl: (s) => { const r = rng(s); let sp = ''; for (let i = 0; i < 14; i++) sp += `<circle cx="${(6 + r() * 84).toFixed(1)}" cy="${(5 + r() * 7).toFixed(1)}" r="${(.5 + r() * .7).toFixed(2)}" fill="#8A4B1C" opacity=".8"/>`;
      return [92, 60, `${SH(92, 59)}
      <path d="M0 53 H92 V59 H0 Z" fill="#F1E3C2"/>
      <path d="M0 20 H92 V54 H0 Z" fill="#EFD9A0" filter="url(#f-pores)"/>
      <path d="M0 46 H92 V54 H0 Z" fill="#D9B672" opacity=".35"/>
      <path d="M0 21 C4 8 10 4 16 9 C22 2 30 3 34 9 C40 3 48 2 52 8 C58 3 66 4 70 9 C76 3 84 4 92 10 V22 H0 Z" fill="#FFFCF5" filter="url(#f-grain)"/>
      ${sp}`]; },
    choc: (s) => [96, 62, `${SH(96, 61)}
      <path d="M0 56 H96 V61 H0 Z" fill="#2A150D"/>
      <path d="M0 36 H96 V56 H0 Z" fill="#4E2D1F" filter="url(#f-crumb)"/>
      <path d="M0 29 H96 V36 H0 Z" fill="#2E1810"/>
      <path d="M0 10 H96 V29 H0 Z" fill="#53301F" filter="url(#f-crumb)"/>
      <path d="M1 4 C30 2 60 5 95 3 L96 11 H0 Z" fill="#22110A"/>
      <path d="M8 5.2 C28 4 44 5 62 4.2" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none" stroke-linecap="round"/>`],
    roll: (s) => { let d = ''; for (let a = 0; a < 15.5; a += .25) { const rr = 2 + a * 1.62; d += `${a ? 'L' : 'M'}${(36 + Math.cos(a) * rr).toFixed(1)} ${(40 + Math.sin(a) * rr).toFixed(1)} `; }
      return [72, 68, `${SH(72, 67)}
      <circle cx="36" cy="40" r="27" fill="#C99A5A"/>
      <circle cx="36" cy="40" r="25.5" fill="#EBCB90" filter="url(#f-pores)"/>
      <path d="${d}" stroke="#FFFBF2" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M20 14 C22 6 30 4 36 9 C42 3 50 6 52 14 Z" fill="#FFFCF5" filter="url(#f-grain)"/>
      <path d="M26 9 C24 1 34 -1 34 6 C34 10 28 12 26 9 Z" fill="#C8202C"/><path d="M40 9 C40 1 49 0 48 7 C47 11 41 12 40 9 Z" fill="#B81B27"/>
      <circle cx="28.5" cy="5" r=".5" fill="#F6E27A"/><circle cx="31" cy="7" r=".5" fill="#F6E27A"/><circle cx="44" cy="5" r=".5" fill="#F6E27A"/>`]; },
    tart: () => { let fl = ''; for (let x = 4; x < 90; x += 5) fl += `<path d="M${x} 30 V50" stroke="#B37A3A" stroke-opacity=".45" stroke-width="1"/>`;
      return [92, 52, `${SH(92, 51)}
      <path d="M2 28 H90 L88 50 H4 Z" fill="#D9A766" filter="url(#f-crumb)"/>${fl}
      <path d="M4 26 H88 V30 H4 Z" fill="#F4E0A2"/>
      <ellipse cx="18" cy="18" rx="10" ry="10" fill="#6E9E2E"/><ellipse cx="18" cy="18" rx="8.6" ry="8.6" fill="#8CC140"/><ellipse cx="18" cy="18" rx="3" ry="3" fill="#E9F2C8"/>
      ${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283; return `<ellipse cx="${(18 + Math.cos(a) * 4.6).toFixed(1)}" cy="${(18 + Math.sin(a) * 4.6).toFixed(1)}" rx=".9" ry=".5" fill="#1E1611" transform="rotate(${Math.round(a * 57.3)} ${(18 + Math.cos(a) * 4.6).toFixed(1)} ${(18 + Math.sin(a) * 4.6).toFixed(1)})"/>`; }).join('')}
      <path d="M32 27 C30 14 36 8 42 9 C48 8 54 14 52 27 Z" fill="#C8202C"/><path d="M36 14 C40 11 44 11 47 13" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/>
      <circle cx="38" cy="19" r=".6" fill="#F6E27A"/><circle cx="45" cy="17" r=".6" fill="#F6E27A"/><circle cx="42" cy="23" r=".6" fill="#F6E27A"/>
      <circle cx="62" cy="20" r="7" fill="#4B2A5A"/><ellipse cx="60" cy="17.5" rx="2.2" ry="1.2" fill="#fff" opacity=".45"/>
      <path d="M70 27 C70 15 80 10 88 14 C82 16 78 21 78 27 Z" fill="#F2A04A"/><path d="M71 22 C74 16 80 13 86 14" stroke="#FCE1A8" stroke-width="1.2" fill="none"/>`]; },
    alf: (s) => { const r = rng(s); let su = ''; for (let i = 0; i < 26; i++) su += `<circle cx="${(4 + r() * 58).toFixed(1)}" cy="${(3 + r() * 4).toFixed(1)}" r="${(.5 + r() * .9).toFixed(2)}" fill="#fff"/>`;
      return [66, 40, `${SH(66, 39)}
      <rect x="2" y="24" width="62" height="14" rx="6" fill="#E3BF86" filter="url(#f-crumb)"/>
      <path d="M1 17 C-1 21 0 25 4 25.5 H62 C66 25 67 21 65 17 Z" fill="#9C5A24"/>
      <path d="M6 18.5 C20 17.6 40 17.6 58 18.5" stroke="#E0A060" stroke-opacity=".6" stroke-width="1.2" fill="none"/>
      <rect x="2" y="5" width="62" height="14" rx="6" fill="#E8C890" filter="url(#f-crumb)"/>
      <path d="M6 6 H60 C62 6 63 7 63.5 8 H2.5 C3 7 4 6 6 6 Z" fill="#fff" opacity=".8"/>${su}`]; },
    truf: (s) => [34, 34, `${SH(34, 33)}<circle cx="17" cy="17" r="15" fill="#2A160E" filter="url(#f-crumb)"/><ellipse cx="12" cy="11" rx="4" ry="2.4" fill="#fff" opacity=".18"/>`],
    brownie: (s) => [64, 40, `${SH(64, 39)}
      <rect x="1" y="9" width="62" height="30" fill="#3A1F14" filter="url(#f-crumb)"/>
      <path d="${jag(1, 63, 7, 3, 12, s)} L63 12 L1 12 Z" fill="#5A3523"/>
      <path d="M10 9 L16 11 L22 8 M36 10 L42 8 L48 11" stroke="#2A150D" stroke-width=".9" fill="none"/>`],
    emp: () => { let sc = ''; for (let i = 0; i <= 14; i++) { const a = Math.PI - i / 14 * Math.PI; const x = 44 + Math.cos(a) * 40, y = 44 - Math.sin(a) * 34; sc += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="#C27F34"/><circle cx="${(x - .8).toFixed(1)}" cy="${(y - 1).toFixed(1)}" r="1.3" fill="#F2C27A" opacity=".7"/>`; }
      return [88, 48, `${SH(88, 47)}
      <path d="M4 46 C4 6 84 6 84 46 Z" fill="#D99A45" filter="url(#f-crumb)"/>
      <path d="M12 44 C14 20 74 20 76 44 Z" fill="#B8752E" opacity=".35"/>
      ${sc}
      <path d="M24 22 C34 15 50 15 60 20" stroke="#FFE6B0" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/>`]; },
    hoj: (s) => { let ly = ''; for (let y = 10; y < 38; y += 3.4) ly += `<path d="${jag(2, 78, y, 1.6, 10, s + y)}" stroke="#B9813E" stroke-width=".9" fill="none" opacity=".8"/>`;
      return [80, 40, `${SH(80, 39)}<path d="${jag(2, 78, 7, 3, 12, s)} L78 39 L2 39 Z" fill="#EDC57F" filter="url(#f-crumb)"/>${ly}`]; },
    cup: () => [40, 56, `${SH(40, 55)}
      <path d="M6 12 L34 12 L30 54 H10 Z" fill="#fff" stroke="#d8d1c4"/>
      <path d="M7.6 24 L32.4 24 L31.2 38 H8.8 Z" fill="#A8713B"/>
      <path d="M3 7 H37 V12 H3 Z" fill="#2B2420"/><path d="M8 4 H32 L35 7 H5 Z" fill="#3a322d"/>`],
    frappe: () => [40, 60, `${SH(40, 59)}
      <path d="M7 14 L33 14 L30 58 H10 Z" fill="#EFE7DA" opacity=".9"/>
      <path d="M8.6 34 L31.4 34 L30 58 H10 Z" fill="#8A5A36"/><path d="M8 24 L32 24 L31.4 34 H8.6 Z" fill="#D8B48C"/>
      <path d="M7 14 C7 2 33 2 33 14 Z" fill="#fff" opacity=".85" stroke="#d8d1c4"/><path d="M19 -4 L22 10" stroke="#3B2219" stroke-width="2"/>`]
  };
  function partEl(id, idx) {
    const it = ITEMS[id];
    const [w, h, body] = PART[it.k](idx * 31 + 7);
    return { w, h, svg: `<svg viewBox="0 0 ${w} ${h}" style="--h:${h}" aria-hidden="true" focusable="false">${body}</svg>` };
  }

  /* ---------------- heure de Lima ---------------- */
  function lima() {
    const d = new Date(Date.now() - 5 * 3600e3); // America/Lima, UTC-5 sans heure d'été
    return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), dow: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
  }
  const hhmm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  function status() {
    const n = lima();
    let open = n.dow >= 1 && n.dow <= 6 && n.min >= 420 && n.min < 1260;
    if (FORCE_CLOSED) open = false;
    let txt;
    if (open) txt = l().open;
    else if (n.dow >= 1 && n.dow <= 6 && n.min < 420 && !FORCE_CLOSED) txt = l().closedToday;
    else if (n.dow === 0 || n.dow === 6) txt = l().closedMonday;
    else txt = l().closedTomorrow;
    return { open, txt, now: n };
  }
  function paintStatus() {
    const s = status();
    $('#status').textContent = s.txt;
    $('#clock').textContent = l().clock(hhmm(s.now.min));
    document.documentElement.classList.toggle('is-closed', !s.open);
    $$('#hours tr').forEach(tr => tr.classList.toggle('today', +tr.dataset.d === s.now.dow));
    return s;
  }

  /* ---------------- bords irréguliers ---------------- */
  function edgeURL(type, seed) {
    const r = rng(seed); let d = 'M0 100 L0 ';
    if (type === 'crumb') {
      const n = 120; let y = 50; d += '50';
      for (let i = 1; i <= n; i++) { y = Math.max(8, Math.min(92, y + (r() - .5) * 46)); d += ` L${(1000 * i / n).toFixed(1)} ${y.toFixed(1)}`; }
    } else if (type === 'soft') {
      const n = 26; d += '70';
      for (let i = 0; i < n; i++) { const x0 = 1000 * i / n, x1 = 1000 * (i + 1) / n, pk = 6 + r() * 34; d += ` C${(x0 + (x1 - x0) * .15).toFixed(1)} ${pk.toFixed(1)} ${(x0 + (x1 - x0) * .55).toFixed(1)} ${(pk - 4).toFixed(1)} ${x1.toFixed(1)} ${(60 + r() * 26).toFixed(1)}`; }
    } else if (type === 'peaks') {
      let x = 0, prev = 70; d += '70';
      while (x < 1000) { const step = 28 + r() * 70, x1 = Math.min(1000, x + step), pk = 4 + r() * 40, low = 55 + r() * 35;
        d += ` C${(x + step * .25).toFixed(1)} ${prev.toFixed(1)} ${(x + step * .3).toFixed(1)} ${pk.toFixed(1)} ${(x + step * .5).toFixed(1)} ${pk.toFixed(1)} S${(x + step * .8).toFixed(1)} ${low.toFixed(1)} ${x1.toFixed(1)} ${low.toFixed(1)}`; x = x1; prev = low; }
    } else {
      const n = 9; let prev = 50; d += '50';
      for (let i = 1; i <= n; i++) { const y = 22 + r() * 60; const x0 = 1000 * (i - 1) / n, x1 = 1000 * i / n; d += ` C${(x0 + (x1 - x0) * .4).toFixed(1)} ${prev.toFixed(1)} ${(x0 + (x1 - x0) * .6).toFixed(1)} ${y.toFixed(1)} ${x1.toFixed(1)} ${y.toFixed(1)}`; prev = y; }
    }
    d += ' L1000 100 Z';
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 100' preserveAspectRatio='none'><path d='${d}'/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  let es = 11;
  $$('.l-mara,.wavy').forEach(el => el.style.setProperty('--edge', edgeURL('wave', es += 13)));
  $$('.crumbly').forEach(el => el.style.setProperty('--edge', edgeURL('crumb', es += 13)));
  $$('.wavy-soft').forEach(el => el.style.setProperty('--edge', edgeURL('peaks', es += 13)));

  /* ---------------- graines du nappage ---------------- */
  function drawSeeds() {
    const box = $('#mara'), svg = $('#seedsHero');
    const R = box.getBoundingClientRect(); const W = R.width, H = R.height;
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);
    const avoid = ['.name span', '.sub', '.topline .mark', '.topline-r'].flatMap(s => $$(s, box)).map(e => {
      const r = e.getBoundingClientRect(); return { x0: r.left - R.left - 10, x1: r.right - R.left + 10, y0: r.top - R.top - 6, y1: r.bottom - R.top + 6 };
    });
    const desk = W >= 820, r = rng(20261203);
    const n = Math.round(W * H / (desk ? 1350 : 1000));
    const sc = desk ? 1.12 : .86;
    let o = '';
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = 16 + r() * (H - 22), q = (2.3 + r() * 1.8) * sc, a = Math.round(r() * 180);
      const hit = avoid.some(b => x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1);
      const depth = r();
      if (hit && depth > .5) continue;
      const deep = hit || depth < .45;
      const op = hit ? .2 : deep ? .38 + depth * .4 : 1;
      o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})" opacity="${op.toFixed(2)}">` +
        `<path d="M${(-q * 2).toFixed(2)} 0 C${(-q * 2).toFixed(2)} ${(-q * 1.5).toFixed(2)} ${(q * 1.6).toFixed(2)} ${(-q * 1.6).toFixed(2)} ${(q * 2.1).toFixed(2)} 0 C${(q * 1.6).toFixed(2)} ${(q * 1.6).toFixed(2)} ${(-q * 2).toFixed(2)} ${(q * 1.5).toFixed(2)} ${(-q * 2).toFixed(2)} 0 Z" fill="#E48A00" fill-opacity=".42"/>` +
        `<path d="M${(-q * 1.05).toFixed(2)} 0 C${(-q).toFixed(2)} ${(-q * .78).toFixed(2)} ${(q * .8).toFixed(2)} ${(-q * .8).toFixed(2)} ${(q * 1.15).toFixed(2)} 0 C${(q * .8).toFixed(2)} ${(q * .8).toFixed(2)} ${(-q).toFixed(2)} ${(q * .78).toFixed(2)} ${(-q * 1.05).toFixed(2)} 0 Z" fill="${deep ? '#7A4208' : '#1E1611'}"/>` +
        (deep ? '' : `<ellipse cx="${(-q * .25).toFixed(2)}" cy="${(-q * .3).toFixed(2)}" rx="${(q * .42).toFixed(2)}" ry="${(q * .14).toFixed(2)}" fill="#fff" fill-opacity=".55"/>`) + `</g>`;
    }
    svg.innerHTML = o;
  }


  /* ---------------- coupe tres leches (SVG au pixel) ---------------- */
  function drawTL() {
    const svg = $('#tlSvg'); if (!svg) return;
    const W = Math.round(svg.clientWidth), H = Math.round(svg.clientHeight); if (!W || !H) return;
    const desk = W >= 820, k = desk ? 1 : .72, r = rng(3141);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const creamB = Math.round(H * .34), milkH = Math.round(H * .085), spB = H - milkH;
    let o = `<defs>
      <linearGradient id="tlC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFD"/><stop offset=".7" stop-color="#FBF4E4"/><stop offset="1" stop-color="#EFE3C9"/></linearGradient>
      <linearGradient id="tlS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E3AE"/><stop offset=".42" stop-color="#EFD497"/><stop offset=".72" stop-color="#E0B866"/><stop offset="1" stop-color="#C99446"/></linearGradient>
      <linearGradient id="tlM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF2DC"/><stop offset="1" stop-color="#E9D7AE"/></linearGradient>
      <linearGradient id="tlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>`;
    // éponge
    o += `<rect x="0" y="${creamB - 10}" width="${W}" height="${spB - creamB + 10}" fill="url(#tlS)"/>`;
    o += `<rect x="0" y="${creamB - 10}" width="${W}" height="${spB - creamB + 10}" fill="#EFD497" opacity=".35" filter="url(#f-grain)"/>`;
    const spH = spB - creamB, nH = Math.round(W * spH / (desk ? 70 : 60));
    let holes = '';
    for (let i = 0; i < nH; i++) {
      const x = r() * W, y = creamB + 3 + r() * (spH - 6), t = (y - creamB) / spH;
      const rx = (0.9 + r() * r() * 4.6) * k, ry = rx * (.55 + r() * .4), a = Math.round((r() - .5) * 50);
      const soaked = t > .62 && r() < t;
      holes += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})">` +
        `<ellipse cy="${(ry * .45).toFixed(2)}" rx="${(rx * 1.05).toFixed(2)}" ry="${ry.toFixed(2)}" fill="#FFF6DA" opacity=".55"/>` +
        `<ellipse rx="${rx.toFixed(2)}" ry="${ry.toFixed(2)}" fill="${soaked ? '#F3E2B8' : '#B98A45'}" opacity="${soaked ? .95 : (.45 + r() * .35).toFixed(2)}"/>` +
        (soaked ? `<ellipse cx="${(-rx * .3).toFixed(2)}" cy="${(-ry * .3).toFixed(2)}" rx="${(rx * .35).toFixed(2)}" ry="${(ry * .22).toFixed(2)}" fill="#fff" opacity=".8"/>` : '') + `</g>`;
    }
    o += holes;
    // brillance de l'imbibition
    o += `<rect x="0" y="${spB - spH * .34}" width="${W}" height="${spH * .3}" fill="url(#tlG)"/>`;
    for (let i = 0; i < W / 90; i++) { const x = r() * W, y = spB - spH * (.08 + r() * .22), w = (20 + r() * 60) * k; o += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} h${w.toFixed(1)}" stroke="#fff" stroke-opacity="${(.25 + r() * .3).toFixed(2)}" stroke-width="${(1 + r()).toFixed(1)}" stroke-linecap="round"/>`; }
    // lait
    o += `<rect x="0" y="${spB}" width="${W}" height="${milkH}" fill="url(#tlM)"/><path d="M0 ${spB + 1.5} H${W}" stroke="#fff" stroke-opacity=".9" stroke-width="2"/>`;
    o += `<path d="M0 ${spB} H${W}" stroke="#B58642" stroke-opacity=".5" stroke-width="1"/>`;
    // chantilly en crêtes
    let x = 0, d = `M0 ${H} L0 ${creamB}`, crests = [], outline = `M0 ${creamB}`;
    while (x < W) {
      const hw = (24 + r() * 38) * k * (desk ? 1.35 : 1), cx = x + hw, pk = creamB * (.1 + r() * .42), base = creamB - (2 + r() * creamB * .22), x1 = x + hw * 2, lean = (r() - .5) * hw * .5;
      const seg = ` C${(x + hw * .45).toFixed(1)} ${base.toFixed(1)} ${(cx - hw * .4 + lean).toFixed(1)} ${pk.toFixed(1)} ${(cx + lean).toFixed(1)} ${pk.toFixed(1)} C${(cx + hw * .45 + lean).toFixed(1)} ${pk.toFixed(1)} ${(x1 - hw * .45).toFixed(1)} ${base.toFixed(1)} ${x1.toFixed(1)} ${base.toFixed(1)}`;
      d += seg; outline += seg; crests.push({ x, cx: cx + lean, hw, pk, base }); x = x1;
    }
    d += ` L${x.toFixed(1)} ${H} Z`;
    // ombre portée de la crème sur l'éponge
    o += `<path d="M0 ${creamB + 2} H${W}" stroke="#9B7134" stroke-opacity=".28" stroke-width="5" filter="url(#f-grain)"/>`;
    o += `<clipPath id="tlCl"><rect x="0" y="0" width="${W}" height="${creamB + 3}"/></clipPath>`;
    o += `<g clip-path="url(#tlCl)"><path d="${d}" fill="url(#tlC)"/><path d="${d}" fill="#FFFDF6" opacity=".4" filter="url(#f-grain)"/>`;
    // modelé des crêtes + cannelle
    let sh = '', dust = '';
    crests.forEach(c => {
      sh += `<path d="M${(c.cx + 1).toFixed(1)} ${(c.pk + 3).toFixed(1)} C${(c.cx + c.hw * .25).toFixed(1)} ${(c.pk + (c.base - c.pk) * .4).toFixed(1)} ${(c.cx + c.hw * .5).toFixed(1)} ${(c.base - 2).toFixed(1)} ${(c.cx + c.hw * .7).toFixed(1)} ${(creamB + 2).toFixed(1)}" stroke="#DCCCAA" stroke-opacity=".32" stroke-width="${(3 * k + 1).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
      sh += `<path d="M${(c.cx - c.hw * .2).toFixed(1)} ${(c.pk + 6).toFixed(1)} C${(c.cx - c.hw * .32).toFixed(1)} ${(c.pk + 14).toFixed(1)} ${(c.cx - c.hw * .5).toFixed(1)} ${(c.base - 4).toFixed(1)} ${(c.cx - c.hw * .62).toFixed(1)} ${(c.base + 6).toFixed(1)}" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      const nd = Math.round(14 + r() * 22);
      for (let j = 0; j < nd; j++) {
        const u = (r() * 2 - 1), px = c.cx + u * c.hw * .9, py = c.pk + (c.base - c.pk) * u * u + 1 + r() * r() * 9 * k;
        dust += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${((.35 + r() * .75) * (desk ? 1 : .85)).toFixed(2)}" fill="${r() < .5 ? '#7A3E14' : '#9A5622'}" opacity="${(.55 + r() * .4).toFixed(2)}"/>`;
      }
    });
    o += sh + dust + `</g>`;
    o += `<path d="${outline}" fill="none" stroke="#C9B58F" stroke-opacity=".45" stroke-width="1"/>`;
    svg.innerHTML = o;
  }

  /* ---------------- cuillère + coulure ---------------- */
  function placeSpoon() {
    const S = $('#slice').getBoundingClientRect(), C = $('#cream').getBoundingClientRect(), M = $('#mara').getBoundingClientRect();
    const P = $('.plate').getBoundingClientRect();
    const sp = $('#spoon'); const desk = S.width >= 820;
    const drip = $('#drip');
    drip.style.top = `${C.top - S.top + 6}px`;
    if (document.documentElement.classList.contains('is-closed')) {
      const w = desk ? Math.min(360, S.width * .25) : 196, h = w * 64 / 520;
      sp.style.width = `${w}px`; sp.style.height = `${h}px`;
      sp.style.left = `${S.width - w - (desk ? S.width * .07 : 18)}px`;
      sp.style.top = `${P.top - S.top - h * .62}px`;
      sp.style.transform = 'none';
      return;
    }
    const entryX = desk ? S.width * .845 : S.width - 40;
    const entryY = C.top - S.top + C.height * (desk ? .5 : .56);
    const topY = desk ? M.top - S.top + 92 : C.top - S.top - 34;
    const H = (entryY - topY) / (382 / 520), W = H * 64 / 520;
    sp.style.height = `${H}px`; sp.style.width = `${W}px`;
    sp.style.left = `${entryX - W / 2}px`; sp.style.top = `${entryY - H * 388 / 520}px`;
    sp.style.transform = `rotate(${desk ? 15 : 13}deg)`;
  }

  /* ---------------- vitrine ---------------- */
  const PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v14M1 8h14" stroke="currentColor" stroke-width="2"/></svg>';
  function renderVitrina() {
    $('#fams').innerHTML = FAM.map((f, i) => `
      <article class="fam rv">
        <div class="fam-h">
          <h3 class="fam-n"><small>0${i + 1}</small>${f[lang]}</h3>
          <div class="fam-cut" aria-hidden="true">${(() => { const [w, h, b] = PART[f.cut](i * 17 + 5); return `<svg viewBox="0 0 ${w} ${h}">${b}</svg>`; })()}</div>
          ${f.photo ? `<figure class="fam-ph"><img src="${IMG(f.photo.id, 1100)}" alt="${f.photo.alt}" loading="lazy" width="1100" height="420"><figcaption>${f.photo[lang]} · ${l().ilus}</figcaption></figure>` : ''}
        </div>
        <ul class="prods">${f.items.map(it => `
          <li class="prod" data-id="${it.id}">
            <div><p class="prod-n">${it.n}</p><p class="prod-d">${it[lang]}</p></div>
            <div class="prod-a"><span class="prod-q" data-q="${it.id}"></span><button type="button" class="plus" data-add="${it.id}" aria-label="${l().add(it.n)}">${PLUS}</button></div>
          </li>`).join('')}
        </ul>
      </article>`).join('');
    $('#quick').innerHTML = ['cc-mara', 'tresleches', 'alfajor', 'empanada'].map(id => `<button type="button" data-add="${id}" aria-label="${l().add(ITEMS[id].n)}">${PLUS}${ITEMS[id].n}</button>`).join('');
    observe();
  }

  /* ---------------- la caja ---------------- */
  let units = []; // ids dans l'ordre d'ajout
  let justAdded = -1;
  const counts = () => units.reduce((m, id) => (m[id] = (m[id] || 0) + 1, m), {});
  const MAX = 24;

  function add(id) {
    if (units.filter(u => u === id).length >= MAX) return;
    units.push(id); justAdded = units.length - 1; renderBox();
    $$('.boxlink').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }
  function removeAt(i) { units.splice(i, 1); justAdded = -1; renderBox(); }
  function removeOne(id) { const i = units.lastIndexOf(id); if (i > -1) removeAt(i); }

  function renderBox() {
    const inBox = $('#boxIn'), cups = $('#cups');
    let html = '', cupHtml = '';
    units.forEach((id, i) => {
      const p = partEl(id, i), it = ITEMS[id];
      const b = `<button type="button" class="part${i === justAdded && !reduce ? ' drop' : ''}" data-i="${i}" aria-label="${l().remove(it.n)}">${p.svg}</button>`;
      if (DRINK.has(it.k)) cupHtml += b; else html += b;
    });
    inBox.innerHTML = html; cups.innerHTML = cupHtml;
    // capacité : ce qui dépasse en haut de la boîte est compté, pas dessiné
    let hidden = 0;
    $$('.part', inBox).forEach(el => { if (el.offsetTop < -2) { el.hidden = true; hidden++; } });
    const more = $('#boxMore'); more.hidden = !hidden; more.textContent = hidden ? l().more_n(hidden) : '';
    $('#boxEmpty').hidden = units.length > 0;
    $('#box').classList.toggle('has-units', units.some(u => !DRINK.has(ITEMS[u].k)));
    renderLines(); renderMsg();
    const n = units.length;
    $$('[data-count]').forEach(e => { e.textContent = `(${n})`; });
    const c = counts();
    $$('[data-q]').forEach(e => { const k = c[e.dataset.q] || 0; e.textContent = k ? l().inbox(k) : ''; e.closest('.prod')?.classList.toggle('in', k > 0); });
  }
  function renderLines() {
    const c = counts(), order = [...new Set(units)];
    $('#lines').innerHTML = order.map(id => `
      <li class="line"><span class="line-n">${ITEMS[id].n}</span>
        <span class="step"><button type="button" data-less="${id}" aria-label="${l().less}: ${ITEMS[id].n}">−</button><output aria-live="polite">${c[id]}</output><button type="button" data-add="${id}" aria-label="${l().more}: ${ITEMS[id].n}">+</button></span>
      </li>`).join('');
  }

  /* ---------------- recojo ---------------- */
  const DAYS_ES = L.es.days;
  const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];
  const isHoliday = (m, d) => m === 11 && (d === 8 || d === 9);
  function fillDays() {
    const sel = $('#fDay'), prev = sel.value, n = lima();
    const base = Date.UTC(n.y, n.m, n.d);
    const opts = [];
    for (let k = 0; opts.length < 8 && k < 14; k++) {
      const dt = new Date(base + k * 864e5), dow = dt.getUTCDay();
      if (dow === 0) continue;
      if (k === 0 && (n.min >= 1230 || FORCE_CLOSED && n.min >= 420)) continue;
      const m = dt.getUTCMonth(), d = dt.getUTCDate();
      const pre = k === 0 ? `${l().today}, ` : k === 1 ? `${l().tomorrow}, ` : '';
      const lbl = `${pre}${l().days[dow]} ${d} ${l().months[m]}${isHoliday(m, d) ? ` · ${l().holiday}` : ''}`;
      opts.push(`<option value="${dt.toISOString().slice(0, 10)}" data-k="${k}">${lbl}</option>`);
    }
    sel.innerHTML = opts.join('');
    if (prev && $$('option', sel).some(o => o.value === prev)) sel.value = prev;
    fillTimes();
  }
  function fillTimes() {
    const sel = $('#fTime'), prev = sel.value, o = $('#fDay').selectedOptions[0];
    const today = o && o.dataset.k === '0';
    let start = 420; if (today) start = Math.max(420, Math.ceil((lima().min + 30) / 30) * 30);
    const opts = []; for (let m = start; m <= 1230; m += 30) opts.push(`<option value="${hhmm(m)}">${hhmm(m)}</option>`);
    sel.innerHTML = opts.join('');
    if (prev && $$('option', sel).some(x => x.value === prev)) sel.value = prev;
    const [y, mo, d] = ($('#fDay').value || '').split('-').map(Number);
    const hint = $('#dayHint');
    if (isHoliday(mo - 1, d)) { hint.textContent = l().holWarn; hint.classList.add('warn'); }
    else { hint.textContent = t('dayHint'); hint.classList.remove('warn'); }
  }

  /* ---------------- message ---------------- */
  function message() {
    const c = counts(), order = [...new Set(units)];
    const lines = ['Hola, quisiera separar:'];
    if (!order.length) lines.push('…');
    order.forEach(id => lines.push(`• ${c[id]} × ${ITEMS[id].n}`));
    const v = $('#fDay').value;
    if (v) { const [y, m, d] = v.split('-').map(Number); const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); lines.push('', `Recojo: ${DAYS_ES[dow]} ${d} de ${MONTHS_ES[m - 1]}, a las ${$('#fTime').value}`); }
    const name = $('#fName').value.trim();
    lines.push(`A nombre de: ${name || '…'}`);
    const note = $('#fNote').value.trim();
    if (note) lines.push(`Nota: ${note}`);
    lines.push('', '¡Gracias!');
    return lines.join('\n');
  }
  function renderMsg() {
    const msg = message();
    $('#msg').textContent = msg;
    const a = $('#send');
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    a.setAttribute('aria-disabled', units.length ? 'false' : 'true');
  }

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#fName').placeholder = l().namePh; $('#fNote').placeholder = l().notePh;
    renderVitrina(); fillDays(); renderBox(); paintStatus();
    requestAnimationFrame(() => { drawSeeds(); placeSpoon(); });
  }

  /* ---------------- événements ---------------- */
  document.addEventListener('click', (e) => {
    const addB = e.target.closest('[data-add]'); if (addB) { add(addB.dataset.add); return; }
    const less = e.target.closest('[data-less]'); if (less) { removeOne(less.dataset.less); return; }
    const part = e.target.closest('.part');
    if (part) { const i = +part.dataset.i; if (reduce) removeAt(i); else { part.classList.add('out'); setTimeout(() => removeAt(i), 220); } return; }
    const lb = e.target.closest('.lang button'); if (lb && lb.dataset.lang !== lang) { lang = lb.dataset.lang; applyLang(); }
  });
  $('#fDay').addEventListener('change', () => { fillTimes(); renderMsg(); });
  ['#fTime', '#fName', '#fNote'].forEach(s => $(s).addEventListener('input', renderMsg));
  $('#send').addEventListener('click', (e) => {
    if (!units.length) { e.preventDefault(); return; }
    if (!$('#fName').value.trim()) {
      e.preventDefault();
      const f = $('#fName'); f.setAttribute('aria-invalid', 'true'); f.focus();
      $('#sendNote').textContent = l().needName; $('#sendNote').classList.add('f-hint', 'warn');
    }
  });
  $('#fName').addEventListener('input', () => { $('#fName').removeAttribute('aria-invalid'); $('#sendNote').textContent = t('sendNote'); $('#sendNote').classList.remove('warn'); });

  // bandeau démo
  const setDemoH = () => document.documentElement.style.setProperty('--demo-h', `${document.body.classList.contains('no-demo') ? 0 : $('#demo').offsetHeight}px`);
  $('#demoClose').addEventListener('click', () => { document.body.classList.add('no-demo'); setDemoH(); requestAnimationFrame(() => { drawSeeds(); placeSpoon(); }); });

  // révélations
  let io;
  function observe() {
    if (reduce || !('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('on')); return; }
    io = io || new IntersectionObserver((en) => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv:not(.on)').forEach(e => io.observe(e));
  }
  $$('.quotes li, .piso-fig, .piso-txt, .map, .info').forEach(e => e.classList.add('rv'));

  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { setDemoH(); drawSeeds(); placeSpoon(); drawTL(); }, 120); });
  setInterval(() => { paintStatus(); placeSpoon(); }, 60000);

  setDemoH();
  applyLang();
  drawTL();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { drawSeeds(); placeSpoon(); });

  // accès pour tests
  window.__caja = { add, units: () => units.slice(), message };
})();
