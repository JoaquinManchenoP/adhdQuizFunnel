/* Drawing helpers shared by every sub quiz: small isometric scenes built from
   boxes, and the colors that go with a score. The drawings are aria-hidden;
   the numbers they show are also in text next to them. */

const COS = Math.cos(Math.PI / 6);
const iso = (x, y, z) => [(x - y) * COS, (x + y) / 2 - z];
export const f1 = (n) => Math.round(n * 10) / 10;
export function shade(hex, k) { // k < 1 darker, > 1 towards white
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${c.map((v) => Math.round(k <= 1 ? v * k : v + (255 - v) * (k - 1))).join(',')})`;
}
export const HUE = { yellow: '#FFD559', gold: '#F5C22E', coral: '#FF9B85', teal: '#5EC8A8', deep: '#2D9C8F', blue: '#8CA3F5', white: '#FFFFFF', sand: '#FFF1C6', ink: '#3A3A3A' };

// Collects shapes, sorts them back to front, and sizes the viewBox to fit.
export function scene(label) {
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
export const FLOOR = -1e6; // always painted first
export const person = (color) => `<ellipse cx="0" cy="0" rx="10" ry="5" fill="#2A2A2A" fill-opacity=".14"/><path d="M-8 -1Q-9 -22 0 -22T8 -1Q0 4 -8 -1Z" fill="${color}"/><path d="M0 -22Q9 -22 8 -1Q5 1.500 0 1.500Z" fill="#2A2A2A" fill-opacity=".14"/><circle cx="0" cy="-28" r="8" fill="#FFDCD4"/><path d="M-8 -29a8 8 0 0 1 16 0q-8 -5 -16 0z" fill="#3A3A3A"/>`;

// Pale yellow -> gold -> coral, getting darker with strain, so color repeats
// a height rather than adding a meaning of its own.
export const LEVEL_COLOR = { low: '#FEDD77', moderate: '#F5C22E', high: '#FF9B85' };
