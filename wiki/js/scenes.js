/* The site's block-built illustrations (STYLE_GUIDE.md section 9). The drawing
   helper is a copy of the quiz's, so this site doesn't depend on it. */

const COS = Math.cos(Math.PI / 6);
const iso = (x, y, z) => [(x - y) * COS, (x + y) / 2 - z];
const f1 = (n) => Math.round(n * 10) / 10;
function shade(hex, k) { // k < 1 darker, > 1 towards white
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${c.map((v) => Math.round(k <= 1 ? v * k : v + (255 - v) * (k - 1))).join(',')})`;
}
const HUE = { yellow: '#FFD559', gold: '#F5C22E', coral: '#FF9B85', teal: '#5EC8A8', deep: '#2D9C8F', blue: '#8CA3F5', white: '#FFFFFF', sand: '#FFF1C6', ink: '#3A3A3A' };

// Collects shapes, sorts them back to front, and sizes the viewBox to fit.
function scene(label) {
  const shapes = []; let pts = []; let order = 0;
  const poly = (list, attrs) => {
    const p = list.map(([x, y, z]) => iso(x, y, z)); pts = pts.concat(p);
    return `<polygon points="${p.map((q) => q.map(f1).join(',')).join(' ')}" ${attrs}/>`;
  };
  const api = {
    box(x, y, z, w, d, h, color, { ghost = false, opacity = 1, depth = null, cls = '' } = {}) {
      const a = (k) => (ghost
        ? 'fill="#fff" fill-opacity=".45" stroke="#A67A0C" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="4 4" stroke-linejoin="round"'
        : `fill="${shade(color, k)}" stroke="${shade(color, k)}" stroke-width=".6" stroke-linejoin="round"`);
      const s = poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], a(0.86))
        + poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], a(0.7))
        + poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], a(1.15));
      shapes.push({ k: depth === null ? (x + w / 2) + (y + d / 2) + (z + h / 2) * 1.01 : depth, o: order++, s: `<g${opacity < 1 ? ` opacity="${f1(opacity * 10) / 10}"` : ''}${cls ? ` class="${cls}"` : ''}>${s}</g>` });
      return api;
    },
    raw(x, y, z, svg, depth) { // svg drawn around the projected point
      const [px, py] = iso(x, y, z); pts.push([px - 14, py - 34], [px + 14, py + 4]);
      shapes.push({ k: depth, o: order++, s: `<g transform="translate(${f1(px)} ${f1(py)})">${svg}</g>` });
      return api;
    },
    svg(cls = '') {
      const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]); const m = 8;
      const x0 = Math.min(...xs) - m; const y0 = Math.min(...ys) - m;
      shapes.sort((a, b) => a.k - b.k || a.o - b.o);
      return `<svg class="${cls}" viewBox="${[x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0].map(f1).join(' ')}" aria-hidden="true" focusable="false" data-scene="${label}">${shapes.map((s) => s.s).join('')}</svg>`;
    },
  };
  return api;
}
const FLOOR = -1e6; // always painted first
const person = (color) => `<ellipse cx="0" cy="0" rx="10" ry="5" fill="#2A2A2A" fill-opacity=".14"/><path d="M-8 -1Q-9 -22 0 -22T8 -1Q0 4 -8 -1Z" fill="${color}"/><path d="M0 -22Q9 -22 8 -1Q5 1.500 0 1.500Z" fill="#2A2A2A" fill-opacity=".14"/><circle cx="0" cy="-28" r="8" fill="#FFDCD4"/><path d="M-8 -29a8 8 0 0 1 16 0q-8 -5 -16 0z" fill="#3A3A3A"/>`;

const PALE_TEAL = '#A9E3D0';
const ground = (name, w = 250, d = 170) => scene(name)
  .box(0, 0, -16, w, d, 16, HUE.teal, { depth: FLOOR })
  .box(10, 10, 0, w - 20, d - 20, 4, PALE_TEAL, { depth: FLOOR + 1 });

// Three paths of blocks, one colour per type, from the same person.
function home() {
  const s = ground('home', 260, 200);
  [[HUE.blue, 0], [HUE.yellow, 1], [HUE.coral, 2]].forEach(([color, lane]) => {
    for (let i = 0; i < 4; i++) s.box(26 + (3 - i) * 36, 24 + lane * 56, 4, 32, 38, 14 + i * (16 + lane * 5), color, { depth: 10 + lane * 100 + i * -1 });
  });
  return s.raw(214, 100, 4, person(HUE.blue), 900).svg('scene');
}

// Thoughts drifting off: the row starts solid and fades into ghost blocks.
function inattentive() {
  const s = ground('inattentive');
  for (let i = 0; i < 5; i++) s.box(148 - i * 32, 34, 4 + i * 19, 26, 26, 24, i % 2 ? '#B2C2F9' : HUE.blue, { ghost: i > 2, depth: 40 - i });
  for (let i = 0; i < 3; i++) s.box(60 + i * 40, 112, 4, 32, 32, 12, HUE.sand, { depth: 300 + i });
  return s.raw(196, 92, 4, person(HUE.blue), 900).svg('scene');
}

// No resting level: high and low blocks side by side, the person on top of one.
function hyperactive() {
  const s = ground('hyperactive');
  [34, 78, 22, 92, 48].forEach((h, i) => s.box(26 + i * 40, 58, 4, 34, 54, h, i % 2 ? HUE.coral : HUE.gold, { depth: 10 + i }));
  return s.raw(163, 85, 96, person(HUE.blue), 900).svg('scene');
}

// Both at once: drifting blocks behind, restless ones in front.
function combined() {
  const s = ground('combined');
  for (let i = 0; i < 4; i++) s.box(150 - i * 38, 26, 4 + i * 18, 26, 26, 24, HUE.blue, { ghost: i > 1, depth: 40 - i });
  [26, 56, 18, 44].forEach((h, i) => s.box(26 + i * 40, 98, 4, 34, 44, h, i % 2 ? HUE.coral : HUE.gold, { depth: 300 + i }));
  return s.raw(212, 82, 4, person(HUE.blue), 900).svg('scene');
}

// A desk with one open task and a stack of waiting ones.
function career() {
  const s = ground('career');
  s.box(60, 50, 4, 120, 70, 34, HUE.yellow, { depth: 20 }).box(84, 74, 38, 40, 28, 4, HUE.white, { depth: 30 });
  for (let i = 0; i < 4; i++) s.box(142 - (i % 2) * 3, 60, 38 + i * 11, 28, 34, 10, [HUE.blue, HUE.sand, HUE.coral, HUE.gold][i], { depth: 40 + i });
  return s.raw(120, 146, 4, person(HUE.blue), 900).svg('scene');
}

// The next four are the quiz's own section scenes.
const flag = '<path d="M0 0V-40" stroke="#3A3A3A" stroke-width="3" stroke-linecap="round"/><path d="M1.500 -40L26 -32L1.500 -23Z" fill="#FF9B85"/><path d="M1.500 -31.500L26 -32L1.500 -23Z" fill="#E8836C"/>';
function executive() {
  const s = scene('hero').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR }).box(14, 14, 0, 222, 142, 4, '#A9E3D0', { depth: FLOOR + 1 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s.box(112, 28 + c * 26, 4 + r * 15, 18, 24.500, 13.500, (r + c) % 2 ? HUE.yellow : HUE.gold, { depth: 200 + r * 5 + c });
  [0, 1, 2, 3].forEach((i) => s.box(30 + i * 2, 30 + i * 2, 4 + i * 24, 46 - i * 4, 46 - i * 4, 22, [HUE.blue, HUE.coral, HUE.yellow, HUE.white][i], { ghost: i === 3, depth: 50 + i }));
  [0, 1, 2, 3].forEach((i) => s.box(44 + i * 24, 124, 4, 20, 20, 8 + [6, 24, 12, 34][i], [HUE.coral, HUE.yellow, HUE.blue, HUE.coral][i], { depth: 400 + i }));
  s.raw(121, 40, 64, flag, 300);
  return s.raw(188, 76, 4, person('#8CA3F5'), 900).svg('scene');
}

const sprout = (k = 1) => `<g transform="scale(${k})"><path d="M0 0V-16" stroke="#2D9C8F" stroke-width="3" stroke-linecap="round"/><path d="M0 -10Q-13 -11 -13 -22Q-1 -22 0 -10Z" fill="#5EC8A8"/><path d="M0 -14Q13 -15 13 -27Q1 -27 0 -14Z" fill="#2D9C8F"/></g>`;
function growth() { // a climbing garden
  const s = scene('hero-growth').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR }).box(10, 10, 0, 230, 150, 4, '#A9E3D0', { depth: FLOOR + 1 });
  for (let i = 0; i < 5; i++) s.box(24 + i * 40, 34, 4, 38, 100, 12 + (4 - i) * 21, i % 2 ? HUE.yellow : HUE.gold, { depth: 10 + i });
  for (let i = 0; i < 5; i++) s.raw(43 + i * 40, 60, 16 + (4 - i) * 21, sprout(0.8 + (4 - i) * 0.28), 200 + i);
  return s.raw(222, 146, 4, person('#8CA3F5'), 900).svg('scene');
}

function relationships() { // two islands and the bridge between them
  const s = scene('hero-relationships');
  s.box(0, 0, -30, 96, 130, 30, HUE.teal, { depth: 1 }).box(8, 8, 0, 80, 114, 4, '#A9E3D0', { depth: 2 });
  for (let i = 0; i < 6; i++) s.box(97 + i * 15, 48, -2 + Math.sin(((i + 0.5) / 6) * Math.PI) * 10, 13.500, 36, 7, i % 2 ? HUE.yellow : HUE.gold, { ghost: i === 3, depth: 10 + i });
  s.box(188, 0, -30, 96, 130, 30, HUE.teal, { depth: 40 }).box(196, 8, 0, 80, 114, 4, '#A9E3D0', { depth: 41 });
  s.box(18, 16, 4, 36, 34, 32, HUE.yellow, { depth: 5 }).box(14, 12, 36, 44, 42, 8, HUE.coral, { depth: 6 });
  s.box(226, 14, 4, 36, 34, 32, HUE.white, { depth: 50 }).box(222, 10, 36, 44, 42, 8, HUE.blue, { depth: 51 });
  return s.raw(66, 84, 4, person('#8CA3F5'), 60).raw(216, 92, 4, person('#FF9B85'), 61).svg('scene');
}

function emotions() { // a calm shore and a feeling rolling in
  const s = scene('hero-emotions').box(0, 0, -16, 250, 170, 16, HUE.teal, { depth: FLOOR });
  for (let x = 0; x < 10; x++) for (let y = 0; y < 6; y++) {
    const w = Math.exp(-((x - 3.2) ** 2 + (y - 2) ** 2 * 0.7) / 5); const r = (Math.sin(x * 0.9 + y * 0.8) + 1) * 3;
    s.box(12 + x * 22.500, 14 + y * 24, 0, 21.500, 23, 8 + r + w * 92, w > 0.62 ? HUE.coral : w > 0.28 ? HUE.gold : w > 0.09 ? HUE.yellow : '#A9E3D0', { depth: (x + y) * 10 + x });
  }
  return s.raw(214, 96, 18, person('#8CA3F5'), 900).svg('scene');
}

export const SCENES = { home, inattentive, hyperactive, combined, career, executive, growth, relationships, emotions };
