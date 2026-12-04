/* El Pandequeso — la bandeja, la bolsa, la hora de Cartagena */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SVGNS = 'http://www.w3.org/2000/svg';
  const WA = '573005051065';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- aléatoire déterministe + formes organiques ---------- */
  function rng(seed) {
    return () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function blobPath(cx, cy, r, R, n = 7, jit = 0.38, sy = 1) {
    const pts = [];
    const a0 = R() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * Math.PI * 2;
      const rr = r * (1 - jit / 2 + R() * jit);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sy]);
    }
    let d = '';
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (i === 0) d += `M${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d + 'Z';
  }
  function smooth(pts) {
    const n = pts.length; let d = '';
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (i === 0) d += `M${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d + 'Z';
  }
  const el = (tag, attrs) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  function fillBlobs(g) {
    const t = g.dataset.blobs, R = rng(+g.dataset.seed || 1), n = +g.dataset.n || 8, d = g.dataset;
    const add = (path, fill, op) => g.appendChild(el('path', { d: path, fill, ...(op ? { opacity: op } : {}) }));
    if (t === 'cheese') {
      const cx = +d.cx, cy = +d.cy, rx = +d.rx, ry = +d.ry, hx = +d.hx, hy = +d.hy, r = +d.r;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + R() * 0.35;
        const f = 0.18 + R() * 0.62;
        const x = cx + Math.cos(a) * (hx + f * (rx - hx));
        const y = cy + Math.sin(a) * (hy + f * (ry - hy));
        const rr = r * (0.7 + R() * 0.6) * (y > cy ? 1.08 : 0.9);
        add(blobPath(x, y, rr, R, 8, 0.55, 0.6), '#C47F31');
        add(blobPath(x - rr * .08, y - rr * .1, rr * .82, R, 8, 0.55, 0.6), '#EBBE62');
        if (R() > 0.3) add(blobPath(x + (R() - .5) * rr * .7, y + rr * .12, rr * (0.3 + R() * .25), R, 6, .5, .6), '#A9632A');
        if (R() > 0.45) add(blobPath(x - rr * .3, y - rr * .28, rr * .26, R, 5, .3, .55), '#F7DE9C');
      }
      for (let i = 0; i < n * 1.2; i++) {
        const a = R() * Math.PI * 2, f = 0.1 + R() * 0.85;
        add(blobPath(cx + Math.cos(a) * (hx + f * (rx - hx)), cy + Math.sin(a) * (hy + f * (ry - hy)), 0.6 + R() * 0.8, R, 5, .5, .7), R() > .35 ? '#7A4417' : '#E6B45E');
      }
    } else if (t === 'gratin') {
      const x1 = +d.x1, y1 = +d.y1, x2 = +d.x2, y2 = +d.y2, w = +d.w, r = +d.r;
      for (let i = 0; i < n; i++) {
        const f = (i + R() * 0.6) / n;
        const x = x1 + (x2 - x1) * f + (R() - .5) * w, y = y1 + (y2 - y1) * f;
        const rr = r * (0.6 + f * 0.6) * (0.75 + R() * 0.5);
        add(blobPath(x, y, rr, R, 7, .5, .8), '#C47F31');
        add(blobPath(x - rr * .1, y - rr * .1, rr * .8, R, 7, .5, .8), '#EBBE62');
        add(blobPath(x + (R() - .5) * rr * .5, y + rr * .15, rr * (0.3 + R() * .3), R, 6, .5, .8), R() > .4 ? '#A9632A' : '#7E4417');
      }
      for (let i = 0; i < n * 1.4; i++) {
        const f = R();
        add(blobPath(x1 + (x2 - x1) * f + (R() - .5) * w * 1.6, y1 + (y2 - y1) * f, 0.5 + R() * 0.7, R, 5, .4, .9), R() > .4 ? '#6E3D15' : '#E6B45E');
      }
    } else if (t === 'ringband') {
      // fromage fondu sur le dessus de l'anneau, en arcs interrompus
      const cx = +d.cx, cy = +d.cy, ax = +d.ax, ay = +d.ay, bx = +d.bx, by = +d.by;
      const arcs = [[-0.3, 1.1], [1.35, 2.5], [2.75, 4.05], [4.3, 5.75]];
      arcs.forEach(([a0, a1]) => {
        a0 += (R() - .5) * .3; a1 += (R() - .5) * .3;
        const steps = 7, outer = [], inner = [];
        for (let k = 0; k <= steps; k++) {
          const a = a0 + (a1 - a0) * k / steps;
          const taper = Math.sin(Math.PI * k / steps) * .7 + .3;
          const mid = .5 + (R() - .5) * .25, half = (.28 + R() * .14) * taper;
          const fo = mid + half, fi = mid - half;
          outer.push([cx + Math.cos(a) * (ax + fo * (bx - ax)), cy + Math.sin(a) * (ay + fo * (by - ay))]);
          inner.push([cx + Math.cos(a) * (ax + fi * (bx - ax)), cy + Math.sin(a) * (ay + fi * (by - ay))]);
        }
        const pts = outer.concat(inner.reverse());
        add(smooth(pts), '#E7B65A');
        g.lastChild.setAttribute('stroke', '#B8722C'); g.lastChild.setAttribute('stroke-width', '1.1');
      });
      for (let i = 0; i < 16; i++) {
        const a = R() * Math.PI * 2, f = .25 + R() * .5;
        const x = cx + Math.cos(a) * (ax + f * (bx - ax)), y = cy + Math.sin(a) * (ay + f * (by - ay));
        add(blobPath(x, y, 1 + R() * 1.8, R, 6, .5, .7), R() > .35 ? '#A65F24' : '#F6D990');
      }
    } else if (t === 'band' || t === 'ooze') {
      const x1 = +d.x1, y1 = +d.y1, x2 = +d.x2, y2 = +d.y2, w1 = +d.w1, w2 = +d.w2;
      const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
      const steps = t === 'band' ? 14 : 12, A = [], B = [];
      for (let k = 0; k <= steps; k++) {
        const u = k / steps, w = (w1 + (w2 - w1) * u) * (0.7 + R() * 0.45) * (k === 0 || k === steps ? .45 : 1);
        const x = x1 + (x2 - x1) * u + nx * (R() - .5) * 1.2, y = y1 + (y2 - y1) * u + ny * (R() - .5) * 1.2;
        A.push([x + nx * w / 2, y + ny * w / 2]); B.push([x - nx * w / 2, y - ny * w / 2]);
      }
      const pts = A.concat(B.reverse());
      if (t === 'band') {
        add(smooth(pts), '#E7B65A'); g.lastChild.setAttribute('stroke', '#B8722C'); g.lastChild.setAttribute('stroke-width', '.9');
        for (let i = 0; i < (+d.spots || 8); i++) {
          const u = R(), x = x1 + (x2 - x1) * u + (R() - .5) * (w1 + (w2 - w1) * u) * .6, y = y1 + (y2 - y1) * u;
          add(blobPath(x, y, .8 + R() * (1 + u), R, 6, .5, .8), R() > .3 ? '#A65F24' : '#F6D990');
        }
      } else {
        add(smooth(pts), '#A8323A');
        const lower = A.map((p, i) => [p[0], p[1]]).slice(0, 0);
        const C = [], D = [];
        for (let k = 0; k <= steps; k++) { const q = B[steps - k], a = A[k]; C.push([a[0] * .45 + q[0] * .55, a[1] * .45 + q[1] * .55]); D.push(q); }
        add(smooth(C.concat(D.reverse())), '#701B24');
        const gx = x1 + (x2 - x1) * .38, gy = y1 + (y2 - y1) * .38;
        g.appendChild(el('path', { d: `M${gx} ${gy - 1.2}l${(x2 - x1) * .22} ${(y2 - y1) * .22}`, stroke: '#DE7579', 'stroke-width': 1.4, 'stroke-linecap': 'round', fill: 'none' }));
      }
    } else if (t === 'crumbs') {
      const cx = +d.cx, cy = +d.cy, rx = +d.rx, ry = +d.ry;
      const cols = ['#C98B3E', '#E3B672', '#9A5B22', '#D9A35A'];
      for (let i = 0; i < n; i++) {
        const a = R() * Math.PI * 2, f = Math.sqrt(R());
        add(blobPath(cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f, 0.9 + R() * 1.8, R, 5, .6, .75), cols[i % 4]);
      }
    } else if (t === 'stains') {
      const cx = +d.cx, cy = +d.cy, rx = +d.rx, ry = +d.ry;
      for (let i = 0; i < n; i++) {
        const x = cx + (R() * 2 - 1) * rx, y = cy + (R() * 2 - 1) * ry;
        const warm = R() > .4;
        add(blobPath(x, y, 18 + R() * 46, R, 8, .55, .42), warm ? '#A89A86' : '#B1B5B8', warm ? (.16 + R() * .16).toFixed(2) : (.3 + R() * .25).toFixed(2));
      }
    }
  }
  $$('[data-blobs]').forEach(fillBlobs);

  /* ---------- produits (seulement ceux prouvés) ---------- */
  const P = {
    ring: { sym: 'b-ring', tr: 't-ring', ar: 120 / 80, pack: .82, k: 1, one: 'pan de queso', many: 'panes de queso',
      name: { es: 'Panes de queso', en: 'Cheese bread' }, sub: { es: 'en rosca', en: 'ring-shaped' },
      desc: { es: 'Pan salado con queso. En la vitrina salen en rosca, doraditos y con el queso tostado encima.', en: 'Savoury bread with cheese. On the shelf they come ring-shaped and golden, with the cheese toasted on top.' } },
    stick: { sym: 'b-stick', tr: 't-stick', ar: 44 / 120, pack: .9, k: 1, one: 'palito de queso', many: 'palitos de queso',
      name: { es: 'Palitos de queso', en: 'Cheese sticks' }, sub: { es: 'gratinados', en: 'cheese-topped' },
      desc: { es: 'Largos y crocantes, con el queso gratinado por encima. Con el pan con bocadillo, los favoritos de Juan T. en Google.', en: 'Long and crisp, with cheese baked on top. With the bocadillo bread, Juan T.’s favourites on Google.' } },
    boca: { sym: 'b-boca', tr: 't-boca', ar: 120 / 80, pack: .84, k: 1, one: 'pan con bocadillo', many: 'panes con bocadillo',
      name: { es: 'Pan con bocadillo', en: 'Bread with bocadillo' }, sub: { es: 'de guayaba', en: 'guava paste' },
      desc: { es: 'Pan suave con bocadillo de guayaba por dentro: dulce, con su punto ácido.', en: 'Soft bread with guava bocadillo baked inside: sweet, with a little tang.' } },
    bun: { sym: 'b-bun', tr: 't-bun', ar: 100 / 80, pack: .84, k: 1, one: 'pan dulce', many: 'panes dulces',
      name: { es: 'Pan dulce y pastelería', en: 'Sweet bread & pastries' }, sub: { es: 'del día', en: 'of the day' },
      desc: { es: 'Panes dorados y brillantes, y lo dulce que salga ese día del horno.', en: 'Shiny golden rolls, and whatever sweet things come out of the oven that day.' } },
    cafe: { sym: 'b-cup', ar: 100 / 80, one: 'café frío', many: 'cafés fríos', name: { es: 'Café frío', en: 'Iced coffee' }, sub: { es: 'bebida', en: 'drink' } },
    capu: { sym: 'b-cup', ar: 100 / 80, one: 'capuchino', many: 'capuchinos', name: { es: 'Capuchino', en: 'Cappuccino' }, sub: { es: 'bebida', en: 'drink' } },
  };
  const BREADS = ['ring', 'stick', 'boca', 'bun'];
  const ORDER = ['stick', 'boca', 'ring', 'bun', 'cafe', 'capu'];
  const qty = Object.fromEntries(Object.keys(P).map(k => [k, 0]));
  const outIdx = Object.fromEntries(BREADS.map(k => [k, []]));   // emplacements vidés, dans l'ordre
  const slotCount = {};

  /* ---------- langue ---------- */
  const EN = {
    demo: 'Website proposal made by Go Star for El Pandequeso — unofficial preview',
    mybag: 'My bag', seebag: 'See my bag', sub: 'Bakery · Old Town · Cartagena', hint: 'Tap a bread to drop it in the bag.',
    ongoogle: 'on Google', reviews209: '209 reviews', 'cta-order': 'Order for pickup', 'cta-route': 'Directions',
    'horno-t': 'Out of the oven', 'horno-l': 'What’s on the trays depends on the day’s bake.',
    'coffee-t': 'Coffee: iced or cappuccino.', 'coffee-d': 'To go with the bread, at the same counter.',
    'porque-t': 'Why step in', r1: 'The bread is made right here. You smell it from the street.', r2: 'Neighbourhood prices in the middle of the Old Town.', r3: 'Where the neighbours buy their bread.',
    'dicen-t': 'What people say', 'dicen-l': 'on Google, from 209 reviews. A few, word for word:',
    'llegar-t': 'Getting here', near: 'Inside the walled city, a few steps from Plaza de los Coches and the Clock Tower, close to Plaza de la Aduana.',
    'hours-t': 'Opening hours', maps: 'Open in Google Maps', call: 'Call', cash: 'Cash only at the shop.', 'map-c': 'Simplified map · OpenStreetMap data',
    foot: 'Neighbourhood bakery · Cl. 34 #5-58, El Centro, Cartagena', 'foot-demo': 'Sample website made by Go Star. Not the bakery’s official site.',
    'sheet-t': 'Your bag', close: 'Close', 'sheet-hint': 'Tap a bread in the list to put it back on the tray.',
    when: 'When will you pick it up?', today: 'Today', tomorrow: 'Tomorrow', time: 'Time', name: 'Name', note: 'Note (optional)',
    preview: 'The message they’ll get (in Spanish)', send: 'Order on WhatsApp', 'sheet-fine': 'Cash only at the shop. The bakery confirms the total on WhatsApp.',
  };
  const ES = {};
  $$('[data-i18n]').forEach(e => { ES[e.dataset.i18n] = e.innerHTML; });
  let lang = 'es';
  try { const s = localStorage.getItem('pq-lang'); if (s === 'en' || s === 'es') lang = s; } catch (e) {}
  const T = (es, en) => (lang === 'en' ? en : es);

  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(e => { const k = e.dataset.i18n; const v = lang === 'en' ? EN[k] : ES[k]; if (v != null) e.innerHTML = v; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#demo-x').setAttribute('aria-label', T('Cerrar aviso', 'Close notice'));
    $('#bag').setAttribute('aria-label', T('Ver mi bolsa', 'See my bag'));
    document.title = T('El Pandequeso · Panadería en el Centro de Cartagena', 'El Pandequeso · Bakery in Cartagena’s Old Town');
    buildLevels(); buildList(); renderTray(); updateTime(); updateBag();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; try { localStorage.setItem('pq-lang', lang); } catch (e) {}
    applyLang();
  }));

  /* ---------- heure de Cartagena (UTC-5, sans heure d'été) ---------- */
  const forced = (() => {
    const p = new URLSearchParams(location.search).get('now');
    const m = p && p.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{1,2}):(\d{2})/);
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5])) : null;
  })();
  const nowCtg = () => forced || new Date(Date.now() - 5 * 3600e3);   // lire avec getUTC*
  const OPEN = 8 * 60;
  const closeOf = dow => (dow === 4 ? 20 * 60 : 20 * 60 + 30);
  const minsOf = d => d.getUTCHours() * 60 + d.getUTCMinutes();
  function fmt(m) {
    const h = Math.floor(m / 60), mi = m % 60, h12 = ((h + 11) % 12) + 1;
    const suf = h < 12 ? T('a. m.', 'a.m.') : T('p. m.', 'p.m.');
    return `${h12}:${String(mi).padStart(2, '0')} ${suf}`;
  }
  const fmtEs = m => { const h = Math.floor(m / 60), mi = m % 60; return `${((h + 11) % 12) + 1}:${String(mi).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
  function state() {
    const d = nowCtg(), dow = d.getUTCDay(), m = minsOf(d);
    return { d, dow, m, open: m >= OPEN && m < closeOf(dow), before: m < OPEN };
  }
  let isClosed = false;

  const DAYS = { es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  function updateTime() {
    const s = state();
    const wasClosed = isClosed;
    isClosed = !s.open;
    document.body.classList.toggle('is-closed', isClosed);
    const k = $('#tag-k'), t = $('#tag-t'), c = $('#tag-c');
    if (s.open) {
      k.textContent = T('Recién horneado', 'Fresh from the oven');
      t.textContent = T(`Abierto hasta las ${fmt(closeOf(s.dow))}`, `Open until ${fmt(closeOf(s.dow))}`);
    } else {
      k.textContent = T('Bandejas vacías', 'Empty trays');
      t.textContent = s.before ? T('Volvemos a hornear hoy a las 8:00 a. m.', 'Baking again today at 8:00 a.m.')
                               : T('Volvemos a hornear mañana a las 8:00 a. m.', 'Baking again tomorrow at 8:00 a.m.');
    }
    c.textContent = T(`Son las ${fmt(s.m)} en Cartagena`, `It’s ${fmt(s.m)} in Cartagena`);
    // horaires
    const tb = $('#hours'); tb.innerHTML = '';
    [1, 2, 3, 4, 5, 6, 0].forEach(dw => {
      const tr = document.createElement('tr');
      if (dw === s.dow) { tr.className = 'today'; tr.setAttribute('aria-current', 'date'); }
      tr.innerHTML = `<th scope="row">${DAYS[lang][dw]}${dw === s.dow ? ` <span class="q">${T('hoy', 'today')}</span>` : ''}</th><td>${fmt(OPEN)} – ${fmt(closeOf(dw))}</td>`;
      tb.appendChild(tr);
    });
    $('#now-line').textContent = s.open
      ? T(`Abierto ahora · cierra a las ${fmt(closeOf(s.dow))}`, `Open now · closes at ${fmt(closeOf(s.dow))}`)
      : T(`Cerrado ahora · abre ${s.before ? 'hoy' : 'mañana'} a las 8:00 a. m.`, `Closed now · opens ${s.before ? 'today' : 'tomorrow'} at 8:00 a.m.`);
    if (wasClosed !== isClosed) syncTray();
    buildSlots();
  }

  /* ---------- la bandeja ---------- */
  const rowsEl = $('#rows');
  function slotHTML(p, i, interactive) {
    const R = rng(i * 97 + p.length * 13 + 7);
    const rot = ((R() - .5) * (p === 'stick' ? 7 : 6)).toFixed(1);
    const br = (0.9 + R() * 0.16).toFixed(2), k = (0.9 + R() * 0.1).toFixed(2);
    const name = P[p].name[lang];
    const to = (0.55 + R() * 0.45).toFixed(2), dy = ((R() - .5) * 6).toFixed(1), dx = ((R() - .5) * 8).toFixed(1);
    const st = `--rot:${rot}deg;--br:${br};--k:${k};--dx:${dx}%;--dy:${dy}%;--to:${to}`;
    const inner = `<svg class="trace" viewBox="${vb(p)}" aria-hidden="true"><use href="#${P[p].tr}"/></svg><svg class="bread" viewBox="${vb(p)}" aria-hidden="true"><use href="#${P[p].sym}"/></svg>`;
    return interactive
      ? `<button type="button" class="slot" data-p="${p}" data-i="${i}" style="${st}" aria-label="${T('Echar a la bolsa', 'Add to bag')}: ${name}">${inner}</button>`
      : `<span class="slot" style="${st}">${inner}</span>`;
  }
  const vb = p => ({ ring: '0 0 120 80', stick: '0 0 44 120', boca: '0 0 120 80', bun: '0 0 100 80', cafe: '0 0 100 80', capu: '0 0 100 80' }[p]);

  function fitRow(row, p, interactive) {
    const cs = getComputedStyle(row);
    const w = row.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = row.clientHeight;
    if (!w || !h) return 0;
    const vis = h * P[p].ar * 0.95;
    const n = Math.max(2, Math.floor(w / (vis * P[p].pack)));
    row.style.setProperty('--sw', (w / n) + 'px');
    if (row.childElementCount !== n || row.dataset.lang !== lang) {
      row.innerHTML = Array.from({ length: n }, (_, i) => slotHTML(p, i, interactive)).join('');
      row.dataset.lang = lang;
    }
    return n;
  }
  function renderTray() {
    $$('.row', rowsEl).forEach(row => { const p = row.dataset.p; slotCount[p] = fitRow(row, p, true); });
    $$('.mini .row').forEach(row => fitRow(row, row.dataset.p, false));
    syncTray();
  }
  function syncTray() {
    BREADS.forEach(p => {
      const n = slotCount[p] || 0;
      let arr = outIdx[p].filter(i => i < n);
      const want = Math.min(qty[p], n);
      while (arr.length > want) arr.pop();
      // pioche des places libres en partant de la droite puis en sautant, comme une main qui se sert
      const order = []; for (let i = n - 1; i >= 0; i -= 2) order.push(i); for (let i = n - 2; i >= 0; i -= 2) order.push(i);
      for (const i of order) { if (arr.length >= want) break; if (!arr.includes(i)) arr.push(i); }
      outIdx[p] = arr;
      $$(`.row[data-p="${p}"] .slot`, rowsEl).forEach(b => {
        const i = +b.dataset.i, out = isClosed || arr.includes(i);
        b.classList.toggle('is-out', out);
        b.disabled = isClosed;
        b.setAttribute('aria-label', out
          ? T(`Devolver a la bandeja: ${P[p].name.es}`, `Put back on the tray: ${P[p].name.en}`)
          : T(`Echar a la bolsa: ${P[p].name.es}`, `Add to bag: ${P[p].name.en}`));
      });
    });
  }
  rowsEl.addEventListener('click', e => {
    const b = e.target.closest('.slot'); if (!b || b.disabled) return;
    const p = b.dataset.p, i = +b.dataset.i;
    if (b.classList.contains('is-out')) {               // remettre le pain
      outIdx[p] = outIdx[p].filter(x => x !== i);
      qty[p] = Math.max(0, qty[p] - 1);
      b.classList.remove('is-out'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      updateBag(); return;
    }
    fly(b.querySelector('.bread'), p);
    outIdx[p].push(i); qty[p]++;
    b.classList.add('is-out');
    syncTray();
    setTimeout(updateBag, reduce ? 0 : 560);
  });

  /* ---------- vol jusqu'à la bolsa ---------- */
  function target() {
    const bag = $('#bag');
    if (getComputedStyle(bag).display !== 'none') {
      const r = bag.querySelector('svg').getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) return { x: r.left + r.width * .5, y: r.top + r.height * .2, el: bag };
    }
    const m = $('#mbar-bag');
    if (getComputedStyle(m.parentElement).display !== 'none') { const r = m.querySelector('svg').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, el: m }; }
    const r = $('.top-bag').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, el: $('.top-bag') };
  }
  function fly(src, p) {
    const t = target();
    const bump = () => { t.el.classList.remove('bump'); void t.el.offsetWidth; t.el.classList.add('bump'); };
    if (reduce || !src) { bump(); return; }
    const r = src.getBoundingClientRect();
    const f = document.createElement('div');
    f.className = 'flyer';
    f.style.width = r.width + 'px'; f.style.height = r.height + 'px';
    f.innerHTML = `<svg viewBox="${vb(p)}"><use href="#${P[p].sym}"/></svg>`;
    document.body.appendChild(f);
    const sx = r.left, sy = r.top, tx = t.x - r.width / 2, ty = t.y - r.height / 2;
    const lift = Math.min(160, 60 + Math.abs(tx - sx) * .25);
    const end = t.el.id === 'bag' ? .55 : .4;
    const frames = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12, e = u;                                   // trajectoire parabolique
      const x = sx + (tx - sx) * e, y = sy + (ty - sy) * e - lift * 4 * u * (1 - u);
      frames.push({ transform: `translate(${x}px,${y}px) rotate(${-28 * u}deg) scale(${1 - (1 - end) * u})`, opacity: u > .92 ? 0 : 1 });
    }
    f.animate(frames, { duration: 620, easing: 'cubic-bezier(.35,.1,.55,1)', fill: 'forwards' }).onfinish = () => { f.remove(); bump(); };
  }

  /* ---------- la bolsa ---------- */
  const total = () => Object.values(qty).reduce((a, b) => a + b, 0);
  function updateBag() {
    const n = total();
    $$('.bag-n').forEach(e => (e.textContent = n));
    const bc = $('.bag-count');
    if (bc) {
      const onlyBread = !qty.cafe && !qty.capu;
      bc.textContent = n === 0 ? '0' : lang === 'en' ? `${n} ${n === 1 ? 'item' : 'items'}` : onlyBread ? `${n} ${n === 1 ? 'pan' : 'panes'}` : `${n} ${n === 1 ? 'cosa' : 'cosas'}`;
    }
    // pains qui dépassent du sac (les derniers ajoutés)
    const peek = $('#bag-peek'); peek.innerHTML = '';
    const items = []; ORDER.forEach(p => { if (BREADS.includes(p)) for (let i = 0; i < Math.min(qty[p], 3); i++) items.push(p); });
    const spots = [[44, 6, -14], [98, 2, 8], [70, 12, -4], [128, 8, 12], [56, 0, 6], [112, 10, -10]];
    items.slice(0, 6).forEach((p, i) => {
      const [x, y, rot] = spots[i];
      const w = p === 'stick' ? 30 : 64, h = p === 'stick' ? 82 : 46;
      const yy = p === 'stick' ? y - 34 : y + 4;
      const u = el('use', { href: `#${P[p].sym}`, x: x - w / 2, y: yy, width: w, height: h, transform: `rotate(${rot} ${x} ${yy + h})` });
      peek.appendChild(u);
    });
    $$('[data-add]').forEach(b => b.dataset.n = qty[b.dataset.add] || 0);
    $$('.bl').forEach(li => { const p = li.dataset.p; li.dataset.q = qty[p]; $('output', li).textContent = qty[p]; });
    buildMsg();
  }
  function changeQty(p, dlt) {
    qty[p] = Math.max(0, Math.min(60, qty[p] + dlt));
    if (BREADS.includes(p)) {
      if (dlt < 0) { const arr = outIdx[p]; const gone = arr.pop(); if (gone != null) { const b = $(`.row[data-p="${p}"] .slot[data-i="${gone}"]`, rowsEl); if (b && !isClosed) { b.classList.remove('is-out'); b.classList.add('pop'); } } }
      syncTray();
    }
    updateBag();
  }

  function buildList() {
    const ul = $('#blist'); ul.innerHTML = '';
    ORDER.forEach(p => {
      const li = document.createElement('li');
      li.className = 'bl'; li.dataset.p = p; li.dataset.q = qty[p];
      li.innerHTML = `<button type="button" class="bl-item" data-back="${p}"><svg viewBox="${vb(p)}" aria-hidden="true"><use href="#${P[p].sym}"/></svg><span><span class="bl-name">${P[p].name[lang]}</span><span class="bl-sub">${T('devolver uno', 'put one back')}</span></span></button>
        <div class="step" role="group" aria-label="${P[p].name[lang]}"><button type="button" data-d="-1" aria-label="${T('Quitar uno', 'Remove one')}">−</button><output aria-live="polite">${qty[p]}</output><button type="button" data-d="1" aria-label="${T('Agregar uno', 'Add one')}">+</button></div>`;
      ul.appendChild(li);
    });
  }
  $('#blist').addEventListener('click', e => {
    const back = e.target.closest('[data-back]');
    if (back) { if (qty[back.dataset.back] > 0) changeQty(back.dataset.back, -1); return; }
    const b = e.target.closest('[data-d]'); if (!b) return;
    changeQty(b.closest('.bl').dataset.p, +b.dataset.d);
  });

  /* ---------- carte : petites plaques sur étagères ---------- */
  const trayBgHTML = $('.tray-bg').outerHTML;
  function buildLevels() {
    const box = $('#levels');
    box.innerHTML = BREADS.map(p => `
      <article class="level" aria-labelledby="lv-${p}">
        <div class="level-in">
          <div class="level-tray">
            <div class="mini" aria-hidden="true">
              ${trayBgHTML}
              <div class="rows"><div class="row" data-p="${p}"></div></div>
              <div class="rim"><svg viewBox="0 0 1000 30" preserveAspectRatio="none"><path d="M0 0H1000V8H0Z" fill="#E7E9EA"/><path d="M0 8H1000V19H0Z" fill="#D2D5D8"/><path d="M0 19H1000V25H0Z" fill="#9EA3A7"/><path d="M0 25H1000V30H0Z" fill="#6F7478"/></svg><span class="stamp">${P[p].name.es.toUpperCase()}</span></div>
            </div>
          </div>
          <div class="level-text">
            <h3 id="lv-${p}">${P[p].name[lang]}</h3>
            <p>${P[p].desc[lang]}</p>
            <button type="button" class="text-link" data-add="${p}" data-n="${qty[p]}">${T('Agregar a la bolsa +', 'Add to bag +')}</button>
          </div>
        </div>
        <div class="shelf"></div>
      </article>`).join('');
    // les taches du fond sont déjà générées dans la copie
    const cof = $('.coffee');
    cof.querySelectorAll('[data-add]').forEach(b => b.remove());
    ['cafe', 'capu'].forEach(p => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'text-link'; b.dataset.add = p; b.dataset.n = qty[p];
      b.textContent = `${P[p].name[lang]} +`;
      cof.appendChild(b);
    });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (!a) return;
    const p = a.dataset.add;
    if (BREADS.includes(p) && !isClosed) {
      const free = $$(`.row[data-p="${p}"] .slot:not(.is-out)`, rowsEl);
      const r = a.closest('.level')?.querySelector('.mini .slot .bread');
      fly(r || (free[free.length - 1] && free[free.length - 1].querySelector('.bread')), p);
    } else { const t = target(); t.el.classList.remove('bump'); void t.el.offsetWidth; t.el.classList.add('bump'); }
    changeQty(p, 1);
  });

  /* ---------- créneaux de retrait ---------- */
  let day = 0;
  function slotsFor(off) {
    const s = state();
    const dow = (s.dow + off) % 7, close = closeOf(dow);
    let start = OPEN;
    if (off === 0) start = Math.max(OPEN, Math.ceil((s.m + 30) / 30) * 30);
    const out = []; for (let m = start; m <= close - 30; m += 30) out.push(m);
    return out;
  }
  function buildSlots() {
    const today = slotsFor(0);
    const dBtns = $$('#days button');
    dBtns[0].disabled = !today.length;
    if (!today.length && day === 0) day = 1;
    dBtns.forEach(b => b.setAttribute('aria-checked', String(+b.dataset.day === day)));
    const sel = $('#slot'), prev = sel.value;
    const list = slotsFor(day);
    sel.innerHTML = list.map(m => `<option value="${m}">${fmt(m)}</option>`).join('');
    if (list.includes(+prev)) sel.value = prev;
    $('#slot-note').textContent = !today.length
      ? T('Por hoy ya no quedan horas de retiro: le guardamos su pedido para mañana.', 'No pickup times left today: your order is for tomorrow.')
      : T(`Hoy quedan ${today.length} horarios de retiro, cada media hora hasta el cierre.`, `${today.length} pickup times left today, every half hour until closing.`);
    buildMsg();
  }
  $('#days').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; day = +b.dataset.day; buildSlots(); });
  $('#slot').addEventListener('change', buildMsg);
  $('#fname').addEventListener('input', () => { $('#wa-err').textContent = ''; buildMsg(); });
  $('#fnote').addEventListener('input', buildMsg);

  /* ---------- message WhatsApp (toujours en espagnol) ---------- */
  function buildMsg() {
    const parts = ORDER.filter(p => qty[p] > 0).map(p => `${qty[p]} ${qty[p] === 1 ? P[p].one : P[p].many}`);
    const wa = $('#wa');
    if (!parts.length) {
      $('#msg').textContent = T('Su bolsa está vacía. Toque un pan de la bandeja o use + en la lista.', 'Your bag is empty. Tap a bread on the tray or use + in the list.');
      wa.setAttribute('aria-disabled', 'true'); wa.href = `https://wa.me/${WA}`; return;
    }
    const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' y ' + parts[parts.length - 1] : parts[0];
    const m = +$('#slot').value;
    const when = `${day === 0 ? 'hoy' : 'mañana'} a las ${fmtEs(m)}`;
    const name = $('#fname').value.trim(), note = $('#fnote').value.trim();
    let txt = `Hola, quiero separar para recoger ${when}: ${list}.`;
    txt += `\nNombre: ${name || '…'}`;
    if (note) txt += `\nNota: ${note}`;
    txt += `\n¿Me confirman el total?`;
    if (lang === 'en') txt += `\n(cliente habla inglés)`;
    $('#msg').textContent = txt;
    wa.removeAttribute('aria-disabled');
    wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
  }
  $('#wa').addEventListener('click', e => {
    const err = $('#wa-err');
    if (!total()) { e.preventDefault(); err.textContent = T('Primero eche algo en la bolsa.', 'Put something in the bag first.'); return; }
    if (!$('#fname').value.trim()) { e.preventDefault(); err.textContent = T('Escriba su nombre para que le separen el pedido.', 'Add your name so they can set your order aside.'); $('#fname').focus(); return; }
    err.textContent = '';
  });

  /* ---------- ouverture de la feuille ---------- */
  const sheet = $('#sheet');
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open-bag]'); if (!o) return;
    e.preventDefault();
    buildSlots();
    if (!sheet.open) sheet.showModal();
  });
  $('#sheet-x').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

  /* ---------- bandeau démo ---------- */
  $('#demo-x').addEventListener('click', () => { $('#demo').hidden = true; try { sessionStorage.setItem('pq-demo', '0'); } catch (e) {} });
  try { if (sessionStorage.getItem('pq-demo') === '0') $('#demo').hidden = true; } catch (e) {}

  /* ---------- démarrage ---------- */
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(renderTray, 120); });
  applyLang();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderTray);
  if (!forced) setInterval(updateTime, 30000);
})();
