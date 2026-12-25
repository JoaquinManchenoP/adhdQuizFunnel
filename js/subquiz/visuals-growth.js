/* Growth Check: drawings and charts. Built on the helpers in drawing.js and
   scene3d.js. This quiz shows strength (100 minus strain): the functions
   take strain, like the other quizzes, and turn it round once, here. */

import { scene, HUE, FLOOR, person } from './drawing.js';
import { ngon, person3d } from './scene3d.js';

export const strength = (pct) => 100 - pct;
// Level names are about strain, so "low" strain is strong ground.
export const COLOR = { low: '#5EC8A8', moderate: '#F5C22E', high: '#FF9B85' };
const sprout = (k = 1) => `<g transform="scale(${k})"><path d="M0 0V-16" stroke="#2D9C8F" stroke-width="3" stroke-linecap="round"/><path d="M0 -10Q-13 -11 -13 -22Q-1 -22 0 -10Z" fill="#5EC8A8"/><path d="M0 -14Q13 -15 13 -27Q1 -27 0 -14Z" fill="#2D9C8F"/></g>`;

const SCENES = {
  belief(v) {
    const n = Math.max(1, Math.round((v / 100) * 7)); const s = scene('belief').box(0, 0, -8, 130, 130, 8, HUE.teal, { depth: FLOOR });
    for (let i = 0; i < 7; i++) if (i < n) s.box(22 + i * 3, 22 + i * 3, i * 16, 86 - i * 6, 86 - i * 6, 15, i % 2 ? HUE.yellow : HUE.gold, { depth: 10 + i });
    return s.raw(65, 65, n * 16, person('#8CA3F5'), 900);
  },
  habits(v) {
    const on = Math.round((v / 100) * 30); const s = scene('habits').box(0, 0, -10, 300, 110, 10, '#A9C9F5', { depth: FLOOR });
    for (let i = 0; i < 30; i++) { const c = i % 10; const r = Math.floor(i / 10); s.box(6 + c * 29, 8 + r * 33, 0, 25, 27, 12, r % 2 ? HUE.yellow : HUE.gold, { ghost: ((i * 7) % 30) >= on, depth: 10 + c + r }); }
    return s;
  },
  setbacks(v) {
    const dip = 10 + ((100 - v) / 100) * 86; const s = scene('setbacks'); const shape = [0, 0, 1, 0.9, 0.7, 0.5, 0.28, 0.08, 0];
    shape.forEach((k, i) => s.box(i * 26, 0, 0, 25, 60, 112 - k * dip, k > 0.8 ? HUE.coral : k > 0 ? HUE.yellow : HUE.teal, { depth: 10 + i }));
    return s.raw(8 * 26 + 12, 30, 112, person('#8CA3F5'), 900);
  },
  direction(v) {
    const s = scene('direction').box(0, 0, -8, 210, 170, 8, HUE.teal, { depth: FLOOR }); const clear = v / 100;
    [0, 1, 2, 3, 4].forEach((r) => { for (let c = 0; c < 7; c++) { const main = r === 2; s.box(30 + c * 25, 10 + r * 31, 0, 23, 26, main ? 5 + clear * 24 : 5 + (1 - clear) * 9, main ? HUE.gold : HUE.sand, { depth: 10 + r * 10 + c }); } });
    return s.raw(14, 84, 0, person('#8CA3F5'), 35);
  },
  support(v) {
    const n = Math.max(0, Math.round((v / 100) * 6)); const s = scene('support').box(0, 0, -8, 190, 190, 8, HUE.teal, { depth: FLOOR }).box(62, 62, 0, 66, 66, 14, HUE.yellow, { depth: 50 }).raw(95, 95, 14, person('#8CA3F5'), 55);
    [[40, 150], [150, 40], [150, 150], [95, 166], [166, 95], [38, 95]].forEach(([x, y], i) => { if (i < n) s.raw(x, y, 0, person(['#FF9B85', '#F5C22E', '#2D9C8F', '#E8836C', '#FFD559', '#FF9B85'][i]), x + y > 190 ? 100 + x + y : 20); else s.box(x - 9, y - 9, 0, 18, 18, 3, HUE.white, { ghost: true, depth: x + y > 190 ? 100 + x + y : 20 }); });
    return s;
  },
};
export const skillScene = (key, pct) => SCENES[key](strength(pct)).svg('ex-scene');

export function heroScene() { // a climbing garden
  const s = scene('hero-growth').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR }).box(10, 10, 0, 230, 150, 4, '#A9E3D0', { depth: FLOOR + 1 });
  for (let i = 0; i < 5; i++) s.box(24 + i * 40, 34, 4, 38, 100, 12 + (4 - i) * 21, i % 2 ? HUE.yellow : HUE.gold, { depth: 10 + i });
  for (let i = 0; i < 5; i++) s.raw(43 + i * 40, 60, 16 + (4 - i) * 21, sprout(0.8 + (4 - i) * 0.28), 200 + i);
  return s.raw(222, 146, 4, person('#8CA3F5'), 900).svg('ex-hero-scene');
}

/* ---------------- Main chart: a garden, one plant per part ---------------- */
export const GARDEN_R = 142;
export const gardenHeight = (skills) => 44 + Math.max(...skills.map((s) => strength(s.pct))) * 1.08;
export function garden(skills) {
  return (grow) => {
    const prisms = [{ p: ngon(0, 0, 138, 36), z: -14, h: 12, color: '#A9E3D0', layer: -2 }, { p: ngon(0, 0, 124, 36), z: -2, h: 2, color: '#BCEADB', layer: -1 }, { p: ngon(0, 0, 24, 12), z: 0, h: 5, color: HUE.sand }];
    const sprites = [{ x: 0, y: 0, z: 5, scale: 1.2, draw: (c, s) => person3d(c, s, '#8CA3F5') }]; const pins = [];
    skills.forEach((s, i) => {
      const a = -Math.PI / 2 + (i / skills.length) * Math.PI * 2; const x = Math.cos(a) * 82; const y = Math.sin(a) * 82; const v = strength(s.pct); const key = s.key;
      prisms.push({ p: ngon(x, y, 19, 10), z: 0, h: 16, key, color: COLOR[s.level] }, { p: ngon(x, y, 15, 10), z: 16, h: 1.5, key, color: '#A6875A' });
      const tall = Math.max(4, v * 1.08 * grow); const tiers = 2 + Math.round(v / 18); const each = tall / tiers;
      prisms.push({ p: ngon(x, y, 3.5, 6), z: 17, h: Math.min(8, tall), key, color: '#A6875A' });
      for (let n = 0; n < tiers; n++) prisms.push({ p: ngon(x, y, (10 + v * 0.18) * (1 - (n / tiers) * 0.72), 9, n * 0.35), z: 22 + n * each, h: each, key, color: n % 2 ? '#5EC8A8' : '#2D9C8F' });
      if (s.level === 'low' && grow === 1) sprites.push({ x, y, z: 24 + tall, key, draw: (c, k) => { c.fillStyle = '#FFD559'; for (let q = 0; q < 6; q++) { c.beginPath(); c.arc(Math.cos(q * 1.047) * 6 * k, -5 * k + Math.sin(q * 1.047) * 6 * k, 4.5 * k, 0, 7); c.fill(); } c.fillStyle = '#A67A0C'; c.beginPath(); c.arc(0, -5 * k, 4 * k, 0, 7); c.fill(); } });
      pins.push({ x, y, z: 26 + tall + (s.level === 'low' ? 14 : 0), key, text: `${i + 1}` });
    });
    return { prisms, sprites, pins };
  };
}

/* ---------------- Life areas: how deep the roots go ---------------- */
export function roots(areas) {
  const G = 120; const one = (a, i) => {
    const x = 64 + i * 128; const d = 24 + strength(a.pct) * 2; const c = COLOR[a.level]; const w = 14 + strength(a.pct) * 0.32;
    const r = (dx, k, sw) => `<path d="M${x} ${G}C${x + dx * 0.2} ${G + d * k * 0.35} ${x + dx} ${G + d * k * 0.45} ${x + dx * 0.9} ${G + d * k}" stroke-width="${sw}"/>`;
    return `<g class="gr-root" style="--d:${i * 110}ms" fill="none" stroke="${c}" stroke-linecap="round">${r(0, 1, 9)}${r(-w, 0.72, 6)}${r(w, 0.66, 6)}${r(-w * 1.3, 0.4, 4)}${r(w * 1.3, 0.36, 4)}</g><g transform="translate(${x} ${G})">${sprout(1.7)}</g><g transform="translate(${x} 40)"><circle r="19" fill="#2A2A2A"/><text text-anchor="middle" y="8" class="n">${i + 1}</text></g>`;
  };
  return `<svg class="gr-roots" viewBox="0 0 640 372" aria-hidden="true" focusable="false"><rect width="640" height="372" rx="22" fill="#E9F5F1"/><path d="M0 ${G}H640V350Q640 372 618 372H22Q0 372 0 350Z" fill="#8A6B42"/><path d="M0 ${G}H640V${G + 12}H0Z" fill="#5EC8A8"/>${[0.4, 0.6].map((k) => `<path d="M0 ${G + 24 + k * 200}H640" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="4 8"/>`).join('')}${areas.map(one).join('')}</svg>`;
}

/* ---------------- Put away: ten plots, some never planted ---------------- */
export function seeds(pct) {
  const away = Math.round(pct / 10); const s = scene('seeds').box(0, 0, -10, 270, 120, 10, HUE.teal, { depth: FLOOR });
  for (let i = 0; i < 10; i++) {
    const c = i % 5; const r = Math.floor(i / 5); const x = 12 + c * 50; const y = 12 + r * 52; const closed = ((i * 3) % 10) < away; const d = 10 + c * 4 + r * 24;
    s.box(x, y, 0, 44, 44, 12, '#A6875A', { depth: d });
    if (closed) s.box(x + 12, y + 16, 12, 22, 10, 30, HUE.yellow, { depth: d + 1 }).box(x + 12, y + 16, 42, 22, 10, 5, HUE.coral, { depth: d + 2 });
    else s.raw(x + 22, y + 22, 12, sprout(1.25), d + 1);
  }
  return s.svg('ex-scene gr-seeds');
}

/* ---------------- How long a habit takes (Singh et al. 2024) ---------------- */
const DAYS = 335; const at = (d) => `${((d / DAYS) * 100).toFixed(2)}%`;
export const habitTime = () => `
  <div class="gr-days"><div class="gr-days-track"><i class="all" style="left:${at(4)};right:0"></i><i class="avg" style="left:${at(106)};width:${at(48)}"></i><i class="mid" style="left:${at(59)};width:${at(7)}"></i><b style="left:${at(21)}"></b></div>
    <div class="gr-days-scale" aria-hidden="true"><span style="left:0">Day 1</span><span style="left:${at(100)}">100</span><span style="left:${at(200)}">200</span><span style="right:0;transform:none">335</span></div>
    <ul><li><i class="myth"></i>Day 21: the popular rule</li><li><i class="mid"></i>59 to 66 days: the middle person</li><li><i class="avg"></i>106 to 154 days: the average</li><li><i class="all"></i>4 to 335 days: the full range</li></ul></div>`;
