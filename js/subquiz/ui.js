/* Sub quizzes: the building blocks their results pages share. */

export const LEVEL_WORD = { low: 'small', moderate: 'moderate', high: 'big' };
export const list = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]);
export const lowerFirst = (t) => t[0].toLowerCase() + t.slice(1);
export const cap = (t) => t[0].toUpperCase() + t.slice(1);

// Numbers the sources in the order they first appear on the page.
export function citer() {
  const order = [];
  const ref = (id) => { if (!order.includes(id)) order.push(id); const n = order.indexOf(id) + 1; return `<sup><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`; };
  return { ref, text: (t) => t.replace(/ ?\[(\w+)\]/g, (_, id) => ref(id)), order };
}

// `show` turns the stored strain into the number on the page.
export const meterWith = (colors, show = (p) => p) => (s) => `<div class="ex-meter" role="img" aria-label="Score ${show(s.pct)} out of 100"><span class="ex-meter-bar"><i style="width:${show(s.pct)}%;background:${colors[s.level]}"></i><b style="left:40%"></b><b style="left:60%"></b></span><strong>${show(s.pct)}</strong></div>`;

// The numbered list next to a rotatable chart.
export const chartKey = (skills, copy, colors, note, show = (p) => p) => `<ol class="ex-key">${skills.map((s, i) => `<li data-key="${s.key}"><a href="#${s.key}"><i style="background:${colors[s.level]}">${i + 1}</i><span><b>${copy[s.key].heading}</b><small>${note(s)}</small></span><strong>${show(s.pct)}</strong></a></li>`).join('')}</ol>`;

// A results section: its place on the page, and its title for the sidebar.
export const section = (id, title, lead, body) => ({ id, title, html: `
    <section id="${id}"><h2>${title}</h2><p class="ex-level">${lead}</p>${body}
    </section>` });
export const text = (...paragraphs) => `<div class="ex-text">${paragraphs.filter(Boolean).map((p) => `<p>${p}</p>`).join('')}</div>`;

// Turn-over cards built from the statements the answers pointed to.
export function cards(signs, { heading, lead, intro, none, front, back }) {
  if (!signs.length) return section('signs', heading, 'Nothing stood out strongly here.', text(none));
  return section('signs', heading, lead, `
      ${text(intro)}
      <div class="ex-cards">${signs.map((q) => `
        <button type="button" class="ex-card" aria-expanded="false"><span class="ex-card-in">
          <span class="ex-face front"><small>${front}</small><b>${q.called}</b><em>Turn over <span aria-hidden="true">↻</span></em></span>
          <span class="ex-face back" aria-hidden="true"><small>${back(q)}</small><span>${q.insight}</span></span>
        </span></button>`).join('')}</div>`);
}

// One skill: level line, meter, drawing, reading, research, what's easy to
// miss, and what to try. `extra` goes in just before the tips.
export function skillSection(s, k, { c, meter, scene, line = k.lines[s.level], extra = '' }) {
  return section(s.key, k.heading, line, `${meter(s)}
      <div class="ex-split"><figure class="ex-scene-box">${scene(s.key, s.pct)}<figcaption>${k.visual}</figcaption></figure>
        ${text(k.levels[s.level])}</div>
      ${text(c.text(k.body))}
      <aside class="ex-stat"><strong>${k.stat.value}</strong><p>${k.stat.text}${c.ref(k.stat.ref)}</p></aside>
      ${s.level === 'low' ? '' : `<h3>What's easy to miss</h3>${text(k.unseen)}`}
      ${extra}${thingsToTry(k)}`);
}

// The sixth group of statements: what it costs to cover for the other five.
export const hiddenSection = (h, k, c, figure) => section('hidden', k.heading, k.lines[h.level], `${figure}
      ${text(k.levels[h.level], c.text(k.body), k.unseen)}
      ${thingsToTry(k)}`);

const thingsToTry = (k) => `<h3>Things to Try Now</h3>${text(k.lead)}<ul class="ex-tips">${k.tips.map((t) => `<li>${t}</li>`).join('')}</ul>`;

// What a life area's score means, and the statement that costs most there.
// signOf names that statement's skill.
export const areaText = (a, areas, { low, lead = 'Your strongest sign here', signOf }) => `${a.level === 'low' ? low : areas[a.key].text}${a.top ? ` <span class="ex-from">${lead}: ${signOf(a.top.skill)}.</span>` : ''}`;

// The main chart: the drawing on the left, its numbered list on the right.
export const chart = (title, hint, stage, key) => `
      <figure class="ex-chart">
        <figcaption><strong>${title}</strong><span>${hint}</span></figcaption>
        <div class="ex-chart-grid"><div>${stage}</div>${key}</div>
      </figure>`;

// Two groups of 100 squares side by side. groups = [[percent, label], ...]
const people = (n) => `<span class="ex-people" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
export const comparison = (caption, groups, note) => `
      <figure class="ex-trial"><figcaption>${caption}</figcaption>
        <div class="ex-trial-grid">${groups.map(([n, label]) => `<div>${people(n)}<p><strong>${n}%</strong> ${label}</p></div>`).join('')}</div>
        <small>Each square is 1% of a group. ${note}</small></figure>`;

// engine.js wires up #exCopy (copies #exPlan) and #exRetake.
export const copyButton = (label) => `<button type="button" class="ex-btn quiet" id="exCopy" aria-live="polite">${label}</button>`;
export const planBox = (title, plan) => `<div class="ex-plan"><small>${title}</small><p id="exPlan">${plan}</p>${copyButton('Copy my plan')}</div>`;
export const endButtons = (backHref) => `<div class="ex-actions"><a class="ex-btn" href="${backHref()}">Back to my full report</a><button type="button" class="ex-btn quiet" id="exRetake">Retake the test</button></div>`;
