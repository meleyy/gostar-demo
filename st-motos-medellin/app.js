/* S&T Motos — el tablero de herramientas. Vanilla, sin dependencias. */
(() => {
  'use strict';

  const PHONE = '573192344948';
  const TZ = 'America/Bogota';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Paleta de dibujo ---------- */
  const K = '#141416', K2 = '#25252A', K3 = '#3D3D43', K4 = '#5B5C62';
  const ST = '#9A9DA2', ST2 = '#6E7176';
  const G = '#35B558', G2 = '#23893F', G3 = '#7FDB9A';
  const RED = '#E53431';

  /* ---------- Herramientas (SVG dibujado a mano) ----------
     Cada art(p) devuelve el dibujo ; p = prefijo de ids (máscaras).
     hooks : ganchos del panel en coordenadas del viewBox. */

  function star(cx, cy, r1, r2, n, rot = 0) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? r2 : r1;
      const a = rot + (Math.PI * i) / n;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2);
    }
    return d + 'Z';
  }

  const wrench = (p) => `
    <defs><mask id="${p}m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="340">
      <rect width="64" height="340" fill="#fff"/>
      <path d="${star(32, 34, 12.6, 10.6, 12)}" fill="#000"/>
      <g transform="rotate(15 32 300)"><rect x="23.2" y="300" width="17.6" height="60" fill="#000"/><circle cx="32" cy="300" r="8.8" fill="#000"/></g>
    </mask></defs>
    <g mask="url(#${p}m)">
      <circle cx="32" cy="34" r="26" fill="${K}"/>
      <path d="M18.5 52 C22 66 24.5 80 24.5 100 L24.5 250 C24.5 262 22.5 272 19 282 L45 282 C41.5 272 39.5 262 39.5 250 L39.5 100 C39.5 80 42 66 45.5 52 Z" fill="${K}"/>
      <circle cx="32" cy="300" r="25.5" fill="${K}"/>
    </g>
    <circle cx="32" cy="34" r="19" fill="none" stroke="${K3}" stroke-width="1.2"/>
    <path d="M10 26 A23 23 0 0 1 26 11" fill="none" stroke="${K4}" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="28" y="92" width="8" height="150" rx="4" fill="${K2}" stroke="${K3}" stroke-width=".9"/>
    <path d="M23 104 L23 246" stroke="${K4}" stroke-width="1" opacity=".7"/>
    <text x="32" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" fill="${K4}">14</text>
    <path d="M12 290 A22 22 0 0 1 20 280" fill="none" stroke="${K4}" stroke-width="1.6" stroke-linecap="round"/>`;

  const scanner = (p) => `
    <path d="M60 46 C58 22 66 6 76 6 C88 6 94 16 98 30 C104 54 136 58 135 104 C134.5 122 132 134 131 148" fill="none" stroke="${K}" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M60 46 C58 22 66 6 76 6" fill="none" stroke="${K4}" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
    <path d="M121 148 H141 L138.5 176 H123.5 Z" fill="${K}"/>
    <g stroke="${K4}" stroke-width="1.4"><path d="M127 168 v5"/><path d="M131 168 v5"/><path d="M135 168 v5"/></g>
    <rect x="52" y="38" width="16" height="12" rx="3" fill="${K}"/>
    <rect x="8" y="44" width="106" height="200" rx="19" fill="${K}"/>
    <rect x="14" y="50" width="94" height="188" rx="13" fill="${G}"/>
    <path d="M27 50 H95 A13 13 0 0 1 108 63" fill="none" stroke="${G3}" stroke-width="1.4" opacity=".55"/>
    <path d="M108 200 V225 A13 13 0 0 1 95 238 H27" fill="none" stroke="${G2}" stroke-width="3"/>
    <rect x="23" y="62" width="76" height="64" rx="5" fill="${K}"/>
    <rect x="28" y="67" width="66" height="50" rx="2" fill="#132017"/>
    <text x="32" y="77" font-family="IBM Plex Mono, monospace" font-size="6.6" fill="${G3}" letter-spacing=".5">SCAN · ECU</text>
    <polyline points="32,104 40,98 46,101 53,88 60,95 67,84 74,92 81,86 89,90" fill="none" stroke="${G3}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M32 109 H89" stroke="${G2}" stroke-width=".8"/>
    <rect x="30" y="132" width="62" height="3" rx="1.5" fill="${G2}"/>
    <circle cx="61" cy="168" r="18" fill="${K}"/>
    <path d="M56 155 h10 v8 h8 v10 h-8 v8 h-10 v-8 h-8 v-10 h8 Z" fill="${K2}" stroke="${K3}" stroke-width=".8"/>
    <circle cx="61" cy="168" r="4.2" fill="${K4}"/>
    <rect x="22" y="160" width="15" height="9" rx="2" fill="${K}"/>
    <rect x="85" y="160" width="15" height="9" rx="2" fill="${K}"/>
    <rect x="30" y="198" width="15" height="7" rx="2" fill="${K}"/>
    <rect x="54" y="198" width="15" height="7" rx="2" fill="${K}"/>
    <rect x="78" y="198" width="15" height="7" rx="2" fill="${K}"/>
    <g stroke="${G2}" stroke-width="2" stroke-linecap="round"><path d="M34 218 H88"/><path d="M34 225 H88"/></g>`;

  const extractor = (p) => {
    let threads = '';
    for (let y = 74; y < 212; y += 7) threads += `<path d="M88.5 ${y} L101.5 ${y + 4}"/>`;
    return `
    <path d="M82 66 L108 66 L106 206 C106 212 100 214 95 214 C90 214 84 212 84 206 Z" fill="${K2}"/>
    <path d="M14 60 L31 60 L35 188 C35.5 199 41 205 53 207 L56 207 L56 219 L50 219 C32 219 20 209 19 192 Z" fill="${K}"/>
    <path d="M176 60 L159 60 L155 188 C154.5 199 149 205 137 207 L134 207 L134 219 L140 219 C158 219 170 209 171 192 Z" fill="${K}"/>
    <path d="M28.5 72 L32 186" stroke="${K4}" stroke-width="1.1"/>
    <path d="M161.5 72 L158 186" stroke="${K4}" stroke-width="1.1"/>
    <rect x="88" y="22" width="14" height="196" fill="${K}"/>
    <g stroke="${K4}" stroke-width="1.1">${threads}</g>
    <path d="M88 218 L95 234 L102 218 Z" fill="${K}"/>
    <path d="M10 44 H180 A12 12 0 0 1 180 68 H10 A12 12 0 0 1 10 44 Z" fill="${K}"/>
    <path d="M10 47 H180" stroke="${K4}" stroke-width="1.2" opacity=".8"/>
    <circle cx="95" cy="56" r="19" fill="${K}"/>
    <circle cx="95" cy="56" r="13" fill="none" stroke="${K3}" stroke-width="1.4"/>
    <circle cx="21" cy="56" r="4.6" fill="${K4}"/><circle cx="21" cy="56" r="1.6" fill="${K}"/>
    <circle cx="169" cy="56" r="4.6" fill="${K4}"/><circle cx="169" cy="56" r="1.6" fill="${K}"/>
    <rect x="79" y="4" width="32" height="24" rx="2.5" fill="${K}"/>
    <path d="M88.5 5 V27 M101.5 5 V27" stroke="${K3}" stroke-width="1.3"/>
    <path d="M80 8 H110" stroke="${K4}" stroke-width="1" opacity=".7"/>`;
  };

  const pliers = (p) => {
    // pince universelle, mâchoires en haut, légèrement ouverte ; crochet dans le trou de serrage
    const jawL = 'M36 124 C29 100 26 64 31 26 C32 17 36 11 43 11 L47.5 11 L47.5 50 C30.2 50 30.2 76 47.5 76 L49 98 L49 124 Z';
    const handleL = 'M38 120 C35 152 26 204 16 262 C15 271 23 275 28 270 C35 222 44 172 51 126 Z';
    const gripL = 'M33 158 C29 190 22 232 15.5 263 C15 271 23 275 28 270 C34 234 40 196 45 160 Z';
    const mir = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(100 - x).toFixed(1).replace('.0', '')} ${y}`);
    let ridges = '';
    for (let y = 172; y <= 258; y += 8) {
      const t = (y - 160) / 110, xl = 39 - t * 20;
      ridges += `<path d="M${(xl - 5.5).toFixed(1)} ${y + 1} L${(xl + 5.5).toFixed(1)} ${y - 1}"/><path d="M${(100 - xl - 5.5).toFixed(1)} ${y - 1} L${(100 - xl + 5.5).toFixed(1)} ${y + 1}"/>`;
    }
    let serr = '';
    for (let y = 16; y <= 46; y += 5) serr += `<path d="M44 ${y} h3.5"/><path d="M52.5 ${y} h3.5"/>`;
    return `
    <path d="${handleL}" fill="${K}"/><path d="${mir(handleL)}" fill="${K}"/>
    <path d="${gripL}" fill="${K2}" stroke="${K3}" stroke-width="1"/><path d="${mir(gripL)}" fill="${K2}" stroke="${K3}" stroke-width="1"/>
    <g stroke="${K3}" stroke-width="1.6" stroke-linecap="round">${ridges}</g>
    <path d="${jawL}" fill="${K}"/><path d="${mir(jawL)}" fill="${K}"/>
    <path d="M33 30 C31 60 32 92 37 116" fill="none" stroke="${K4}" stroke-width="1.4" stroke-linecap="round"/>
    <g stroke="${K4}" stroke-width="1.1">${serr}</g>
    <path d="M47.5 82 L46 96 M52.5 82 L54 96" stroke="${K4}" stroke-width="1"/>
    <circle cx="50" cy="114" r="14.5" fill="${K}"/>
    <circle cx="50" cy="114" r="10.5" fill="none" stroke="${K3}" stroke-width="1.4"/>
    <circle cx="50" cy="114" r="5.5" fill="${K4}"/><circle cx="50" cy="114" r="1.8" fill="${K2}"/>`;
  };

  const multimeter = (p) => {
    const ticks = [];
    const labels = [['OFF', -150], ['V', -90], ['V~', -40], ['Ω', 10], ['A', 60], ['mA', 110]];
    for (let a = -150; a <= 110; a += 26) {
      const r = (a * Math.PI) / 180;
      ticks.push(`<path d="M${(70 + 33 * Math.cos(r)).toFixed(1)} ${(146 + 33 * Math.sin(r)).toFixed(1)} L${(70 + 37 * Math.cos(r)).toFixed(1)} ${(146 + 37 * Math.sin(r)).toFixed(1)}"/>`);
    }
    const lab = labels.map(([t, a]) => {
      const r = (a * Math.PI) / 180;
      return `<text x="${(70 + 45 * Math.cos(r)).toFixed(1)}" y="${(148.5 + 45 * Math.sin(r)).toFixed(1)}" text-anchor="middle">${t}</text>`;
    }).join('');
    return `
    <path d="M100 210 C99 244 128 250 133 228 L136 200" fill="none" stroke="${RED}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M40 210 C41 244 12 250 7 228 L4 200" fill="none" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="131" y="172" width="10" height="32" rx="3.5" fill="${RED}"/><path d="M136 172 V154" stroke="${ST}" stroke-width="2" stroke-linecap="round"/>
    <rect x="-1" y="172" width="10" height="32" rx="3.5" fill="${K}"/><path d="M4 172 V154" stroke="${ST}" stroke-width="2" stroke-linecap="round"/>
    <path d="M54 26 V12 A8 8 0 0 1 62 4 H78 A8 8 0 0 1 86 12 V26 Z" fill="${K}"/>
    <circle cx="70" cy="13" r="4.4" fill="#D9D9D4"/>
    <rect x="12" y="22" width="116" height="206" rx="18" fill="${K}"/>
    <rect x="21" y="31" width="98" height="188" rx="10" fill="#2A2A2F"/>
    <path d="M31 31 H109" stroke="#3B3B41" stroke-width="1.2"/>
    <rect x="30" y="42" width="80" height="42" rx="3" fill="#C5CCBF"/>
    <rect x="30" y="42" width="80" height="42" rx="3" fill="none" stroke="${K}" stroke-width="2"/>
    <text x="34.5" y="51" font-family="IBM Plex Mono, monospace" font-size="6" fill="#4A5046">DC</text>
    <text x="66" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="23" font-weight="600" fill="#1B1E19" letter-spacing="-.5">12.6</text>
    <text x="102" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600" fill="#1B1E19">V</text>
    <rect x="34" y="94" width="20" height="8" rx="2" fill="${K}"/><rect x="60" y="94" width="20" height="8" rx="2" fill="${K}"/><rect x="86" y="94" width="20" height="8" rx="2" fill="${K}"/>
    <g stroke="#8B8D92" stroke-width="1.4">${ticks.join('')}</g>
    <g font-family="IBM Plex Mono, monospace" font-size="6.4" fill="#A9ABB0">${lab}</g>
    <circle cx="70" cy="146" r="27" fill="${K}"/>
    <circle cx="70" cy="146" r="20" fill="#202024" stroke="${K3}" stroke-width="1.2"/>
    <rect x="66" y="122" width="8" height="48" rx="4" fill="${K3}" transform="rotate(-90 70 146)"/>
    <path d="M70 146 L52 146" stroke="#E9E9E5" stroke-width="2.4" stroke-linecap="round" transform="rotate(0 70 146)"/>
    <circle cx="40" cy="203" r="7.5" fill="${K}"/><circle cx="40" cy="203" r="3.2" fill="${K4}"/>
    <circle cx="70" cy="203" r="7.5" fill="${K}"/><circle cx="70" cy="203" r="3.2" fill="${K4}"/>
    <circle cx="100" cy="203" r="7.5" fill="${K}" stroke="${RED}" stroke-width="1.8"/><circle cx="100" cy="203" r="3.2" fill="${K4}"/>`;
  };

  const chain = (p) => {
    const pitch = 25, y0 = 12, n = 11;
    const plate = (ya, yb, r, waist, fill) =>
      `<g fill="${fill}"><circle cx="22" cy="${ya}" r="${r}"/><circle cx="22" cy="${yb}" r="${r}"/><path d="M${22 - waist / 2} ${ya} C${22 - waist / 2 + 2} ${(ya + yb) / 2} ${22 - waist / 2 + 2} ${(ya + yb) / 2} ${22 - waist / 2} ${yb} L${22 + waist / 2} ${yb} C${22 + waist / 2 - 2} ${(ya + yb) / 2} ${22 + waist / 2 - 2} ${(ya + yb) / 2} ${22 + waist / 2} ${ya} Z"/></g>`;
    let inner = '', outer = '', pins = '', hi = '';
    for (let i = 0; i < n - 1; i++) {
      const ya = y0 + i * pitch, yb = ya + pitch;
      if (i % 2) inner += plate(ya, yb, 9.6, 14, K2);
      else {
        outer += plate(ya, yb, 11.2, 16, K);
        hi += `<path d="M14.5 ${ya + 4} C15.5 ${(ya + yb) / 2} 15.5 ${(ya + yb) / 2} 14.5 ${yb - 4}" fill="none" stroke="${K4}" stroke-width="1" stroke-linecap="round"/>`;
      }
    }
    for (let i = 0; i < n; i++) {
      const y = y0 + i * pitch;
      pins += `<circle cx="22" cy="${y}" r="4.6" fill="${K4}"/><circle cx="22" cy="${y}" r="1.7" fill="${K2}"/>`;
    }
    const last = y0 + (n - 1) * pitch;
    return `${inner}${outer}${hi}${pins}
      <path d="M15 ${last - 26} C10 ${last - 14} 34 ${last - 14} 29 ${last - 26}" fill="none" stroke="${ST}" stroke-width="2"/>`;
  };

  const plug = (p) => {
    // aisladora cerámica con 5 nervaduras
    let d = 'M23 30';
    for (let i = 0; i < 5; i++) {
      const y = 30 + i * 13;
      d += ` C19 ${y + 3} 19 ${y + 10} 23 ${y + 13}`;
    }
    d += ' C21 98 18 104 17 114 L47 114 C46 104 43 98 41 95';
    for (let i = 4; i >= 0; i--) {
      const y = 30 + i * 13;
      d += ` C45 ${y + 10} 45 ${y + 3} 41 ${y}`;
    }
    d += ' Z';
    let th = '';
    for (let y = 154; y < 206; y += 5) th += `<path d="M20 ${y} L44 ${y + 3}"/>`;
    return `
    <rect x="26.5" y="6" width="11" height="12" rx="2" fill="${K}"/>
    <rect x="29" y="17" width="6" height="14" fill="${K2}"/>
    <path d="${d}" fill="#FBFBF8" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M27 36 V92" stroke="#D9D9D3" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M12 116 H52 V146 H12 Z" fill="${K}"/>
    <path d="M12 118 Q32 110 52 118" fill="none" stroke="${K3}" stroke-width="1.3"/>
    <path d="M24 117 V146 M40 117 V146" stroke="${K3}" stroke-width="1.3"/>
    <rect x="15" y="146" width="34" height="6" rx="1" fill="${K4}"/>
    <rect x="20" y="152" width="24" height="56" fill="${K}"/>
    <g stroke="${K3}" stroke-width="1.2">${th}</g>
    <rect x="29" y="208" width="6" height="9" fill="${ST2}"/>
    <path d="M22 207 V224 H35" fill="none" stroke="${ST2}" stroke-width="3.2" stroke-linejoin="round"/>`;
  };

  const saw = (p) => {
    let teeth = 'M100 128';
    for (let x = 100; x < 446; x += 4) teeth += ` L${x + 2} 132 L${x + 4} 128`;
    return `
    <path d="M86 112 V26 H452 V128" fill="none" stroke="${G}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M90 106 V30 H448" fill="none" stroke="${G3}" stroke-width="2.2" stroke-linejoin="round" opacity=".55"/>
    <path d="M94 33 H446 V122" fill="none" stroke="${G2}" stroke-width="2.4" stroke-linejoin="round" opacity=".9"/>
    <rect x="96" y="118" width="360" height="10" fill="#B9BCC0"/>
    <path d="${teeth} Z" fill="#8F9297"/>
    <path d="M96 118 H456" stroke="#E4E5E7" stroke-width="1.2"/>
    <text x="250" y="126" font-family="IBM Plex Mono, monospace" font-size="7" fill="#5E6166" letter-spacing="1">BIMETAL · 24 TPI · 300 mm</text>
    <circle cx="106" cy="123" r="3.2" fill="${K}"/><circle cx="444" cy="123" r="3.2" fill="${K}"/>
    <path d="M446 112 h14 v22 h-14 Z" fill="${K}"/>
    <path d="M460 123 C468 108 478 110 476 118 C474 124 466 123 460 123 C466 123 474 122 476 128 C478 136 468 138 460 123 Z" fill="${K}"/>
    <g transform="translate(90 112) scale(1.32) translate(-90 -112)">
    <path d="M68 110 L104 110 L102 134 C100 150 92 163 80 171 C72 176 60 175 56 167 C53 160 55 152 59 144 C64 134 66 122 68 110 Z" fill="${G}"/>
    <path d="M59 144 C55 152 53 160 56 167" fill="none" stroke="${G3}" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>
    <path d="M102 134 C100 150 92 163 80 171" fill="none" stroke="${G2}" stroke-width="2.4"/>
    <path d="M77 120 L95 120 L93.5 135 C92 147 86 157 79 162 C74 165 69 163 70 157 C72 147 75 135 77 120 Z" fill="${K}"/>
    <g stroke="${K3}" stroke-width="1.2" stroke-linecap="round"><path d="M76 132 h14"/><path d="M75 140 h13"/><path d="M73 148 h12"/></g>
    <rect x="76" y="108" width="30" height="22" rx="3" fill="${K}"/>
    <circle cx="91" cy="119" r="3" fill="${K4}"/></g>`;
  };

  // Ganchos del panel (vista frontal): base + varilla
  const hook = (x, y) => `
    <ellipse cx="${x + 2}" cy="${y + 13}" rx="3.6" ry="6.5" fill="#000" opacity=".12"/>
    <circle cx="${x}" cy="${y - 2}" r="4.4" fill="#BDBDB8"/>
    <path d="M${x} ${y - 2} V${y + 9} Q${x} ${y + 13} ${x + 3} ${y + 12}" fill="none" stroke="#A5A8AD" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M${x - .8} ${y - 1} V${y + 8}" stroke="#E2E3E5" stroke-width="1" stroke-linecap="round"/>`;

  const clip = (x, y) => `
    <rect x="${x - 6}" y="${y - 7}" width="12" height="7" rx="1.5" fill="#A5A8AD"/>
    <path d="M${x - 13} ${y + 14} C${x - 15} ${y + 2} ${x + 15} ${y + 2} ${x + 13} ${y + 14}" fill="none" stroke="#A5A8AD" stroke-width="3" stroke-linecap="round"/>
    <path d="M${x - 11} ${y + 8} C${x - 6} ${y + 3} ${x + 6} ${y + 3} ${x + 11} ${y + 8}" fill="none" stroke="#E2E3E5" stroke-width="1"/>`;

  const TOOLS = [
    { id: 'mant', label: 'Mantenimiento', msg: 'Mantenimiento', vb: [64, 340], art: wrench, hooks: [[32, 30]],
      d: { l: 1240, t: 28, w: 50 }, m: 150, rot: -2 },
    { id: 'diag', label: 'Diagnóstico', msg: 'Diagnóstico', vb: [146, 248], art: scanner, hooks: [[76, 8]],
      d: { l: 712, t: 292, w: 128 }, m: 128, rot: 1.5 },
    { id: 'suena', label: 'Algo suena', msg: 'Algo le suena (motor)', vb: [190, 240], art: extractor, hooks: [[40, 70], [150, 70]],
      d: { l: 884, t: 318, w: 168 }, m: 112, rot: -1 },
    { id: 'frenos', label: 'Los frenos', msg: 'Revisar los frenos', vb: [100, 280], art: pliers, hooks: [[50, 60]],
      d: { l: 60, t: 344, w: 84 }, m: 150, rot: 2 },
    { id: 'prende', label: 'No prende', msg: 'No prende / falla eléctrica', vb: [142, 252], art: multimeter, hooks: [[70, 13]],
      d: { l: 300, t: 362, w: 120 }, m: 132, rot: -1.5 },
    { id: 'rep', label: 'Repuestos originales', msg: 'Repuestos originales', vb: [64, 232], art: plug, hooks: [], clip: [32, 40],
      d: { l: 490, t: 414, w: 50 }, m: 132, rot: 1 },
    { id: 'cadena', label: 'La cadena', msg: 'Revisar la cadena', vb: [44, 276], art: chain, hooks: [[22, 12]],
      d: { l: 200, t: 430, w: 34 }, m: 150, rot: -2.5 },
    { id: 'otra', label: 'Otra cosa', msg: 'Otra cosa (la explico abajo)', vb: [480, 172], art: saw, hooks: [[180, 30], [340, 30]],
      d: { l: 690, t: 42, w: 452 }, m: 0, rot: 1 },
  ];
  const CANVAS = [1360, 690];

  /* ---------- Estado ---------- */
  const taken = new Set();

  /* ---------- Construir el panel ---------- */
  const toolsEl = $('#tools');
  TOOLS.forEach((t, i) => {
    const [w, h] = t.vb;
    const vb = `0 0 ${w} ${h}`;
    const piv = t.hooks.length
      ? [t.hooks.reduce((s, k) => s + k[0], 0) / t.hooks.length, t.hooks[0][1]]
      : t.clip;
    const hooks = t.hooks.map(([x, y]) => hook(x, y)).join('') + (t.clip ? clip(t.clip[0], t.clip[1] - 16) : '');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tool tool--' + t.id;
    b.dataset.id = t.id;
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', `${t.label}: bajar a la orden`);
    b.style.cssText = `--l:${(t.d.l / CANVAS[0]) * 100}%;--t:${(t.d.t / CANVAS[1]) * 100}%;--w:${(t.d.w / CANVAS[0]) * 100}%;--ar:${w}/${h};--mh:${t.m}px;--rot:${t.rot}deg;--ox:${(piv[0] / w) * 100}%;--oy:${(piv[1] / h) * 100}%;--i:${i}`;
    b.innerHTML = `
      <span class="tool__stage">
        <svg class="tool__shadow" viewBox="${vb}" aria-hidden="true"><g filter="url(#paint)">${t.art('s' + t.id)}</g></svg>
        <svg class="tool__art" viewBox="${vb}" aria-hidden="true">${t.art('a' + t.id)}</svg>
        <svg class="tool__hooks" viewBox="${vb}" aria-hidden="true">${hooks}</svg>
      </span>
      <span class="dymo">${t.label}</span>`;
    b.addEventListener('click', () => toggle(t.id, b));
    toolsEl.appendChild(b);
  });

  /* ---------- Líneas de la orden ---------- */
  const needsEl = $('#needs');
  TOOLS.forEach((t) => {
    const li = document.createElement('li');
    li.innerHTML = `<label><input type="checkbox" value="${t.id}"><span class="box" aria-hidden="true"></span><span class="need__t">${t.label}</span></label>`;
    li.querySelector('input').addEventListener('change', (e) => {
      const btn = toolsEl.querySelector(`[data-id="${t.id}"]`);
      if (e.target.checked !== taken.has(t.id)) toggle(t.id, btn, true);
    });
    needsEl.appendChild(li);
  });

  function toggle(id, btn, fromSheet = false) {
    const on = !taken.has(id);
    on ? taken.add(id) : taken.delete(id);
    btn.classList.toggle('is-taken', on);
    btn.setAttribute('aria-pressed', String(on));
    const t = TOOLS.find((x) => x.id === id);
    btn.setAttribute('aria-label', on ? `${t.label}: en la orden. Tocar para devolver al panel` : `${t.label}: bajar a la orden`);
    const cb = needsEl.querySelector(`input[value="${id}"]`);
    if (cb) cb.checked = on;
    if (on && !fromSheet) fly(btn);
    update();
  }

  // La herramienta "baja" hacia el botón Mi orden visible
  function fly(btn) {
    if (reduce) return bump();
    const art = btn.querySelector('.tool__art');
    const r = art.getBoundingClientRect();
    const targets = $$('.band__orden, .dock__orden').filter((el) => el.offsetParent !== null && getComputedStyle(el).display !== 'none');
    const tgt = targets.find((el) => el.getBoundingClientRect().width > 0);
    if (!tgt) return;
    const tr = tgt.getBoundingClientRect();
    const ghost = art.cloneNode(true);
    ghost.classList.add('ghost');
    Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(ghost);
    const dx = tr.left + tr.width / 2 - (r.left + r.width / 2);
    const dy = tr.top + tr.height / 2 - (r.top + r.height / 2);
    const s = Math.min(1, 34 / Math.max(r.width, r.height));
    const a = ghost.animate([
      { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.15 + 40}px) rotate(${dx > 0 ? 8 : -8}deg) scale(.8)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${dx > 0 ? 18 : -18}deg) scale(${s})`, opacity: 0.15 },
    ], { duration: 720, easing: 'cubic-bezier(.5,0,.3,1)' });
    a.onfinish = () => { ghost.remove(); bump(); };
  }
  function bump() {
    $$('.js-count').forEach((c) => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  }

  /* ---------- Tiempo en Medellín ---------- */
  const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const HOURS = { 0: null, 1: [450, 1080], 2: [450, 1080], 3: [450, 1080], 4: [450, 1080], 5: [450, 1080], 6: [450, 840] };

  function bogotaNow() {
    const q = new URLSearchParams(location.search).get('t'); // ?t=2026-12-06T10:00 (pruebas)
    const base = q ? new Date(q + ':00-05:00') : new Date();
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
    }).formatToParts(base).map((x) => [x.type, x.value]));
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    return { y: +parts.year, mo: +parts.month, d: +parts.day, wd, min: +parts.hour * 60 + +parts.minute };
  }
  const hm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const iso = (y, mo, d) => `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  function status() {
    const n = bogotaNow();
    const h = HOURS[n.wd];
    if (h && n.min >= h[0] && n.min < h[1]) {
      return { open: true, main: `Abierto · hasta las ${hm(h[1])}`, short: `Abierto · hasta ${hm(h[1])}`, word: 'ABIERTO', n };
    }
    let txt;
    if (h && n.min < h[0]) txt = `abrimos hoy ${hm(h[0])}`;
    else {
      let k = 1;
      while (!HOURS[(n.wd + k) % 7]) k++;
      const nd = (n.wd + k) % 7;
      txt = k === 1 ? `abrimos mañana ${hm(HOURS[nd][0])}` : `abrimos el ${DAYS[nd]} ${hm(HOURS[nd][0])}`;
    }
    return { open: false, main: `Motor apagado · ${txt}`, short: `Cerrado · ${txt.replace('abrimos ', 'abre ')}`, word: 'APAGADO', n };
  }

  /* ---------- Compte-tours ---------- */
  const ticksG = $('#gauge-ticks');
  const A0 = 135, SWEEP = 270, MAX = 12;
  const ang = (v) => A0 + (v / MAX) * SWEEP;
  (function drawTicks() {
    const C = 130;
    const pt = (a, r) => { const t = (a * Math.PI) / 180; return [(C + r * Math.cos(t)).toFixed(2), (C + r * Math.sin(t)).toFixed(2)]; };
    const arc = (v0, v1, r) => { const [x0, y0] = pt(ang(v0), r), [x1, y1] = pt(ang(v1), r); const large = ang(v1) - ang(v0) > 180 ? 1 : 0; return `M${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1}`; };
    let s = `<path d="${arc(0, MAX, 109)}" fill="none" stroke="#E53431" stroke-width="2"/>`;
    s += `<path d="${arc(10, MAX, 104)}" fill="none" stroke="#E53431" stroke-width="9"/>`;
    for (let v = 0; v <= MAX; v += 0.5) {
      const major = v % 1 === 0;
      const [x0, y0] = pt(ang(v), 108), [x1, y1] = pt(ang(v), major ? 92 : 99);
      s += `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${v >= 10 ? '#E53431' : '#E9E9E5'}" stroke-width="${major ? 3 : 1.4}"/>`;
      if (major) { const [tx, ty] = pt(ang(v), 77); s += `<text x="${tx}" y="${(+ty + 5).toFixed(2)}" text-anchor="middle" class="gauge__num">${v}</text>`; }
    }
    ticksG.innerHTML = s;
  })();

  function paintStatus() {
    const st = status();
    $$('.js-status-main').forEach((e) => (e.textContent = st.main));
    $$('.js-status-short').forEach((e) => (e.textContent = st.short));
    $$('.js-clock').forEach((e) => (e.textContent = hm(st.n.min).padStart(5, '0')));
    const n = st.n;
    $$('.js-status-sub').forEach((e) => (e.textContent = 'Hora de Medellín'));
    document.documentElement.classList.toggle('is-open', st.open);
    document.documentElement.classList.toggle('is-closed', !st.open);
    $('#needle').style.transform = `rotate(${(st.open ? ang(1.6) : ang(0)) - 270}deg)`;
    // horario: día de hoy
    $$('#hours tr').forEach((tr) => tr.classList.toggle('is-today', +tr.dataset.d === n.wd));
    $$('.js-today').forEach((e) => (e.textContent = `${String(n.d).padStart(2, '0')}/${String(n.mo).padStart(2, '0')}/${n.y}`));
    return st;
  }
  const st0 = paintStatus();
  setInterval(paintStatus, 60000);

  /* ---------- Formulario ---------- */
  const f = {
    marca: $('#marca'), ref: $('#ref'), km: $('#km'), siente: $('#siente'), dia: $('#dia'), hora: $('#hora'), nombre: $('#nombre'),
  };
  const today = iso(st0.n.y, st0.n.mo, st0.n.d);
  f.dia.min = today;

  $$('.chips button').forEach((b) => b.addEventListener('click', () => {
    f.marca.value = b.dataset.marca;
    $$('.chips button').forEach((x) => x.classList.toggle('on', x === b));
    if (!b.dataset.marca) f.marca.focus(); else f.ref.focus();
    update();
  }));

  f.km.addEventListener('input', () => {
    const digits = f.km.value.replace(/\D/g, '').slice(0, 7);
    f.km.value = digits ? Number(digits).toLocaleString('es-CO') : '';
  });

  function dayInfo(v) {
    if (!v) return null;
    const [y, m, d] = v.split('-').map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return { y, m, d, wd };
  }

  f.dia.addEventListener('change', () => {
    const err = $('#dia-err');
    err.textContent = '';
    const di = dayInfo(f.dia.value);
    f.hora.innerHTML = '';
    f.hora.disabled = true;
    if (!di) { f.hora.innerHTML = '<option value="">Elija el día</option>'; return update(); }
    if (f.dia.value < today) { err.textContent = 'Esa fecha ya pasó.'; f.dia.value = ''; f.hora.innerHTML = '<option value="">Elija el día</option>'; return update(); }
    const h = HOURS[di.wd];
    if (!h) { err.textContent = 'Los domingos el taller está cerrado. Elija otro día.'; f.dia.value = ''; f.hora.innerHTML = '<option value="">Elija el día</option>'; return update(); }
    const nowMin = f.dia.value === today ? bogotaNow().min + 30 : 0;
    const opts = ['<option value="">A la hora que pueda</option>'];
    let any = false;
    for (let m = h[0]; m <= h[1] - 30; m += 30) {
      const dis = m < nowMin;
      if (!dis) any = true;
      opts.push(`<option value="${hm(m)}"${dis ? ' disabled' : ''}>${hm(m)}${dis ? ' · ya pasó' : ''}</option>`);
    }
    if (!any) { err.textContent = 'Hoy ya no quedan horas. Elija otro día.'; f.dia.value = ''; f.hora.innerHTML = '<option value="">Elija el día</option>'; return update(); }
    f.hora.innerHTML = opts.join('');
    f.hora.disabled = false;
    if (di.wd === 6) err.textContent = 'Los sábados se atiende hasta las 14:00.';
    update();
  });

  Object.values(f).forEach((el) => el.addEventListener('input', update));
  $$('input[name="cc"]').forEach((r) => r.addEventListener('change', update));

  function message() {
    const L = [];
    L.push('Hola S&T Motos, quiero pedir una revisión.');
    L.push('');
    L.push('*ORDEN DE SERVICIO*');
    const work = TOOLS.filter((t) => taken.has(t.id)).map((t) => t.msg);
    L.push(work.length ? 'Trabajo: ' + work.join(', ') : 'Trabajo: por definir');
    const moto = [f.marca.value.trim(), f.ref.value.trim()].filter(Boolean).join(' ');
    const cc = ($('input[name="cc"]:checked') || {}).value;
    const motoBits = [moto || null, cc ? `cilindraje ${cc}` : null, f.km.value ? `${f.km.value} km` : null].filter(Boolean);
    if (motoBits.length) L.push('Moto: ' + motoBits.join(' · '));
    if (f.siente.value.trim()) L.push('Lo que siente: ' + f.siente.value.trim());
    const di = dayInfo(f.dia.value);
    if (di) L.push(`Día preferido: ${DAYS[di.wd]} ${di.d} de ${MONTHS[di.m - 1]}${f.hora.value ? ', ' + f.hora.value : ''}`);
    if (f.nombre.value.trim()) L.push('Nombre: ' + f.nombre.value.trim());
    L.push('');
    L.push('Quedo atento(a) a la confirmación.');
    return L.join('\n');
  }

  function update() {
    const n = taken.size;
    $$('.js-count').forEach((c) => (c.textContent = n));
    const msg = message();
    $('#preview').textContent = msg;
    const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    $('#send').href = href;
    const dock = $('.js-wa-dock');
    if (dock) dock.href = n ? href : `https://wa.me/${PHONE}?text=${encodeURIComponent('Hola S&T Motos, quiero hacer una consulta sobre mi moto.')}`;
  }
  $$('.js-wa-plain').forEach((a) => (a.href = `https://wa.me/${PHONE}?text=${encodeURIComponent('Hola S&T Motos, quiero hacer una consulta sobre mi moto.')}`));
  update();

  /* ---------- Seguimiento (ejemplo ilustrativo) ---------- */
  const STEPS = [
    { what: 'La moto entra al taller y se anota lo que usted contó.', q: '«Muy ágiles, transparentes y la atención impecable.»', who: 'Elian Palencia Gomez, en Google' },
    { what: 'Se revisa la moto y se le explica qué tiene.', q: '«… los diagnósticos son muy acertados.»', who: 'Jhoan Esteban Restrepo Vasquez, en Google' },
    { what: 'Usted sigue el avance mientras la moto está en el taller.', q: '«… te explican todos los procedimientos muy bien, los repuestos que usan son originales… puedes hacerle seguimiento a la moto en tiempo real…»', who: 'Estefania Lopera, en Google' },
    { what: 'Se la entregan y le cuentan lo que se hizo.', q: '«… la moto quedó funcionando muy bien, mucho más suave y con una sensación de seguridad y confianza al conducir.»', who: 'Miguel Rodriguez, en Google' },
  ];
  const track = $('#track');
  let step = 0, auto = null;
  function setStep(i, user) {
    step = (i + STEPS.length) % STEPS.length;
    track.style.setProperty('--step', step);
    $$('.track__line button').forEach((b, k) => {
      b.classList.toggle('is-done', k < step);
      b.classList.toggle('is-now', k === step);
      b.setAttribute('aria-current', k === step ? 'step' : 'false');
    });
    const s = STEPS[step];
    $('.js-step-what').textContent = s.what;
    $('.js-step-quote').textContent = s.q;
    $('.js-step-who').textContent = s.who;
    $('#step-next').innerHTML = step === STEPS.length - 1 ? 'Volver a empezar <span aria-hidden="true">↺</span>' : `Siguiente: ${STEPS[step + 1] ? ['Recibida', 'Diagnóstico', 'En trabajo', 'Lista'][step + 1] : ''} <span aria-hidden="true">→</span>`;
    const card = $('.stepcard');
    if (!reduce) { card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip'); }
    if (user && auto) { clearInterval(auto); auto = null; }
  }
  $$('.track__line button').forEach((b) => b.addEventListener('click', () => setStep(+b.dataset.step, true)));
  $('#step-next').addEventListener('click', () => setStep(step + 1, true));
  setStep(0);
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting && auto === null) { auto = setInterval(() => setStep(step + 1), 4200); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(track);
  }

  /* ---------- Dibujo de la sala ---------- */
  (function drawSala() {
    const svg = $('#sala-svg');
    const W = 1200, FLOOR = 352;
    let s = '';
    s += `<rect width="${W}" height="186" fill="#F4F4F2"/>`;
    s += `<rect y="186" width="${W}" height="20" fill="#111112"/>`;
    s += `<rect y="206" width="${W}" height="${FLOOR - 206}" fill="#E3E4E3"/>`;
    s += `<rect y="${FLOOR}" width="${W}" height="${460 - FLOOR}" fill="#CFD1D1"/>`;
    s += `<path d="M0 ${FLOOR} H${W}" stroke="#A9ABAC" stroke-width="1.5"/>`;
    // reflejos del piso pintado
    [[60, 420, 200], [380, 432, 260], [760, 418, 180], [980, 440, 160]].forEach(([x, y, w]) => (s += `<path d="M${x} ${y} h${w}" stroke="#E6E7E7" stroke-width="2" stroke-linecap="round"/>`));
    // focos
    [150, 450, 750, 1050].forEach((x) => (s += `<path d="M${x} 0 V44" stroke="#111112" stroke-width="1.5"/><rect x="${x - 5}" y="44" width="10" height="8" fill="#111112"/><circle cx="${x}" cy="58" r="7" fill="#fff" stroke="#111112" stroke-width="1.5"/>`));
    // panel de herramientas en la pared
    s += `<g transform="translate(-24 -20)"><rect x="538" y="70" width="190" height="124" fill="#fff" stroke="#C9C9C4" stroke-width="1.5"/>`;
    for (let y = 80; y < 190; y += 10) for (let x = 548; x < 724; x += 10) s += `<circle cx="${x}" cy="${y}" r="1.1" fill="#D3D3CE"/>`;
    s += `<path d="M560 82 v58" stroke="#111112" stroke-width="5" stroke-linecap="round"/><circle cx="560" cy="82" r="6" fill="none" stroke="#111112" stroke-width="3"/>`;
    s += `<path d="M584 84 v46 M594 84 v52 M604 84 v40" stroke="#111112" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M626 86 h70 v26 M626 86 v18" fill="none" stroke="#35B558" stroke-width="4" stroke-linejoin="round"/><path d="M630 108 h66" stroke="#9A9DA2" stroke-width="2"/>`;
    s += `<rect x="628" y="132" width="26" height="40" rx="4" fill="#111112"/><rect x="666" y="128" width="22" height="44" rx="4" fill="#35B558"/><path d="M704 128 v44 M714 128 v50" stroke="#111112" stroke-width="4" stroke-linecap="round"/></g>`;
    // estantería y lavamanos: discretos
    s += `<rect x="1110" y="250" width="70" height="102" fill="#8A6A4E"/><rect x="1106" y="246" width="78" height="6" fill="#6E533C"/>`;

    function lift(cx, top, moto) {
      const base = FLOOR - 10;
      const pw = 236;
      let g = '';
      g += `<path d="M${cx - 136} ${FLOOR + 4} H${cx + 136} L${cx + 150} ${FLOOR + 22} H${cx - 150} Z" fill="#2A2A2E"/>`;
      
      g += `<rect x="${cx - 104}" y="${base}" width="208" height="10" fill="#B92420"/>`;
      // tijeras
      const yT = top + 12, yB = base;
      g += `<path d="M${cx - 86} ${yB} L${cx + 86} ${yT} M${cx - 86} ${yT} L${cx + 86} ${yB}" stroke="#A81F1B" stroke-width="10"/>`;
      g += `<path d="M${cx - 80} ${yB} L${cx + 80} ${yT} M${cx - 80} ${yT} L${cx + 80} ${yB}" stroke="#E53431" stroke-width="8"/>`;
      g += `<circle cx="${cx}" cy="${(yT + yB) / 2}" r="5" fill="#111112"/>`;
      // plataforma
      g += `<rect x="${cx - pw / 2}" y="${top}" width="${pw}" height="13" fill="#111112"/>`;
      g += `<path d="M${cx - pw / 2} ${top + 2} H${cx + pw / 2}" stroke="#3D3D43" stroke-width="1.2"/>`;
      g += `<path d="M${cx + pw / 2 - 30} ${top} V${top - 26} H${cx + pw / 2 - 6} V${top} M${cx + pw / 2 - 26} ${top - 4} H${cx + pw / 2 - 10}" fill="none" stroke="#111112" stroke-width="4"/>`;
      g += `<path d="M${cx - pw / 2} ${top + 13} L${cx - pw / 2 - 34} ${FLOOR} H${cx - pw / 2 - 22} L${cx - pw / 2 + 4} ${top + 13} Z" fill="#26262A"/>`;
      if (moto) g += bike(cx, top);
      return g;
    }

    function bike(cx, top) {
      const y = top - 38, rx = cx - 72, fx = cx + 78;
      let b = '';
      b += `<g fill="none" stroke="#111112" stroke-linecap="round" stroke-linejoin="round">`;
      b += `<circle cx="${rx}" cy="${y}" r="36" stroke-width="9"/><circle cx="${fx}" cy="${y}" r="38" stroke-width="8"/>`;
      b += `<circle cx="${rx}" cy="${y}" r="24" stroke-width="1.5"/><circle cx="${fx}" cy="${y}" r="26" stroke-width="1.5"/>`;
      // horquilla y manubrio
      b += `<path d="M${fx} ${y} L${fx - 28} ${y - 92}" stroke-width="7"/>`;
      b += `<path d="M${fx - 30} ${y - 96} L${fx - 52} ${y - 104} M${fx - 28} ${y - 94} L${fx - 18} ${y - 110}" stroke-width="5"/>`;
      // basculante
      b += `<path d="M${rx} ${y} L${cx - 6} ${y - 18}" stroke-width="7"/>`;
      b += `<path d="M${rx + 6} ${y - 4} L${cx - 20} ${y - 60}" stroke-width="5"/>`;
      b += `</g>`;
      // motor, tanque, asiento, cola, guardabarros alto (trail)
      b += `<path d="M${cx - 34} ${y - 50} H${cx + 22} L${cx + 30} ${y - 20} L${cx + 8} ${y - 4} H${cx - 26} L${cx - 38} ${y - 26} Z" fill="#26262A"/>`;
      b += `<path d="M${cx - 26} ${y - 40} H${cx + 14} M${cx - 28} ${y - 30} H${cx + 18} M${cx - 26} ${y - 20} H${cx + 14}" stroke="#4A4A50" stroke-width="2"/>`;
      b += `<path d="M${cx - 10} ${y - 62} C${cx} ${y - 92} ${cx + 44} ${y - 96} ${fx - 30} ${y - 88} L${fx - 36} ${y - 62} C${cx + 30} ${y - 54} ${cx + 4} ${y - 52} ${cx - 10} ${y - 62} Z" fill="#111112"/>`;
      b += `<path d="M${cx - 112} ${y - 76} L${cx - 10} ${y - 70} L${cx - 6} ${y - 60} L${cx - 104} ${y - 64} Z" fill="#111112"/>`;
      b += `<path d="M${cx - 112} ${y - 76} L${cx - 138} ${y - 84} L${cx - 134} ${y - 74} L${cx - 104} ${y - 64} Z" fill="#26262A"/>`;
      b += `<path d="M${fx - 40} ${y - 50} C${fx - 20} ${y - 62} ${fx + 18} ${y - 58} ${fx + 34} ${y - 44}" fill="none" stroke="#26262A" stroke-width="6" stroke-linecap="round"/>`;
      b += `<path d="M${cx + 8} ${y - 6} C${cx - 30} ${y + 2} ${cx - 70} ${y - 30} ${cx - 108} ${y - 52}" fill="none" stroke="#5B5C62" stroke-width="6" stroke-linecap="round"/>`;
      b += `<rect x="${cx - 124}" y="${y - 60}" width="30" height="12" rx="3" fill="#5B5C62"/>`;
      return b;
    }

    s += lift(160, 300, false);
    s += lift(460, 262, true);
    s += lift(760, 318, false);
    s += lift(1040, 292, false);
    // cotas
    s += `<g font-family="IBM Plex Mono, monospace" font-size="13" fill="#55575C" letter-spacing="1.5">`;
    [[160, '01'], [460, '02'], [760, '03'], [1040, '04']].forEach(([x, n]) => (s += `<path d="M${x - 118} 446 H${x + 118} M${x - 118} 440 V452 M${x + 118} 440 V452" stroke="#8A8C90" stroke-width="1"/><rect x="${x - 58}" y="436" width="116" height="20" fill="#CFD1D1"/><text x="${x}" y="451" text-anchor="middle">ELEVADOR ${n}</text>`));
    s += `</g>`;
    svg.innerHTML = s;
    const mq = matchMedia('(max-width: 699px)');
    const crop = () => svg.setAttribute('viewBox', mq.matches ? '292 30 594 430' : '0 0 1200 460');
    crop(); mq.addEventListener('change', crop);
  })();

  /* ---------- Bandeau démo ---------- */
  const demo = $('#demo');
  try { if (sessionStorage.getItem('st-demo') === '0') demo.hidden = true; } catch (e) {}
  $('.demo__close').addEventListener('click', () => { demo.hidden = true; try { sessionStorage.setItem('st-demo', '0'); } catch (e) {} });
})();
