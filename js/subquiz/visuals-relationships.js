/* Relationship Check: drawings and charts. Built on the helpers in
   drawing.js and scene3d.js. Shapes follow the scores. */

import { scene, HUE, FLOOR, person, LEVEL_COLOR } from './drawing.js';
import { ngon, bar, person3d } from './scene3d.js';

const COLORS = ['#FF9B85', '#5EC8A8', '#F5C22E', '#E8836C', '#2D9C8F'];
// Which of n places are empty, spread out instead of bunched together.
const gaps = (n, missing) => new Set([4, 7, 2, 5, 8, 1, 6, 3, 9, 0, 11, 10].filter((i) => i < n).slice(0, missing));

const SCENES = {
  listen(p) {
    const lost = gaps(8, Math.round((p / 100) * 7)); const s = scene('listen').box(0, 0, -8, 270, 70, 8, HUE.teal, { depth: FLOOR }).raw(20, 36, 0, person('#FF9B85'), 5);
    for (let i = 0; i < 8; i++) s.box(44 + i * 23, 24, 0, 20, 22, 20, i % 2 ? HUE.yellow : HUE.gold, { ghost: lost.has(i), depth: 10 + i });
    return s.raw(248, 36, 0, person('#8CA3F5'), 900);
  },
  contact(p) {
    const n = Math.max(1, Math.round((p / 100) * 12)); const s = scene('contact').box(0, 0, -8, 150, 110, 8, HUE.teal, { depth: FLOOR }).raw(134, 88, 0, person('#8CA3F5'), 900);
    for (let i = 0; i < n; i++) { const x = 22 + ((i * 5) % 4) * 3; const y = 22 + ((i * 3) % 4) * 3; s.box(x, y, i * 10, 74, 50, 8, i % 3 === 1 ? HUE.yellow : HUE.white, { depth: 10 + i * 2 }); s.box(x + 32, y + 20, i * 10 + 8, 10, 10, 1, HUE.coral, { depth: 11 + i * 2 }); }
    return s;
  },
  promises(p) {
    const slip = Math.round((p / 100) * 30); const s = scene('promises').box(0, 0, -8, 182, 154, 8, HUE.white, { depth: FLOOR });
    for (let i = 0; i < 30; i++) { const c = i % 6; const r = Math.floor(i / 6); const lost = ((i * 11) % 30) < slip; s.box(8 + c * 28, 8 + r * 28, 0, 25, 25, lost ? 3 : 20, lost ? HUE.coral : r % 2 ? HUE.yellow : HUE.gold, { depth: 10 + c + r }); }
    return s;
  },
  load(p) {
    const other = 5 + Math.round((p / 100) * 5); const tilt = (other - 5) * 5; const s = scene('load').box(40, 0, -8, 150, 70, 8, HUE.teal, { depth: FLOOR }).box(105, 24, 0, 20, 22, 36, HUE.deep, { depth: 1 });
    const side = (x, n, z, d) => { s.box(x, 6, z, 58, 58, 6, HUE.sand, { depth: d }); for (let i = 0; i < n; i++) s.box(x + 5 + (i % 2) * 25, 16, z + 6 + Math.floor(i / 2) * 19, 23, 36, 17, i % 3 ? HUE.yellow : HUE.coral, { depth: d + 1 + i }); };
    side(8, 10 - other, 36 + tilt, 5); s.box(66, 27, 36, 98, 16, 6, HUE.deep, { depth: 30 }); side(164, other, 36 - tilt, 50);
    return s;
  },
  conflict(p) {
    const g = 4 + (p / 100) * 110; const s = scene('conflict');
    s.box(0, 0, -34, 78, 90, 34, HUE.teal, { depth: 1 }).box(8, 8, 0, 62, 74, 4, '#A9E3D0', { depth: 2 }).raw(42, 45, 4, person('#8CA3F5'), 3);
    s.box(78 + g, 0, -34, 78, 90, 34, HUE.gold, { depth: 10 }).box(86 + g, 8, 0, 62, 74, 4, HUE.sand, { depth: 11 }).raw(116 + g, 45, 4, person('#FF9B85'), 12);
    return s;
  },
};
export const skillScene = (key, pct) => SCENES[key](pct).svg('ex-scene');

export function heroScene() { // two islands and the bridge between them
  const s = scene('hero-relationships');
  s.box(0, 0, -30, 96, 130, 30, HUE.teal, { depth: 1 }).box(8, 8, 0, 80, 114, 4, '#A9E3D0', { depth: 2 });
  for (let i = 0; i < 6; i++) s.box(97 + i * 15, 48, -2 + Math.sin(((i + 0.5) / 6) * Math.PI) * 10, 13.500, 36, 7, i % 2 ? HUE.yellow : HUE.gold, { ghost: i === 3, depth: 10 + i });
  s.box(188, 0, -30, 96, 130, 30, HUE.teal, { depth: 40 }).box(196, 8, 0, 80, 114, 4, '#A9E3D0', { depth: 41 });
  s.box(18, 16, 4, 36, 34, 32, HUE.yellow, { depth: 5 }).box(14, 12, 36, 44, 42, 8, HUE.coral, { depth: 6 });
  s.box(226, 14, 4, 36, 34, 32, HUE.white, { depth: 50 }).box(222, 10, 36, 44, 42, 8, HUE.blue, { depth: 51 });
  return s.raw(66, 84, 4, person('#8CA3F5'), 60).raw(216, 92, 4, person('#FF9B85'), 61).svg('ex-hero-scene');
}

/* ---------------- Main chart: you, and five bridges of ten planks ---------------- */
export const BRIDGES = { R: 150, H: 52 };
export function bridges(skills) {
  return (grow) => {
    const prisms = [{ p: ngon(0, 0, 148, 36), z: -14, h: 8, color: '#CFEBE3', layer: -2 }, { p: ngon(0, 0, 33, 14), z: -6, h: 20, color: HUE.teal }];
    const sprites = [{ x: 0, y: 0, z: 14, scale: 1.25, draw: (c, s) => person3d(c, s, '#8CA3F5') }]; const pins = [];
    skills.forEach((s, i) => {
      const a = -Math.PI / 2 + (i / skills.length) * Math.PI * 2; const c = Math.cos(a); const sn = Math.sin(a); const lost = gaps(10, Math.round(s.pct / 10));
      for (let n = 0; n < 10; n++) { const d = 37 + n * 5.6; if (n / 10 > grow) continue; prisms.push({ p: bar(c * d, sn * d, 4.8, 19, a), z: 6, h: 5, key: s.key, color: LEVEL_COLOR[s.level], ghost: lost.has(n) }); }
      prisms.push({ p: ngon(c * 116, sn * 116, 23, 12), z: -6, h: 18, key: s.key, color: HUE.sand });
      sprites.push({ x: c * 116, y: sn * 116, z: 12, key: s.key, draw: (ctx, k) => person3d(ctx, k, COLORS[i]) });
      pins.push({ x: c * 116, y: sn * 116, z: 52, key: s.key, text: `${i + 1}` });
    });
    return { prisms, sprites, pins };
  };
}

/* ---------------- Who feels it: people on tilted orbits ---------------- */
// Distance from the middle is the score. Angles are fixed, so nobody overlaps.
export function orbit(areas) {
  const cx = 320; const cy = 190; const RX = 290; const RY = 150;
  const spot = (pct, i) => { const a = (-Math.PI / 2) + 0.3 + (i / areas.length) * Math.PI * 2; const k = 0.34 + (pct / 100) * 0.66; return [cx + Math.cos(a) * RX * k, cy + Math.sin(a) * RY * k]; };
  const ring = (pct) => { const k = 0.34 + (pct / 100) * 0.66; return `<ellipse cx="${cx}" cy="${cy}" rx="${RX * k}" ry="${RY * k}" fill="none" stroke="#C9D5F7" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/>`; };
  const items = areas.map((a, i) => { const [x, y] = spot(a.pct, i); return { y, s: `<g class="rl-orbit-p" style="--d:${i * 120}ms"><path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${LEVEL_COLOR[a.level]}" stroke-width="4" stroke-linecap="round"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.35)">${person(COLORS[i])}</g><g transform="translate(${(x + 27).toFixed(1)} ${(y - 40).toFixed(1)})"><circle r="15" fill="#2A2A2A"/><text text-anchor="middle" y="6.500">${i + 1}</text></g></g>` }; }).sort((p, q) => p.y - q.y);
  return `<svg class="rl-orbit" viewBox="0 0 640 390" aria-hidden="true" focusable="false"><ellipse cx="${cx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="#F3F6FF"/>${[0, 50, 100].map(ring).join('')}${items.filter((o) => o.y < cy).map((o) => o.s).join('')}<g transform="translate(${cx} ${cy + 12}) scale(1.7)">${person('#8CA3F5')}</g><text class="you" x="${cx}" y="${cy + 38}" text-anchor="middle">You</text>${items.filter((o) => o.y >= cy).map((o) => o.s).join('')}</svg>`;
}

/* ---------------- Extra work: a tidy front and what props it up ---------------- */
export function facade(pct) {
  const n = Math.max(1, Math.round((pct / 100) * 7)); const s = scene('facade').box(0, 0, -8, 250, 170, 8, HUE.teal, { depth: FLOOR });
  // Seen from behind the front wall, so the beams are in view.
  s.box(16, 14, 0, 218, 12, 118, HUE.sand, { depth: 10 }); s.box(16, 14, 118, 218, 12, 10, HUE.coral, { depth: 11 });
  for (let i = 0; i < 7; i++) { const x = 24 + i * 29; const on = i < n; for (let k = 0; k < 5; k++) s.box(x, 27 + k * 19, 0, 14, 17, 92 - k * 18, k % 2 ? HUE.yellow : HUE.gold, { depth: 20 + i * 6 + k, ghost: !on }); }
  return s.raw(236, 146, 0, person('#8CA3F5'), 900).svg('ex-scene rl-facade');
}
