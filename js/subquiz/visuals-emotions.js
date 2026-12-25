/* Emotional Regulation Check: drawings and charts. Built on the helpers in
   drawing.js and scene3d.js. Shapes follow the scores. */

import { scene, HUE, FLOOR, person, LEVEL_COLOR } from './drawing.js';
import { rect } from './scene3d.js';

const SCENES = {
  spark(p) { // stairs to the same height, in fewer steps
    const steps = Math.max(1, 8 - Math.round((p / 100) * 7)); const s = scene('spark').box(0, 0, -8, 240, 70, 8, HUE.teal, { depth: FLOOR });
    for (let i = 0; i < 8; i++) { const h = Math.min(1, (i + 1) / steps); s.box(16 + i * 26, 14, 0, 25, 42, 10 + h * 92, h === 1 ? HUE.coral : i % 2 ? HUE.yellow : HUE.gold, { depth: 10 + i }); }
    return s;
  },
  volume(p) { // ten levels of a dial
    const on = Math.max(1, Math.round(p / 10)); const s = scene('volume').box(0, 0, -8, 120, 90, 8, HUE.teal, { depth: FLOOR });
    for (let i = 0; i < 10; i++) s.box(26, 22, i * 13, 68, 46, 11, i >= 7 ? HUE.coral : i >= 4 ? HUE.gold : HUE.yellow, { ghost: i >= on, depth: 10 + i });
    return s;
  },
  settle(p) { // a peak and its long way down
    const s = scene('settle').box(0, 0, -8, 268, 66, 8, HUE.teal, { depth: FLOOR }); const len = 1 + (p / 100) * 9;
    for (let i = 0; i < 9; i++) { const h = i === 0 ? 1 : Math.max(0, 1 - i / len); s.box(14 + i * 27, 14, 0, 26, 38, 6 + h * 108, h > 0.6 ? HUE.coral : h > 0.05 ? HUE.yellow : HUE.sand, { depth: 10 + i }); }
    return s;
  },
  personal(p) { // the comment, and how big it feels
    const k = 26 + (p / 100) * 84; const s = scene('personal').box(0, 0, -8, 250, 130, 8, HUE.teal, { depth: FLOOR });
    s.box(12, 62 - k / 2, 0, k, k, k, HUE.coral, { depth: 10 });
    s.box(150, 92, 0, 22, 22, 22, HUE.yellow, { depth: 20 });
    return s.raw(218, 62, 0, person('#8CA3F5'), 900);
  },
  critic(p) { // a pile carried on the head
    const n = Math.round((p / 100) * 8); const s = scene('critic').box(0, 0, -8, 110, 110, 8, HUE.teal, { depth: FLOOR });
    s.raw(55, 55, 0, `<g transform="scale(1.7)">${person('#8CA3F5')}</g>`, 5); s.box(28, 28, 66, 54, 54, 5, HUE.sand, { depth: 10 });
    for (let i = 0; i < n; i++) s.box(33 + (i % 3) * 3, 33 + ((i * 2) % 3) * 3, 71 + i * 15, 40, 40, 14, [HUE.coral, HUE.gold, HUE.yellow][i % 3], { depth: 20 + i });
    return s;
  },
};
export const skillScene = (key, pct) => SCENES[key](pct).svg('ex-scene');

export function heroScene() { // a calm shore and a feeling rolling in
  const s = scene('hero-emotions').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR });
  for (let x = 0; x < 10; x++) for (let y = 0; y < 6; y++) {
    const w = Math.exp(-((x - 3.2) ** 2 + (y - 2) ** 2 * 0.7) / 5); const r = (Math.sin(x * 0.9 + y * 0.8) + 1) * 3;
    s.box(12 + x * 22.500, 14 + y * 24, 0, 21.500, 23, 8 + r + w * 92, w > 0.62 ? HUE.coral : w > 0.28 ? HUE.gold : w > 0.09 ? HUE.yellow : '#A9E3D0', { depth: (x + y) * 10 + x });
  }
  return s.raw(214, 96, 18, person('#8CA3F5'), 900).svg('ex-hero-scene');
}

/* ---------------- Main chart: a landscape with one peak per part ---------------- */
export const LANDSCAPE = { R: 158, H: 130 };
export function landscape(skills) {
  const N = 23; const C = 12; const mid = (N - 1) / 2;
  const peaks = skills.map((s, i) => { const a = -Math.PI / 2 + (i / skills.length) * Math.PI * 2; return { ...s, x: Math.round(Math.cos(a) * 6.6) * C, y: Math.round(Math.sin(a) * 6.6) * C }; });
  return (grow) => {
    const prisms = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x = (i - mid) * C; const y = (j - mid) * C; if (Math.hypot(x, y) > 138) continue;
      let h = 0; let key;
      peaks.forEach((p) => { const v = (p.pct / 100) * LANDSCAPE.H * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / 1150); if (v > h) { h = v; if (v > 12) key = p.key; } });
      const share = (h / LANDSCAPE.H) * 100;
      prisms.push({ p: rect(x - C / 2, y - C / 2, C, C), z: -8, h: 12 + (Math.sin(i * 1.3) + Math.cos(j * 1.1)) * 1.5 + h * grow, key, color: share > 60 ? LEVEL_COLOR.high : share >= 40 ? LEVEL_COLOR.moderate : share > 10 ? LEVEL_COLOR.low : (i + j) % 2 ? '#A9E3D0' : '#9DDCC8' });
    }
    return { prisms, pins: peaks.map((p, i) => ({ x: p.x, y: p.y, z: 6 + (p.pct / 100) * LANDSCAPE.H, key: p.key, text: `${i + 1}` })) };
  };
}

/* ---------------- The shape of one feeling ---------------- */
// An illustration: speed, height and length come from three of the scores.
export function wave({ spark, volume, settle }) {
  const W = 640; const base = 250; const start = 70;
  const curve = (sp, vo, se) => {
    const rise = 150 - sp * 1.25; const top = 60 + vo * 1.5; const tau = 26 + se * 2.6; const peak = start + rise; const pts = [];
    for (let x = 20; x <= W - 10; x += 5) { const k = (x - start) / rise; const v = x < start ? 0 : x < peak ? k * k * (3 - 2 * k) : Math.exp(-((x - peak) ** 1.25) / (tau * 3.4)); pts.push(`${x},${(base - v * top).toFixed(1)}`); }
    return { line: `M${pts.join('L')}`, peak, top };
  };
  const you = curve(spark, volume, settle); const low = curve(20, 20, 20);
  return `
    <svg class="em-wave" viewBox="0 0 640 300" aria-hidden="true" focusable="false">
      <defs><linearGradient id="emFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9B85"/><stop offset=".55" stop-color="#F5C22E"/><stop offset="1" stop-color="#FEDD77"/></linearGradient></defs>
      <g class="em-wave-you"><path d="${you.line}L630,${base}L20,${base}Z" fill="url(#emFill)" fill-opacity=".85"/><path d="${you.line}" fill="none" stroke="#6E5008" stroke-width="3.5" stroke-linejoin="round"/></g>
      <path d="${low.line}" fill="none" stroke="#2D9C8F" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M20 ${base}H630" stroke="#D3D3CA" stroke-width="2"/><path d="M${start} ${base + 6}V${base - 6}" stroke="#2A2A2A" stroke-width="3" stroke-linecap="round"/>
      <text x="${start}" y="${base + 30}" text-anchor="middle">It happens</text><text x="630" y="${base + 30}" text-anchor="end">Later that day</text>
    </svg>`;
}

/* ---------------- What sets it off: five thermometers ---------------- */
export const thermometers = (areas, names) => `<div class="em-thermos" aria-hidden="true">${areas.map((a) => `<div class="em-thermo" style="--v:${a.pct}%;--c:${LEVEL_COLOR[a.level]}"><strong>${a.pct}</strong><span class="em-tube"><i></i></span><b class="em-bulb"></b><small>${names[a.key].name}</small></div>`).join('')}</div>`;

/* ---------------- What works: Webb et al. 2012, average effect sizes ---------------- */
const WORKS = [['Taking someone else’s point of view', 0.45], ['Seeing the situation differently', 0.36], ['Turning to something else for a while', 0.27], ['Trying not to feel it', -0.04], ['Trying not to think about it', -0.12]];
export const whatWorks = () => `<ul class="em-works">${WORKS.map(([l, v]) => `<li class="${v > 0 ? '' : 'neg'}"><span>${l}</span><div><i style="--w:${((Math.abs(v) / 0.6) * 100).toFixed(1)}%"></i></div><b>${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}</b></li>`).join('')}</ul>`;

/* ---------------- Held in: a volcano cut open ---------------- */
export function volcano(pct) {
  const r = 34 + (pct / 100) * 96; const y = 345 - (pct / 100) * 34; const neck = 5 + (pct / 100) * 13;
  return `
    <svg class="ex-ice" viewBox="0 0 600 440" aria-hidden="true" focusable="false">
      <defs><radialGradient id="emLava"><stop offset="0" stop-color="#FFD559"/><stop offset=".6" stop-color="#FF9B85"/><stop offset="1" stop-color="#E8836C"/></radialGradient></defs>
      <rect width="600" height="440" fill="#FFFAEA"/><circle cx="500" cy="62" r="26" fill="#FFD559"/>
      <path d="M0 210H600V440H0Z" fill="#E3CFA0"/><path d="M0 290Q150 270 300 292T600 286V440H0Z" fill="#CDB37B"/><path d="M0 375Q150 360 300 376T600 370V440H0Z" fill="#B4975C"/>
      <path d="M130 210L262 72Q300 88 338 72L470 210Z" fill="#5EC8A8"/><path d="M300 82Q320 80 338 72L470 210H300Z" fill="#2D9C8F" fill-opacity=".55"/><path d="M262 72Q300 88 338 72L352 87Q300 112 248 87Z" fill="#fff"/>
      <path class="em-neck" d="M${300 - neck} ${y}L${300 - neck * 0.55} 108H${300 + neck * 0.55}L${300 + neck} ${y}Z" fill="#FF9B85"/>
      <ellipse class="em-lava" cx="300" cy="${y}" rx="${r * 1.55}" ry="${r * 0.68}" fill="url(#emLava)"/>
      <path d="M0 210H600" stroke="#fff" stroke-width="4"/><text x="24" y="150">What people see</text><text x="24" y="424">What you hold in</text>
    </svg>`;
}
