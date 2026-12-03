/* La Crème — "The board on the counter". Vanilla JS, no build. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PHONE = '+639245246491';
  const IMG = id => `https://images.unsplash.com/photo-${id}?w=1000&q=72&auto=format`;

  /* ---------- catalogue (only products listed in info.json; no prices) ---------- */
  const CAT = {
    cheesecake: { name: 'Blueberry cheesecake', ph: { id: '1690316408533-64e8ec494e8c', fx: .488, fy: .533, fr: .252, ar: .75 },
      board: { x: 37, y: 35, s: 33, r: -4, tx: 9, ty: 28, tr: -6 } },
    strawberry: { name: 'Signature strawberry cake', short: 'Strawberry cake', ph: { id: '1573730886197-8636f98b2de0', fx: .488, fy: .541, fr: .44, ar: 1.78 },
      board: { x: 69, y: 27, s: 27, r: 12, tx: 56, ty: 10, tr: 4 } },
    puffs: { name: 'Cream puffs', ph: { id: '1658607644854-ae66902a70b9', fx: .35, fy: .59, fr: .29, ar: 1.5, warm: true },
      board: { x: 31, y: 66, s: 26, r: 0, tx: 11, ty: 51, tr: -5 } },
    tiramisu: { name: 'Tiramisu' },
    financier: { name: 'Almond financier', ph: { id: '1638518937075-f01563cab100', fx: .497, fy: .487, fr: .35, ar: 1.6 },
      board: { x: 82, y: 56, s: 22, r: -18, tx: 85, ty: 72, tr: -6 } },
    cookie: { name: 'Macadamia almond cookie', short: 'Macadamia cookie', ph: { id: '1611082191524-1c049443f288', fx: .499, fy: .498, fr: .232, ar: 1.5 },
      board: { x: 57, y: 72, s: 15, r: 0, tx: 67, ty: 85, tr: 3 } },
    basque: { name: 'Basque cheesecake' },
    eggscone: { name: 'Egg scone' },
    strawscone: { name: 'Strawberry scone' },
    croissant: { name: 'Croissant' },
    cinnamon: { name: 'Cinnamon roll' },
    nycookie: { name: 'New York-style cookie' },
    spanish: { name: 'Spanish latte' },
    americano: { name: 'Americano' },
    seasalt: { name: 'Sea salt latte' },
    matcha: { name: 'Matcha latte' },
    cappuccino: { name: 'Cappuccino' },
    frappe: { name: 'Yogurt frappe' },
    tea: { name: 'Tea' }
  };
  const short = id => CAT[id].short || CAT[id].name;

  /* ---------- seeded random (stable drawings) ---------- */
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function el(tag, attrs = {}, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  const f1 = n => Math.round(n * 10) / 10;

  /* ---------- Cebu time & light ---------- */
  const params = new URLSearchParams(location.search);
  const forcedHour = params.has('hour') ? Math.max(0, Math.min(23, parseInt(params.get('hour'), 10) || 0)) : null;
  function manila() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    let h = +p.find(x => x.type === 'hour').value, m = +p.find(x => x.type === 'minute').value;
    if (forcedHour !== null) { h = forcedHour; m = 14; }
    return { h, m };
  }
  const fmt12 = (h, m) => `${(h % 12) || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;

  function tick() {
    const { h, m } = manila();
    const night = h < 6 || h >= 18;
    document.documentElement.dataset.light = night ? 'night' : 'day';
    $('meta[name="theme-color"]').content = night ? '#2B2622' : '#EDEAE4';
    $('#openTitle').textContent = night ? 'Still open.' : 'Open now — and all night.';
    $('#openClock').textContent = night ? `Night shift snacks are on the board. It's ${fmt12(h, m)} in Cebu.` : `It's ${fmt12(h, m)} in Cebu.`;
    const pos = (h + m / 60) / 24 * 100;
    const now = $('#rulerNow');
    now.style.left = pos + '%';
    $('#rulerNowLabel').textContent = `Now in Cebu · ${fmt12(h, m)}`;
    now.classList.toggle('is-end', pos > 72);
    now.classList.toggle('is-start', pos < 22);
    const rw = $('#ruler').getBoundingClientRect().width || 1000;
    $$('.tick[data-lbl]').forEach(t => {
      const tp = parseFloat(t.style.left);
      t.classList.toggle('is-near', Math.abs(tp - pos) / 100 * rw < 34);
    });
  }

  /* ---------- the log slice ---------- */
  function drawSlice(svg) {
    const R = rng(11), C = 500;
    const harm = [[2, 7], [3, 9], [5, 5], [8, 3.5], [13, 2.2], [21, 1.2], [34, .7]].map(([k, a]) => [k, a, R() * 6.283]);
    const edge = t => 468 + harm.reduce((s, [k, a, p]) => s + a * Math.sin(k * t + p), 0);
    const barkT = [[4, 4], [7, 3], [11, 2.5], [17, 2], [29, 1.5]].map(([k, a]) => [k, a, R() * 6.283]);
    const inner = t => edge(t) - (24 + barkT.reduce((s, [k, a, p]) => s + a * Math.sin(k * t + p), 0));
    const N = 240;
    const pathOf = (fn, ox = 0, oy = 0) => {
      let d = '';
      for (let i = 0; i <= N; i++) {
        const t = i / N * Math.PI * 2, r = fn(t);
        d += (i ? 'L' : 'M') + f1(C + ox + r * Math.cos(t)) + ' ' + f1(C + oy + r * Math.sin(t) * .975);
      }
      return d + 'Z';
    };
    const outerD = pathOf(edge), woodD = pathOf(inner);
    const defs = el('defs', {}, svg);
    const g1 = el('radialGradient', { id: 'woodG', cx: '47%', cy: '52%', r: '52%' }, defs);
    [['0', '#7d5a3e'], ['.45', '#6e4c34'], ['.8', '#654431'], ['.93', '#7f5b3d'], ['1', '#5a3d2a']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g1));
    const g2 = el('radialGradient', { id: 'lampG', cx: '28%', cy: '22%', r: '75%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#fff3e0', 'stop-opacity': '.16' }, g2);
    el('stop', { offset: '.6', 'stop-color': '#fff3e0', 'stop-opacity': '0' }, g2);
    el('stop', { offset: '1', 'stop-color': '#000', 'stop-opacity': '.18' }, g2);
    const fl = el('filter', { id: 'grain', x: '0', y: '0', width: '100%', height: '100%' }, defs);
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: '.9 .9', numOctaves: '2', seed: '4', result: 'n' }, fl);
    el('feColorMatrix', { type: 'matrix', values: '0 0 0 0 .16  0 0 0 0 .1  0 0 0 0 .06  0 0 0 -1.1 .72' }, fl);
    const fl2 = el('filter', { id: 'fibre', x: '0', y: '0', width: '100%', height: '100%' }, defs);
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: '.004 .06', numOctaves: '3', seed: '9' }, fl2);
    el('feColorMatrix', { type: 'matrix', values: '0 0 0 0 .25  0 0 0 0 .16  0 0 0 0 .1  0 0 0 -.9 .5' }, fl2);
    const cpO = el('clipPath', { id: 'cpOuter' }, defs); el('path', { d: outerD }, cpO);
    const cpW = el('clipPath', { id: 'cpWood' }, defs); el('path', { d: woodD }, cpW);
    const cpB = el('clipPath', { id: 'cpBark' }, defs); el('path', { d: outerD + woodD, 'clip-rule': 'evenodd' }, cpB);

    // bark
    el('path', { d: outerD, fill: '#3A2A20' }, svg);
    const bark = el('g', { 'clip-path': 'url(#cpBark)' }, svg);
    const barkCols = ['#24180f', '#2e2018', '#4a3627', '#5c4434', '#1d130c', '#6a5040'];
    for (let i = 0; i < 900; i++) {
      const t = R() * Math.PI * 2, r0 = inner(t) - 4 + R() * (edge(t) - inner(t) + 6), len = 5 + R() * 14;
      const tt = t + (R() - .5) * .01;
      el('line', {
        x1: f1(C + r0 * Math.cos(t)), y1: f1(C + r0 * Math.sin(t) * .975),
        x2: f1(C + (r0 + len) * Math.cos(tt)), y2: f1(C + (r0 + len) * Math.sin(tt) * .975),
        stroke: barkCols[(R() * barkCols.length) | 0], 'stroke-width': f1(1 + R() * 3.2), 'stroke-linecap': 'round', opacity: f1(.5 + R() * .5)
      }, bark);
    }
    // wood
    el('path', { d: woodD, fill: 'url(#woodG)' }, svg);
    const wood = el('g', { 'clip-path': 'url(#cpWood)' }, svg);
    el('rect', { width: 1000, height: 1000, filter: 'url(#fibre)', opacity: '.55' }, wood);
    // rings around an off-centre pith
    const px = -22, py = 16, rings = 34;
    for (let i = 1; i <= rings; i++) {
      const f = Math.pow(i / rings, .92), ph = R() * 6.283, amp = 1.2 + R() * 2.4;
      const fn = t => (inner(t) - 6) * f + amp * f * Math.sin(5 * t + ph) + (R() - .5) * .6;
      const dark = i % 4 === 0 || R() < .2;
      el('path', {
        d: pathOf(fn, px * (1 - f), py * (1 - f)), fill: 'none',
        stroke: dark ? '#3b2618' : '#4f3524', 'stroke-width': f1(dark ? 1.6 + R() : .7 + R() * .8),
        opacity: f1(dark ? .55 : .3 + R() * .2)
      }, wood);
    }
    // sapwood band + cambium
    el('path', { d: woodD, fill: 'none', stroke: '#8b6646', 'stroke-width': 34, opacity: '.32' }, wood);
    el('path', { d: woodD, fill: 'none', stroke: '#22160e', 'stroke-width': 3.5, opacity: '.9' }, svg);
    // pith
    el('ellipse', { cx: C + px, cy: C + py, rx: 6, ry: 5, fill: '#3a2617', opacity: '.8' }, wood);
    // drying crack (fente) from the bark toward the heart
    const ta = -2.25, rOut = edge(ta) + 2, rIn = 150;
    let a = '', b = '';
    const steps = 26;
    for (let i = 0; i <= steps; i++) {
      const k = i / steps, r = rOut - (rOut - rIn) * k, w = 15 * Math.pow(1 - k, 1.4) + .4, j = (R() - .5) * 3.2;
      const t = ta + Math.sin(k * 5.2) * .018;
      const cx = C + px * k + r * Math.cos(t), cy = C + py * k + r * Math.sin(t) * .975;
      const nx = -Math.sin(t), ny = Math.cos(t);
      a += (i ? 'L' : 'M') + f1(cx + nx * (w / 2 + j)) + ' ' + f1(cy + ny * (w / 2 + j));
      b = 'L' + f1(cx - nx * (w / 2 - j * .5)) + ' ' + f1(cy - ny * (w / 2 - j * .5)) + b;
    }
    el('path', { d: a + b + 'Z', fill: '#170e08' }, svg);
    el('path', { d: a, fill: 'none', stroke: '#9c7653', 'stroke-width': 1.2, opacity: '.45' }, svg);
    // hairline checks from the pith
    for (let i = 0; i < 7; i++) {
      const t = R() * 6.283, l = 25 + R() * 70;
      el('path', { d: `M${f1(C + px)} ${f1(C + py)} L${f1(C + px + l * Math.cos(t))} ${f1(C + py + l * Math.sin(t))}`, stroke: '#24170e', 'stroke-width': f1(.8 + R()), opacity: '.6' }, wood);
    }
    // saw marks + grain + lamp light
    const saw = el('g', { opacity: '.07', stroke: '#f4d9b8', fill: 'none' }, wood);
    for (let i = 0; i < 16; i++) el('circle', { cx: -900, cy: 1500, r: 1250 + i * 26 + R() * 10, 'stroke-width': f1(2 + R() * 4) }, saw);
    el('rect', { width: 1000, height: 1000, filter: 'url(#grain)', opacity: '.8' }, wood);
    el('path', { d: outerD, fill: 'url(#lampG)' }, svg);
    el('path', { d: outerD, fill: 'none', stroke: '#000', 'stroke-opacity': '.35', 'stroke-width': 2 }, svg);
  }

  /* ---------- white hydrangea branch ---------- */
  function drawHydrangea(svg) {
    const R = rng(23);
    const defs = el('defs', {}, svg);
    const sh = el('filter', { id: 'hshadow', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    el('feDropShadow', { dx: 3, dy: 5, stdDeviation: 4, 'flood-color': '#3a2a1c', 'flood-opacity': '.22' }, sh);
    const lg = el('linearGradient', { id: 'leafG', x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': '#7f8c68' }, lg); el('stop', { offset: 1, 'stop-color': '#5d6a4a' }, lg);
    const g = el('g', { filter: 'url(#hshadow)' }, svg);
    // stem & leaves
    el('path', { d: 'M168 150 C 205 205, 250 250, 330 345', stroke: '#6f6a4c', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
    const leaf = (x, y, rot, s) => {
      const lgp = el('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, g);
      let top = 'M0 0', bot = '';
      for (let i = 1; i <= 12; i++) {
        const u = i / 12, w = Math.sin(Math.PI * Math.pow(u, .8)) * 36 * (1 - u * .15), xx = u * 128;
        top += ` L${f1(xx - 3)} ${f1(-w - 1.5)} L${f1(xx)} ${f1(-w)}`;
        bot = ` L${f1(xx)} ${f1(w)} L${f1(xx - 3)} ${f1(w + 1.5)}` + bot;
      }
      el('path', { d: top + ' L132 0 Z', fill: '#7b8862' }, lgp);
      el('path', { d: 'M0 0 L132 0' + bot.replace(/^ L/, ' L') + ' Z', fill: '#5f6c4a' }, lgp);
      el('path', { d: 'M2 0 L130 0', stroke: '#b3bb98', 'stroke-width': 1.3, fill: 'none', opacity: '.75' }, lgp);
      for (let i = 1; i < 7; i++) {
        el('path', { d: `M${i * 17} 0 q8 -6 16 -${16 + i}`, stroke: '#a3ad8a', 'stroke-width': .8, opacity: '.5', fill: 'none' }, lgp);
        el('path', { d: `M${i * 17} 0 q8 6 16 ${16 + i}`, stroke: '#8c9775', 'stroke-width': .8, opacity: '.45', fill: 'none' }, lgp);
      }
    };
    leaf(238, 238, 18, 1); leaf(212, 210, 128, .85);
    // florets
    const florets = [];
    for (let i = 0; i < 64; i++) {
      const a = R() * 6.283, d = Math.sqrt(R());
      florets.push([150 + Math.cos(a) * d * 100, 128 + Math.sin(a) * d * 86, R()]);
    }
    florets.sort((p, q) => p[1] - q[1]);
    const floret = (x, y, s, rot, tint, parent) => {
      const fg = el('g', { transform: `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 100) / 100})` }, parent);
      for (let k = 0; k < 4; k++) {
        const pg = el('g', { transform: `rotate(${k * 90})` }, fg);
        el('path', { d: 'M0 0 C -8 -4, -10 -14, 0 -19 C 10 -14, 8 -4, 0 0 Z', fill: tint, stroke: '#d9d2c6', 'stroke-width': .7 }, pg);
        el('path', { d: 'M0 -3 L0 -14', stroke: '#e6dfd3', 'stroke-width': .6 }, pg);
      }
      el('circle', { r: 2, fill: '#c9bf9c' }, fg);
    };
    const tints = ['#fffdf8', '#fbf8f1', '#f6f2e9', '#fffefb', '#f3eee4'];
    florets.forEach(([x, y, r]) => floret(x, y, .85 + r * .35, r * 90, r > .93 ? '#f3dcd8' : tints[(r * 5) | 0], g));
    // loose florets & petals on the stone
    [[318, 70, .8, 20, '#fbf8f1'], [372, 150, .6, 50, '#f1d6d2'], [40, 268, .7, 10, '#fbf8f1'], [300, 205, .55, 70, '#f6f2e9']].forEach(p => floret(p[0], p[1], p[2], p[3], p[4], g));
    [[345, 110, 30], [110, 300, -40], [380, 250, 75]].forEach(([x, y, r]) => {
      el('path', { d: 'M0 0 C -8 -4, -10 -14, 0 -19 C 10 -14, 8 -4, 0 0 Z', fill: x === 380 ? '#E8C9C6' : '#fbf8f1', stroke: '#d9d2c6', 'stroke-width': .7, transform: `translate(${x} ${y}) rotate(${r}) scale(.8)` }, g);
    });
  }

  /* ---------- faint stone veins ---------- */
  function drawVeins(svg) {
    const R = rng(5);
    svg.setAttribute('viewBox', '0 0 1000 1000'); svg.setAttribute('preserveAspectRatio', 'none');
    const vein = (x0, y0, ang, len, w, op, depth = 0) => {
      let x = x0, y = y0, d = `M${f1(x)} ${f1(y)}`, a = ang;
      const n = 14;
      for (let k = 0; k < n; k++) {
        a += (R() - .5) * .35;
        const nx = x + Math.cos(a) * len / n, ny = y + Math.sin(a) * len / n;
        d += ` Q${f1((x + nx) / 2 + (R() - .5) * 14)} ${f1((y + ny) / 2 + (R() - .5) * 14)} ${f1(nx)} ${f1(ny)}`;
        x = nx; y = ny;
        if (depth < 1 && R() < .1) vein(x, y, a + (R() < .5 ? -.6 : .6), len * .25, w * .6, op * .8, depth + 1);
      }
      el('path', { d, fill: 'none', stroke: 'var(--vein)', 'stroke-width': w, opacity: op, 'vector-effect': 'non-scaling-stroke' }, svg);
    };
    vein(-40, 120, .42, 1300, 1.4, 1); vein(180, -40, .78, 1200, 1, .8); vein(520, -60, 1.05, 900, .8, .7); vein(-60, 640, .2, 1200, 1.1, .75);
  }

  /* ---------- cut-out photo ---------- */
  function cut(ph, w = 1000) {
    const s = document.createElement('span');
    s.className = 'cut ' + (ph.sq ? 'cut--sq' : 'cut--circle') + (ph.warm ? ' cut--warm' : '');
    const img = new Image();
    img.src = `https://images.unsplash.com/photo-${ph.id}?w=${w}&q=72&auto=format`;
    img.alt = ''; img.width = 400; img.height = Math.round(400 * ph.ar);
    img.style.cssText = `--fx:${ph.fx};--fy:${ph.fy};--fr:${ph.fr};--ar:${ph.ar}`;
    s.appendChild(img);
    return s;
  }

  /* ---------- state ---------- */
  const order = new Map();
  const total = () => [...order.values()].reduce((a, b) => a + b, 0);

  /* ---------- board ---------- */
  const boardItems = $('#boardItems');
  const boardBtns = {};
  function buildBoard() {
    const strings = $('#strings');
    Object.entries(CAT).filter(([, c]) => c.board).forEach(([id, c]) => {
      const b = c.board;
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'pastry'; btn.dataset.id = id;
      btn.style.cssText = `--x:${b.x};--y:${b.y};--s:${b.s};--r:${b.r}deg`;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', `${c.name}: put it on my plate`);
      const shadow = document.createElement('span'); shadow.className = 'pastry__body';
      shadow.appendChild(cut(c.ph, c.board.s > 24 ? 1100 : 800));
      btn.appendChild(shadow);
      boardItems.appendChild(btn);
      const tag = document.createElement('span');
      tag.className = 'btag'; tag.dataset.for = id; tag.setAttribute('aria-hidden', 'true');
      tag.style.cssText = `--tx:${b.tx};--ty:${b.ty};--tr:${b.tr}deg`;
      tag.innerHTML = `<span>${short(id)}</span>`;
      boardItems.appendChild(tag);
      // string from the tag to the pastry rim
      const dx = b.x - b.tx, dy = b.y - b.ty, dist = Math.hypot(dx, dy), rr = b.s / 2 * .92;
      const ex = b.tx + dx * (1 - rr / dist), ey = b.ty + dy * (1 - rr / dist);
      const mx = (b.tx + ex) / 2, my = (b.ty + ey) / 2 + 2.2;
      el('path', { d: `M${f1(b.tx)} ${f1(b.ty)} Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}`, class: 'string', 'data-for': id, 'vector-effect': 'non-scaling-stroke' }, strings);
      btn.addEventListener('click', () => (order.has(id) ? removeItem(id, btn) : addItem(id, btn)));
      tag.addEventListener('click', () => btn.click());
      boardBtns[id] = btn;
    });
  }
  function syncBoard() {
    for (const id in boardBtns) {
      const on = order.has(id);
      boardBtns[id].classList.toggle('is-taken', on);
      boardBtns[id].setAttribute('aria-pressed', String(on));
      boardBtns[id].setAttribute('aria-label', on ? `${CAT[id].name}: on your plate. Tap to put it back on the board` : `${CAT[id].name}: put it on my plate`);
      $(`.btag[data-for="${id}"]`).classList.toggle('is-taken', on);
      $(`.string[data-for="${id}"]`).classList.toggle('is-taken', on);
    }
  }

  /* ---------- plate ---------- */
  const plate = document.createElement('div');
  plate.className = 'plate';
  plate.innerHTML = `
    <svg class="plate__china" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id="chinaG" cx="45%" cy="42%" r="60%"><stop offset="0" stop-color="#fffefb"/><stop offset=".7" stop-color="#faf8f3"/><stop offset="1" stop-color="#ece7de"/></radialGradient>
        <radialGradient id="wellG" cx="46%" cy="44%" r="55%"><stop offset="0" stop-color="#fffefc"/><stop offset=".85" stop-color="#f7f4ee"/><stop offset="1" stop-color="#e9e3d9"/></radialGradient>
      </defs>
      <circle cx="200" cy="200" r="196" fill="url(#chinaG)"/>
      <circle cx="200" cy="200" r="181" fill="none" stroke="#B48A4C" stroke-width="1.6"/>
      <circle cx="200" cy="200" r="177" fill="none" stroke="#B48A4C" stroke-width=".6" opacity=".7"/>
      <circle cx="200" cy="200" r="138" fill="url(#wellG)"/>
      <circle cx="200" cy="200" r="138" fill="none" stroke="#e2dccf" stroke-width="1.2"/>
    </svg>
    <p class="plate__hint" aria-hidden="true">My plate<span>tap a pastry on the board</span></p>
    <div class="plate__items" role="list" aria-label="My plate"></div>
    <div class="plate__tags" aria-hidden="true"></div>`;
  const plateItems = $('.plate__items', plate);
  const plateTags = $('.plate__tags', plate);
  const LAYOUT = {
    1: [[50, 47]], 2: [[33, 46], [67, 46]], 3: [[32, 35], [68, 35], [50, 64]], 4: [[33, 32], [67, 32], [33, 63], [67, 63]],
  };
  function slots(n) {
    if (LAYOUT[n]) return LAYOUT[n];
    const ring = n - 1, out = [[50, 50]];
    for (let i = 0; i < ring; i++) { const a = -Math.PI / 2 + i / ring * Math.PI * 2; out.push([50 + Math.cos(a) * 30, 50 + Math.sin(a) * 30]); }
    return out;
  }
  function renderPlate(hideId) {
    const ids = [...order.keys()].slice(0, 9);
    const pos = slots(ids.length);
    const size = ids.length <= 1 ? 44 : ids.length === 2 ? 33 : ids.length <= 4 ? 27 : 21;
    plateItems.innerHTML = ''; plateTags.innerHTML = '';
    plate.classList.toggle('is-empty', !ids.length);
    ids.forEach((id, i) => {
      const c = CAT[id];
      const it = document.createElement('button');
      it.type = 'button'; it.className = 'pitem' + (c.ph ? '' : ' pitem--tag'); it.dataset.id = id;
      it.setAttribute('role', 'listitem');
      it.setAttribute('aria-label', `${order.get(id)} × ${c.name}. Tap to put it back`);
      it.style.cssText = `--px:${pos[i][0]};--py:${pos[i][1]};--ps:${size}`;
      if (c.ph) { const body = document.createElement('span'); body.className = 'pastry__body'; body.appendChild(cut(c.ph, 700)); it.appendChild(body); }
      const t = document.createElement('span'); t.className = 'ptag' + (c.ph ? '' : ' ptag--solo');
      const q = order.get(id);
      t.textContent = short(id) + (q > 1 ? ` ×${q}` : '');
      const sq = c.ph && c.ph.sq ? .8 : 1;
      if (c.ph) it.style.setProperty('--ps', size * sq);
      t.style.cssText = `--px:${pos[i][0]};--py:${c.ph ? pos[i][1] + size * sq / 2 + 1 : pos[i][1]};--tr:${(i % 2 ? 3 : -3)}deg`;
      t.addEventListener('click', () => removeItem(id, it));
      plateTags.appendChild(t);
      if (id === hideId) { it.style.visibility = 'hidden'; t.style.visibility = 'hidden'; t.dataset.wait = id; }
      it.addEventListener('click', () => removeItem(id, it));
      plateItems.appendChild(it);
    });
  }

  /* ---------- flying from board to plate and back ---------- */
  const inView = r => r.bottom > 40 && r.top < innerHeight - 40 && r.width > 0;
  function fly(src, toRect, fade) {
    if (REDUCED || !src || !toRect) return Promise.resolve();
    const r = src.getBoundingClientRect();
    if (!r.width) return Promise.resolve();
    const c = src.cloneNode(true);
    c.classList.add('flyer'); c.removeAttribute('style');
    c.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:80;pointer-events:none;transform-origin:50% 50%`;
    document.body.appendChild(c);
    const dx = toRect.left + toRect.width / 2 - (r.left + r.width / 2);
    const dy = toRect.top + toRect.height / 2 - (r.top + r.height / 2);
    const s = Math.max(.12, toRect.width / r.width);
    const lift = Math.min(60, Math.abs(dx) * .12 + 20);
    const an = c.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .5}px,${dy * .5 - lift}px) scale(${(1 + s) / 2 * 1.06})`, opacity: 1, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: fade ? 0 : 1 }
    ], { duration: 720, easing: 'cubic-bezier(.45,0,.2,1)' });
    return an.finished.then(() => c.remove(), () => c.remove());
  }
  function counterTarget() {
    const mb = $('.mbar__plate');
    if (mb && getComputedStyle($('.mbar')).display !== 'none') return mb.getBoundingClientRect();
    return $('#myPlateTop').getBoundingClientRect();
  }
  function bump() {
    $$('[data-count]').forEach(n => { n.textContent = `(${total()})`; });
    $$('.myplate, .mbar__plate').forEach(n => { n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); });
  }

  function addItem(id, srcEl) {
    const fresh = !order.has(id);
    order.set(id, (order.get(id) || 0) + 1);
    renderPlate(fresh && srcEl ? id : null);
    syncBoard(); renderLines(); bump();
    const target = $(`.pitem[data-id="${id}"]`, plate);
    const pr = plate.getBoundingClientRect();
    let src = srcEl && (srcEl.querySelector('.pastry__body') || srcEl);
    if (srcEl && !srcEl.classList.contains('pastry')) src = srcEl; // menu buttons
    const toPlate = target && inView(pr);
    const flying = srcEl && srcEl.classList.contains('pastry')
      ? fly(src, toPlate ? $('.pastry__body', target).getBoundingClientRect() : counterTarget(), !toPlate)
      : Promise.resolve();
    flying.then(() => {
      if (target) { target.style.visibility = ''; target.classList.add('land'); }
      $$('.ptag[data-wait]', plate).forEach(t => { t.style.visibility = ''; t.removeAttribute('data-wait'); });
    });
  }
  function removeItem(id, srcEl) {
    if (!order.has(id)) return;
    const inPlate = $(`.pitem[data-id="${id}"] .pastry__body`, plate);
    const back = boardBtns[id];
    order.delete(id);
    let p = Promise.resolve();
    if (inPlate && back && inView(back.getBoundingClientRect()) && inView(inPlate.getBoundingClientRect())) {
      back.classList.add('is-returning');
      p = fly(inPlate, $('.pastry__body', back).getBoundingClientRect(), false);
    }
    renderPlate(); renderLines(); bump();
    p.then(() => { syncBoard(); if (back) back.classList.remove('is-returning'); });
  }
  function setQty(id, q) {
    if (q <= 0) return removeItem(id);
    order.set(id, Math.min(20, q));
    renderPlate(); renderLines(); bump();
  }

  /* ---------- order lines, time, message ---------- */
  const lines = $('#lines');
  function renderLines() {
    lines.innerHTML = '';
    $('#linesEmpty').hidden = order.size > 0;
    order.forEach((q, id) => {
      const li = document.createElement('li');
      li.className = 'line';
      li.innerHTML = `<span class="line__name">${CAT[id].name}</span>
        <span class="qty" role="group" aria-label="Quantity of ${CAT[id].name}">
          <button type="button" data-d="-1" aria-label="One less ${CAT[id].name}">−</button>
          <output aria-live="polite">${q}</output>
          <button type="button" data-d="1" aria-label="One more ${CAT[id].name}">+</button>
        </span>`;
      $$('button', li).forEach(b => b.addEventListener('click', () => setQty(id, q + +b.dataset.d)));
      lines.appendChild(li);
    });
    updatePreview();
  }
  const fTime = $('#fTime');
  function buildTimes() {
    const day = $('input[name="day"]:checked').value;
    const { h, m } = manila();
    const prev = fTime.value;
    let start = 0;
    if (day === 'today') start = Math.ceil((h * 60 + m + 20) / 30) * 30;
    fTime.innerHTML = '';
    if (day === 'today' && start >= 24 * 60) {
      $('input[name="day"][value="tomorrow"]').checked = true; return buildTimes();
    }
    for (let t = start; t < 24 * 60; t += 30) {
      const o = document.createElement('option');
      const hh = Math.floor(t / 60), mm = t % 60;
      o.value = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
      o.textContent = fmt12(hh, mm) + (hh >= 22 || hh < 6 ? '  · night' : '');
      fTime.appendChild(o);
    }
    if ([...fTime.options].some(o => o.value === prev)) fTime.value = prev;
  }
  function message() {
    const name = $('#fName').value.trim(), note = $('#fNote').value.trim();
    const day = $('input[name="day"]:checked').value;
    const opt = fTime.selectedOptions[0];
    const when = opt ? opt.textContent.replace('  · night', '') : '';
    const rows = [...order].map(([id, q]) => `- ${q} × ${CAT[id].name}`);
    return [
      'Hi La Crème! An order for pickup at Holiday Inn Cebu Business Park:',
      ...(rows.length ? rows : ['- (my plate is empty for now)']),
      `Pickup: ${day}, ${when} (Cebu time)`,
      name ? `Name: ${name}` : 'Name: ',
      ...(note ? [`Note: ${note}`] : []),
      'Could you confirm the total? Thank you!'
    ].join('\n');
  }
  function updatePreview() {
    const txt = message();
    $('#preview').textContent = txt;
    $('#sendSms').href = `sms:${PHONE}?body=${encodeURIComponent(txt)}`;
    $('#sendViber').setAttribute('aria-disabled', String(!order.size));
  }
  async function copy(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove(); return ok;
    }
  }
  function wireSend() {
    const status = $('#copyStatus');
    const say = t => { status.textContent = t; status.classList.remove('flash'); void status.offsetWidth; status.classList.add('flash'); };
    $('#sendViber').addEventListener('click', e => {
      if (!order.size) { e.preventDefault(); say('Your plate is empty — tap a pastry on the board first.'); return; }
      copy(message()).then(ok => say(ok ? 'Copied — paste it in Viber.' : 'Opening Viber — the message is shown above to copy.'));
    });
    $('#sendMessenger').addEventListener('click', () => { if (order.size) copy(message()).then(ok => ok && say('Copied — paste it in Messenger.')); });
    ['#fName', '#fNote'].forEach(s => $(s).addEventListener('input', updatePreview));
    fTime.addEventListener('change', updatePreview);
    $$('input[name="day"]').forEach(r => r.addEventListener('change', () => { buildTimes(); updatePreview(); }));
  }

  /* ---------- menu & moments ---------- */
  function wireMenu() {
    $$('[data-add]').forEach(b => b.addEventListener('click', () => {
      addItem(b.dataset.add, null);
      b.classList.add('done');
      const label = b.textContent;
      if (b.classList.contains('ktag__add')) { b.textContent = `On your plate (${order.get(b.dataset.add)})`; setTimeout(() => { b.textContent = label; b.classList.remove('done'); }, 1600); }
      else setTimeout(() => b.classList.remove('done'), 900);
    }));
    $$('[data-add-set]').forEach(b => b.addEventListener('click', () => {
      b.dataset.addSet.split(',').forEach(id => addItem(id, null));
      const label = b.textContent; b.textContent = 'Added — see My plate'; setTimeout(() => { b.textContent = label; }, 1800);
    }));
  }
  function buildRuler() {
    const ticks = $('#rulerTicks');
    for (let hr = 0; hr <= 24; hr++) {
      const t = document.createElement('span');
      t.className = 'tick' + (hr % 6 === 0 ? ' tick--major' : hr % 3 === 0 ? ' tick--mid' : '');
      t.style.left = (hr / 24 * 100) + '%';
      if (hr === 0) t.classList.add('tick--first');
      if (hr === 24) t.classList.add('tick--last');
      if (hr % 3 === 0) t.dataset.lbl = hr === 0 || hr === 24 ? '12 am' : hr === 12 ? '12 pm' : hr < 12 ? `${hr} am` : `${hr - 12} pm`;
      ticks.appendChild(t);
    }
    $$('.moment').forEach((m, i) => {
      const at = parseFloat(m.style.getPropertyValue('--at'));
      const d = document.createElement('span'); d.className = 'mark'; d.style.left = (at / 24 * 100) + '%'; d.textContent = String(i + 1);
      ticks.appendChild(d);
      const n = document.createElement('span'); n.className = 'moment__n'; n.textContent = String(i + 1); m.prepend(n);
    });
  }

  /* ---------- plate placement (hero on desktop, order section on phones) ---------- */
  const wide = matchMedia('(min-width: 1024px)');
  function placePlate() { (wide.matches ? $('#plateSlotHero') : $('#plateSlotOrder')).appendChild(plate); }

  /* ---------- reveal ---------- */
  function reveal() {
    const els = $$('.sec-head, .group, .drinks, .moment, .note, .family__photo, .family__text, .find__map, .find__text');
    if (REDUCED || !('IntersectionObserver' in window)) return;
    els.forEach(e => e.classList.add('rv'));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  /* ---------- top "My plate" follows once the demo banner scrolls away ---------- */
  const onScroll = () => document.documentElement.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- init ---------- */
  $('#demoClose').addEventListener('click', () => { $('#demo').remove(); document.documentElement.classList.add('no-demo'); });
  drawSlice($('#slice'));
  drawHydrangea($('#hydrangea'));
  drawVeins($('#veins'));
  buildBoard();
  placePlate(); wide.addEventListener('change', placePlate);
  renderPlate();
  buildRuler();
  tick(); setInterval(() => { tick(); }, 30000); addEventListener('resize', tick);
  buildTimes();
  renderLines();
  wireSend(); wireMenu(); reveal();
  window.__laCreme = { order, addItem, removeItem, message };
})();
