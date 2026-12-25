/* Executive Function Check: drawings and charts. Shapes follow the scores
   (wall height, missing blocks, wave size...).
   - skillScene / heroScene: isometric scenes, built with drawing.js.
   - towers: the rotatable CSS 3D bar chart of the five skills.
   - iceberg: visible vs hidden effort. */

import { scene, HUE, FLOOR, person, shade, f1, LEVEL_COLOR } from './drawing.js';

const flag = '<path d="M0 0V-40" stroke="#3A3A3A" stroke-width="3" stroke-linecap="round"/><path d="M1.500 -40L26 -32L1.500 -23Z" fill="#FF9B85"/><path d="M1.500 -31.500L26 -32L1.500 -23Z" fill="#E8836C"/>';

const SCENES = {
  start(p) {
    const rows = Math.max(1, Math.round((p / 100) * 6));
    const s = scene('start').box(0, 0, -10, 190, 110, 10, HUE.teal, { depth: FLOOR });
    s.raw(20, 88, 0, flag, 30);
    for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) s.box(84, 3 + c * 26.5, r * 15, 20, 24.500, 13.500, (r + c) % 2 ? HUE.yellow : HUE.gold, { depth: 100 + r * 10 + c });
    return s.raw(156, 55, 0, person('#8CA3F5'), 900);
  },
  time(p) {
    const s = scene('time');
    for (let i = 6; i >= 0; i--) {
      const o = Math.max(0.1, 1 - (i / 6) * (0.2 + (p / 100) * 0.75));
      s.box(200 - i * 34, 20, 0, 28, 60, 8, HUE.sand, { opacity: o, depth: 100 - i * 2 });
      s.box(206 - i * 34, 34, 8, 16, 32, i === 0 ? 46 : 26, i === 0 ? HUE.coral : HUE.blue, { opacity: o, depth: 101 - i * 2 });
    }
    return s;
  },
  memory(p) {
    const s = scene('memory').box(40, 30, 26, 108, 82, 8, HUE.deep, { depth: 10 }).box(82, 60, 0, 24, 24, 26, HUE.teal, { depth: 5 });
    const colors = [HUE.yellow, HUE.coral, HUE.blue]; const drop = Math.round((p / 100) * 8);
    // Fallen blocks land round the tray, in front of it.
    const floor = [[168, 84], [150, 128], [104, 140], [178, 36], [54, 146], [190, 112], [130, 166], [84, 176]];
    for (let i = 0; i < 9; i++) {
      const c = colors[(i + Math.floor(i / 3)) % 3]; const x = 46 + (i % 3) * 34; const y = 35 + Math.floor(i / 3) * 26; const lost = 8 - i;
      if (lost >= 0 && lost < drop) { s.box(x, y, 34, 22, 20, 1, c, { ghost: true, depth: 20 + i }); s.box(floor[lost][0], floor[lost][1], 0, 22, 20, 18, c, { depth: 200 + floor[lost][0] + floor[lost][1] }); }
      else s.box(x, y, 34, 22, 20, 20, c, { depth: 20 + i });
    }
    return s;
  },
  plan(p) {
    const total = 7; const missing = Math.min(total - 1, Math.round((p / 100) * 6));
    const s = scene('plan').box(0, 0, -8, 120, 120, 8, HUE.sand, { depth: FLOOR });
    const colors = [HUE.teal, HUE.blue, HUE.yellow];
    for (let i = 0; i < total; i++) s.box(28 + i * 2.500, 28 + i * 2.500, i * 21, 64 - i * 5, 64 - i * 5, 19, colors[i % 3], { ghost: i >= total - missing, depth: 10 + i });
    return s;
  },
  emotion(p) {
    const s = scene('emotion'); const amp = 3 + (p / 100) * 40;
    for (let x = 0; x < 9; x++) for (let y = 0; y < 5; y++) {
      const w = (Math.sin(x * 0.95 + y * 0.55) + 1) / 2;
      s.box(x * 22, y * 22, 0, 20, 20, 10 + w * amp * 1.5, w > 0.72 ? HUE.coral : w > 0.35 ? HUE.yellow : HUE.teal, { depth: (x + y) * 10 });
    }
    return s;
  },
};
export function skillScene(key, pct) { return SCENES[key](pct).svg('ex-scene'); }

// Header illustration: the five drawings' ideas on one island.
export function heroScene() {
  const s = scene('hero').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR }).box(14, 14, 0, 222, 142, 4, '#A9E3D0', { depth: FLOOR + 1 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s.box(112, 28 + c * 26, 4 + r * 15, 18, 24.500, 13.500, (r + c) % 2 ? HUE.yellow : HUE.gold, { depth: 200 + r * 5 + c });
  [0, 1, 2, 3].forEach((i) => s.box(30 + i * 2, 30 + i * 2, 4 + i * 24, 46 - i * 4, 46 - i * 4, 22, [HUE.blue, HUE.coral, HUE.yellow, HUE.white][i], { ghost: i === 3, depth: 50 + i }));
  [0, 1, 2, 3].forEach((i) => s.box(44 + i * 24, 124, 4, 20, 20, 8 + [6, 24, 12, 34][i], [HUE.coral, HUE.yellow, HUE.blue, HUE.coral][i], { depth: 400 + i }));
  s.raw(121, 40, 64, flag, 300);
  return s.raw(188, 76, 4, person('#8CA3F5'), 900).svg('ex-hero-scene');
}

/* ---------------- 3D towers ---------------- */
export function towers(skills) {
  const H = 210; const W = 54; const GAP = 30; const total = skills.length * W + (skills.length - 1) * GAP;
  const box = (s, i) => {
    const h = Math.max(6, (s.pct / 100) * H); const c = LEVEL_COLOR[s.level];
    return `<div class="ex-tower" data-key="${s.key}" style="--h:${f1(h)}px;--x:${i * (W + GAP) - total / 2}px;--c:${c};--c2:${shade(c, 0.8)};--c3:${shade(c, 1.35)};--d:${i * 90}ms">
        <i class="f front">${i + 1}</i><i class="f back"></i><i class="f left"></i><i class="f right"></i><i class="f top"></i><i class="f shadow"></i>
        <span class="ex-tower-tag"><b>${s.pct}</b></span>
      </div>`;
  };
  return `
    <div class="ex-stage" id="exStage" aria-hidden="true">
      <div class="ex-world" id="exWorld" style="--H:${H}px;--W:${W}px;--total:${total}px">
        <div class="ex-floor"></div>
        <div class="ex-wall"><span style="bottom:40%"></span><span style="bottom:60%"></span><span style="bottom:100%"></span><em style="bottom:40%">Moderate</em><em style="bottom:60%">Big</em></div>
        ${skills.map(box).join('')}
      </div>
    </div>`;
}
export function mountTowers(root) {
  const stage = root.querySelector('#exStage'); const world = root.querySelector('#exWorld'); const slider = root.querySelector('#exTurn');
  if (!stage || !world) return;
  let yaw = -28;
  const set = (v) => { yaw = Math.max(-55, Math.min(55, v)); world.style.setProperty('--yaw', `${yaw}deg`); world.classList.toggle('flip', yaw > 0); if (slider) slider.value = String(Math.round(yaw)); };
  const fit = () => world.style.setProperty('--fit', String(Math.min(0.95, stage.clientWidth / 540)));
  set(yaw); fit(); window.addEventListener('resize', fit);
  let from = null;
  stage.addEventListener('pointerdown', (e) => { from = { x: e.clientX, yaw }; try { stage.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ } world.classList.add('drag'); });
  stage.addEventListener('pointermove', (e) => { if (from) set(from.yaw + (e.clientX - from.x) * 0.35); });
  ['pointerup', 'pointercancel'].forEach((n) => stage.addEventListener(n, () => { from = null; world.classList.remove('drag'); }));
  if (slider) slider.addEventListener('input', () => set(Number(slider.value)));
  // Pointing at a row in the list picks out its tower, and the reverse.
  const pick = (key) => root.querySelectorAll('[data-key]').forEach((el) => { el.classList.toggle('dim', !!key && el.dataset.key !== key); });
  root.querySelectorAll('[data-key]').forEach((el) => {
    el.addEventListener('pointerenter', () => { if (!from) pick(el.dataset.key); });
    el.addEventListener('pointerleave', () => pick(null));
    el.addEventListener('focusin', () => pick(el.dataset.key));
    el.addEventListener('focusout', () => pick(null));
  });
}

/* ---------------- Iceberg ---------------- */
// The tip never changes; the part under water grows with the score.
export function iceberg(pct) {
  const d = 70 + (pct / 100) * 210; const w = 90 + (pct / 100) * 80; const y = 130; const cx = 300;
  const P = (x, yy) => `${f1(cx + x)},${f1(yy)}`;
  const tri = (a, b, c, fill) => `<polygon points="${a} ${b} ${c}" fill="${fill}" stroke="${fill}" stroke-width=".8" stroke-linejoin="round"/>`;
  const L = P(-w, y + d * 0.3); const R = P(w, y + d * 0.26); const wl = P(-72, y); const wr = P(76, y); const m = P(6, y);
  const c1 = P(-22, y + d * 0.42); const c2 = P(40, y + d * 0.5); const bl = P(-w * 0.62, y + d * 0.7); const br = P(w * 0.6, y + d * 0.68); const tip = P(8, y + d);
  return `
    <svg class="ex-ice" viewBox="0 0 600 440" aria-hidden="true" focusable="false">
      <defs><linearGradient id="exSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6DC"/><stop offset="1" stop-color="#2D9C8F"/></linearGradient></defs>
      <rect width="600" height="440" fill="#FFFAEA"/><circle cx="500" cy="62" r="26" fill="#FFD559"/>
      <g class="ex-ice-body">
        ${tri(P(-8, 28), P(-46, 88), P(4, 92), '#FFFFFF')}${tri(P(-8, 28), P(4, 92), P(40, 74), '#DEE7FF')}
        ${tri(P(-46, 88), wl, P(4, 92), '#EEF2FF')}${tri(wl, P(4, 92), m, '#DEE7FF')}${tri(P(4, 92), P(40, 74), wr, '#C3D0FB')}${tri(P(4, 92), m, wr, '#B2C2F9')}
      </g>
      <rect y="${y}" width="600" height="${440 - y}" fill="url(#exSea)"/>
      <g class="ex-ice-body under">
        ${tri(wl, L, c1, '#A9BAF8')}${tri(wl, m, c1, '#C3D0FB')}${tri(m, wr, c2, '#9FB2F7')}${tri(m, c1, c2, '#8CA3F5')}${tri(wr, R, c2, '#7D93E6')}
        ${tri(L, c1, bl, '#8CA3F5')}${tri(c1, bl, tip, '#7389E0')}${tri(c1, c2, tip, '#6A80D8')}${tri(c2, br, tip, '#5469BF')}${tri(c2, R, br, '#5F75CC')}
      </g>
      <path d="M0 ${y}Q75 ${y - 7} 150 ${y}T300 ${y}T450 ${y}T600 ${y}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <text x="24" y="104">What people see</text><text x="24" y="${y + 40}" class="under">What it takes</text>
    </svg>`;
}
