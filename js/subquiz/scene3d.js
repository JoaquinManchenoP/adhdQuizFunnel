/* A small rotatable 3D drawing on a canvas, used for the main chart of the
   Growth, Relationship and Emotional Regulation checks. Everything is an
   upright prism, sorted back to front and shaded by the side it shows.
   build(g) gets 0..1 while the chart grows in and returns
   { prisms, sprites, pins }; `key` links a shape to its row in the list.
   The canvas is aria-hidden: the same numbers are in the list beside it. */

import { shade } from './drawing.js';

export const rect = (x, y, w, d) => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
export const ngon = (cx, cy, r, n, turn = 0) => Array.from({ length: n }, (_, i) => { const a = turn + (i / n) * Math.PI * 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
export const bar = (cx, cy, len, wid, a) => [[-len, -wid], [len, -wid], [len, wid], [-len, wid]].map(([x, y]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) / 2, cy + (x * Math.sin(a) + y * Math.cos(a)) / 2]);

export const stage3d = (yaw = -28) => `<div class="sc-stage" data-yaw="${yaw}" aria-hidden="true"><canvas></canvas></div>
  <label class="ex-turn">Turn the chart<input type="range" class="sc-turn" min="-180" max="180" value="${yaw}"></label>`;

const PITCH = (33 * Math.PI) / 180;
const SIN = Math.sin(PITCH); const COS = Math.cos(PITCH);
const cache = new Map();
const tone = (hex, k) => { const id = hex + k; if (!cache.has(id)) cache.set(id, shade(hex, k)); return cache.get(id); };

export function person3d(ctx, s, color) {
  ctx.fillStyle = 'rgba(42,42,42,.16)'; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-7 * s, 0); ctx.quadraticCurveTo(-8 * s, -19 * s, 0, -19 * s); ctx.quadraticCurveTo(8 * s, -19 * s, 7 * s, 0); ctx.quadraticCurveTo(0, 4 * s, -7 * s, 0); ctx.fill();
  ctx.fillStyle = '#FFDCD4'; ctx.beginPath(); ctx.arc(0, -25 * s, 7 * s, 0, 7); ctx.fill();
  ctx.fillStyle = '#3A3A3A'; ctx.beginPath(); ctx.arc(0, -25.500 * s, 7 * s, Math.PI, 0); ctx.quadraticCurveTo(0, -30 * s, -7 * s, -25.500 * s); ctx.fill();
}

// R = half the width of the ground, H = height of the tallest shape.
export function mount3d(root, { build, R, H }) {
  const stage = root.querySelector('.sc-stage'); if (!stage) return () => {};
  const canvas = stage.querySelector('canvas'); const ctx = canvas.getContext('2d'); const slider = root.querySelector('.sc-turn');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const home = Number(stage.dataset.yaw); let yaw = home; let grow = still ? 1 : 0; let model = build(grow); let picked = null; let queued = 0; let raf = 0;

  function draw() {
    queued = 0;
    const w = stage.clientWidth; const h = stage.clientHeight; if (!w || !h) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const pinRoom = 34; const S = Math.min((w - 12) / (2 * R), (h - pinRoom - 16) / (2 * R * SIN + H * COS));
    const oy = pinRoom + (H * COS + R * SIN) * S + (h - pinRoom - 16 - (2 * R * SIN + H * COS) * S) / 2;
    const a = (yaw * Math.PI) / 180; const c = Math.cos(a); const s = Math.sin(a);
    const at = (x, y, z) => [w / 2 + (x * c - y * s) * S, oy + ((x * s + y * c) * SIN - z * COS) * S];
    // Rounded, so shapes stacked on one spot sort by height.
    const near = (x, y) => Math.round((x * s + y * c) * 100) / 100;
    const faded = (o) => picked && o.key && o.key !== picked;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
    const items = [];
    model.prisms.forEach((o) => { const n = o.p.length; const mx = o.p.reduce((t, q) => t + q[0], 0) / n; const my = o.p.reduce((t, q) => t + q[1], 0) / n; items.push({ o, l: o.layer || 0, d: near(mx, my), z: o.z }); });
    (model.sprites || []).forEach((o) => items.push({ o, sprite: true, l: o.layer || 0, d: near(o.x, o.y) + 0.5, z: o.z }));
    items.sort((p, q) => p.l - q.l || p.d - q.d || p.z - q.z);
    items.forEach(({ o, sprite }) => {
      if (sprite) { const [x, y] = at(o.x, o.y, o.z); ctx.save(); ctx.translate(x, y); if (faded(o)) ctx.globalAlpha = 0.35; o.draw(ctx, S * (o.scale || 1)); ctx.restore(); return; }
      const color = faded(o) ? '#EFE9D6' : o.color; const top = o.z + o.h;
      const face = (pts, k) => {
        ctx.beginPath(); pts.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1])); ctx.closePath();
        if (o.ghost) { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill(); ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(166,122,12,.6)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]); return; }
        ctx.fillStyle = tone(color, k); ctx.fill(); ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.7; ctx.stroke();
      };
      if (!o.ghost) o.p.forEach((q, i) => {
        const r = o.p[(i + 1) % o.p.length]; const nx = r[1] - q[1]; const ny = q[0] - r[0]; const toward = nx * s + ny * c;
        if (toward <= 0.001) return;
        const side = (nx * c - ny * s) / Math.hypot(nx, ny);
        face([at(q[0], q[1], o.z), at(r[0], r[1], o.z), at(r[0], r[1], top), at(q[0], q[1], top)], Math.round((0.8 - side * 0.11) * 50) / 50);
      });
      face(o.p.map(([x, y]) => at(x, y, top)), 1.12);
    });
    if (grow < 1) return;
    [...model.pins].sort((p, q) => near(p.x, p.y) - near(q.x, q.y)).forEach((o) => {
      const [x, y] = at(o.x, o.y, o.z); ctx.globalAlpha = faded(o) ? 0.3 : 1;
      ctx.font = "700 15px Fredoka, sans-serif"; const tw = Math.max(26, ctx.measureText(o.text).width + 16);
      ctx.fillStyle = '#2A2A2A'; ctx.beginPath(); ctx.moveTo(x - 5, y - 12); ctx.lineTo(x + 5, y - 12); ctx.lineTo(x, y - 5); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x - tw / 2, y - 36, tw, 25, 12.500); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.text, x, y - 23); ctx.globalAlpha = 1;
    });
  }
  const redraw = () => { if (!queued) queued = requestAnimationFrame(draw); };
  const set = (v) => { yaw = ((v + 180) % 360 + 360) % 360 - 180; if (slider) slider.value = String(Math.round(yaw)); redraw(); };

  // Grow in, with a quarter turn, the first time it comes into view.
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect(); if (still) return;
    const t0 = performance.now(); let touched = false;
    stage.addEventListener('pointerdown', () => { touched = true; }, { once: true });
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1300); grow = k < 1 ? 1 - (1 - k) ** 3 : 1; model = build(grow);
      if (!touched) set(home - 70 * (1 - grow)); else redraw();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }, { threshold: 0.25 });
  io.observe(stage);
  const ro = new ResizeObserver(redraw); ro.observe(stage);
  if (document.fonts) document.fonts.ready.then(redraw);
  let from = null;
  stage.addEventListener('pointerdown', (e) => { from = { x: e.clientX, yaw }; try { stage.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ } });
  stage.addEventListener('pointermove', (e) => { if (from) set(from.yaw - (e.clientX - from.x) * 0.5); });
  ['pointerup', 'pointercancel'].forEach((n) => stage.addEventListener(n, () => { from = null; }));
  if (slider) slider.addEventListener('input', () => set(Number(slider.value)));
  // Pointing at a row in the list picks out its part of the drawing.
  const pick = (key) => { picked = key; redraw(); };
  root.querySelectorAll('.ex-key [data-key]').forEach((el) => {
    el.addEventListener('pointerenter', () => pick(el.dataset.key)); el.addEventListener('pointerleave', () => pick(null));
    el.addEventListener('focusin', () => pick(el.dataset.key)); el.addEventListener('focusout', () => pick(null));
  });
  redraw();
  return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(queued); };
}
