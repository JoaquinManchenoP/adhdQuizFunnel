/* Sub quizzes: the building blocks their results pages share. */

export const list = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]);
export const lowerFirst = (t) => t[0].toLowerCase() + t.slice(1);

// Numbers the sources in the order they first appear on the page.
export function citer() {
  const order = [];
  const ref = (id) => { if (!order.includes(id)) order.push(id); const n = order.indexOf(id) + 1; return `<sup><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`; };
  return { ref, text: (t) => t.replace(/ ?\[(\w+)\]/g, (_, id) => ref(id)), order };
}

// `show` turns the stored strain into the number on the page.
export const meterWith = (colors, show = (p) => p) => (s) => `<div class="ex-meter" role="img" aria-label="Score ${show(s.pct)} out of 100"><span class="ex-meter-bar"><i style="width:${show(s.pct)}%;background:${colors[s.level]}"></i></span><strong>${show(s.pct)}</strong></div>`;

// Flat bars, most important first. rows = [{ s, name, note, href, text }].
// Each bar carries its own name and number, so nothing needs a legend.
export const bars = (rows, colors, show = (p) => p) => `<ol class="ex-rows">${rows.map(({ s, name, note, href, text: body, tag, face }) => `
        <li${face ? ' class="with-face"' : ''}>${face || ''}<div class="ex-row-head"><h3>${href ? `<a href="${href}">${name}</a>` : name}${tag ? ` <em>${tag}</em>` : ''}</h3><strong>${show(s.pct)}</strong></div>
          <span class="ex-row-bar" aria-hidden="true"><i style="width:${Math.max(show(s.pct), 1)}%;background:${colors[s.level]}"></i></span>${note ? `
          <small>${note}</small>` : ''}${body ? `<p>${body}</p>` : ''}</li>`).join('')}
      </ol>`;
// The first chart on every results page: the five parts, sorted, with links.
export const overviewChart = (title, hint, rows, colors, show) => `
      <figure class="ex-chart"><figcaption><strong>${title}</strong><span>${hint}</span></figcaption>${bars(rows, colors, show)}</figure>`;

// A results section: its place on the page, and its title for the sidebar.
export const section = (id, title, lead, body) => ({ id, title, html: `
    <section id="${id}"><h2>${title}</h2><p class="ex-level">${lead}</p>${body}
    </section>` });
export const text = (...paragraphs) => `<div class="ex-text">${paragraphs.filter(Boolean).map((p) => `<p>${p}</p>`).join('')}</div>`;

// What people say, and a fairer reading of it. Built from the statements the
// answers pointed to. Both halves are visible, so there is nothing to tap.
export function cards(signs, { heading, lead, intro, none, front }) {
  if (!signs.length) return section('signs', heading, 'Nothing stood out strongly here.', text(none));
  return section('signs', heading, lead, `
      ${text(intro)}
      <ul class="ex-cards">${signs.map((q) => `
        <li class="ex-card"><h3><small>${front}</small>${q.called}</h3><p>${q.insight}</p></li>`).join('')}
      </ul>`);
}

// One skill: level line, meter, drawing, reading, research, what’s easy to
// miss, and what to try. `extra` goes in just before the tips.
export function skillSection(s, k, { c, meter, scene, extra = '' }) {
  return section(s.key, k.heading, k.lines[s.level], `${meter(s)}
      <div class="ex-split"><figure class="ex-scene-box">${scene(s)}<figcaption>${k.visual}</figcaption></figure>
        ${text(k.levels[s.level])}</div>
      ${text(c.text(k.body))}
      ${k.stat ? `<aside class="ex-stat"><strong>${k.stat.value}</strong><p>${k.stat.text}${c.ref(k.stat.ref)}</p></aside>` : ''}
      ${s.level === 'low' ? '' : `<h3>What’s easy to miss</h3>${text(k.unseen)}`}
      ${extra}${thingsToTry(k)}`);
}

// The sixth group of statements: what it costs to cover for the other five.
export const hiddenSection = (h, k, c, figure) => section('hidden', k.heading, k.lines[h.level], `${figure}
      ${text(k.levels[h.level], c.text(k.body), h.level === 'low' ? '' : k.unseen)}
      ${thingsToTry(k)}`);

const thingsToTry = (k) => `<h3>Things to try now</h3><ul class="ex-tips">${k.tips.map((t) => `<li>${t}</li>`).join('')}</ul>`;

// What a life area’s score means, and the statement that costs most there.
// signOf names that statement’s skill.
export const areaText = (a, areas, { low, lead = 'The most strain here comes from', signOf }) => `${a.level === 'low' ? low : areas[a.key].text}${a.top && a.level !== 'low' ? ` <span class="ex-from">${lead} ${signOf(a.top.skill)}.</span>` : ''}`;

// A wide picture with a label on its upper and lower half.
export const splitPicture = (picture, above, below, caption) => `
      <figure class="ex-wide"><div class="ex-wide-in">${picture}<span class="up" aria-hidden="true">${above}</span><span class="down" aria-hidden="true">${below}</span></div><figcaption>${caption}</figcaption></figure>`;

// engine.js wires up #exCopy (copies #exPlan) and #exRetake.
export const copyButton = (label) => `<button type="button" class="ex-btn quiet" id="exCopy" aria-live="polite">${label}</button>`;
export const planBox = (title, plan) => `<div class="ex-plan"><small>${title}</small><p id="exPlan">${plan}</p>${copyButton('Copy my plan')}</div>`;
export const endButtons = (backHref) => `<div class="ex-actions"><a class="ex-btn" href="${backHref()}">Back to my full report</a><button type="button" class="ex-btn quiet" id="exRetake">Retake the quiz</button></div>`;
