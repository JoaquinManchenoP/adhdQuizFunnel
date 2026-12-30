/* The charts that belong to one sub quiz only. Flat, still, and labelled in
   place. The shared bar chart is bars() in ui.js. */

import { LEVEL_COLOR } from './art.js';

const INK = '#3A2C33';
const D = '#2D9C8F';
// A line with an ink outline, like the drawings.
const tube = (d, w, c) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 5}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;

/* ---------------- Growth: the same plant with deeper or shallower roots ---------------- */
export const roots = (areas, names, strength) => `
      <figure class="gr-roots"><ul>${areas.map((a) => {
    const n = strength(a.pct); const g = 66; const d = 26 + n * 1.3; const c = LEVEL_COLOR[a.level];
    const side = (dx, k) => `M60 ${g + 2}C${60 + dx * 0.3} ${g + d * k * 0.4} ${60 + dx} ${g + d * k * 0.45} ${60 + dx} ${g + d * k}`;
    return `<li><svg viewBox="0 0 120 236" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${[-16 - n * 0.2, 16 + n * 0.2].map((dx) => tube(side(dx, 0.62), 5, c)).join('')}${tube(`M60 ${g}C57 ${g + d * 0.4} 63 ${g + d * 0.7} 60 ${g + d}`, 8, c)}${tube(`M60 ${g}C62 52 60 44 60 34`, 5, D)}</g><path d="M60 38C52 20 36 14 22 18C24 32 42 42 60 38ZM60 38C68 20 84 14 98 18C96 32 78 42 60 38Z" fill="#7FCDB5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></svg><strong>${n}</strong><span>${names[a.key].name}</span></li>`;
  }).join('')}</ul></figure>`;

// How long a habit takes, on one scale (Singh et al. 2024).
const HABIT = [['What people often say', '21 days', 21, '#D5DAE6'], ['The person in the middle', '59 to 66 days', 66, '#7FCDB5'], ['The slowest person', '335 days', 335, '#F5C22E']];
export const habitTime = () => `<ul class="ex-rows plain">${HABIT.map(([l, v, n, c]) => `<li><div class="ex-row-head"><span>${l}</span><strong>${v}</strong></div><span class="ex-row-bar" aria-hidden="true"><i style="width:${(n / 335) * 100}%;background:${c}"></i></span></li>`).join('')}</ul>`;

/* ---------------- Emotions ---------------- */
// One feeling from start to end, drawn from three scores.
export function wave({ spark, volume, settle }) {
  const base = 250; const start = 70;
  const curve = (sp, vo, se) => {
    const rise = 150 - sp * 1.25; const top = 60 + vo * 1.5; const tau = 26 + se * 2.6; const peak = start + rise; const pts = [];
    for (let x = 20; x <= 630; x += 5) { const k = (x - start) / rise; const v = x < start ? 0 : x < peak ? k * k * (3 - 2 * k) : Math.exp(-((x - peak) ** 1.25) / (tau * 3.4)); pts.push(`${x},${(base - v * top).toFixed(1)}`); }
    return `M${pts.join('L')}`;
  };
  const you = curve(spark, volume, settle);
  return `
    <svg class="em-wave" viewBox="0 0 650 262" aria-hidden="true" focusable="false">
      <path d="${you}L630,${base}Z" fill="#FFDC73"/><path d="${curve(20, 20, 20)}" fill="none" stroke="${D}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>
      <path d="M14 ${base}H636" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="${you}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>
    <div class="em-wave-ends" aria-hidden="true"><span>It happens</span><span>Later that day</span></div>`;
}
export const thermometers = (areas, names) => `
      <figure class="em-thermos"><ul>${areas.map((a) => {
    const h = 6 + a.pct * 1.4; const c = LEVEL_COLOR[a.level];
    return `<li><strong>${a.pct}</strong><svg viewBox="0 0 60 214" aria-hidden="true" focusable="false"><path d="M19 158V18Q19 7 30 7T41 18V158A25 25 0 1 1 19 158Z" fill="#FFFDF8"/><clipPath id="th-${a.key}"><path d="M19 158V18Q19 7 30 7T41 18V158A25 25 0 1 1 19 158Z"/></clipPath><rect x="0" y="${(162 - h).toFixed(1)}" width="60" height="${(52 + h).toFixed(1)}" fill="${c}" clip-path="url(#th-${a.key})"/><path d="M19 158V18Q19 7 30 7T41 18V158A25 25 0 1 1 19 158Z" fill="none" stroke="${INK}" stroke-width="4.5"/></svg><span>${names[a.key].name}</span></li>`;
  }).join('')}</ul></figure>`;

// Average effects from Webb et al. 2012: 0.45, 0.36, 0.27, -0.04, -0.12.
const WORKS = [['Taking someone else’s point of view', 100, 'Helped most'], ['Seeing the situation differently', 80, 'Helped'], ['Turning to something else for a while', 60, 'Helped a bit'], ['Trying not to feel it', 0, 'Didn’t help'], ['Trying not to think about it', 0, 'Didn’t help']];
export const whatWorks = () => `<ul class="ex-rows plain">${WORKS.map(([l, w, v]) => `<li><div class="ex-row-head"><span>${l}</span><strong>${v}</strong></div><span class="ex-row-bar" aria-hidden="true"><i style="width:${w}%;background:#7FCDB5"></i></span></li>`).join('')}</ul>`;
