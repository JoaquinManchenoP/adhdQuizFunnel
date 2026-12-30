/* ============================================================
   Windows and sidebar links for the sub quizzes on the results page. Each
   window sits directly under the section it belongs to, or at the end of it
   (Relationships, Emotions, Executive Dysfunction). template.js calls renderQuizEntry() or
   quizWindow(), and renderQuizLinks(). The styles are injected here.
   ============================================================ */

import { QUIZZES } from './registry.js';
import { quizStore } from './scoring.js';
import { hero } from './art.js';
import { currentUrlResultId, logResultEvent } from '../screens/results/storage.js';

const ENTRIES = {
  growth: {
    scene: hero('growth'), link: 'Growth quiz', event: 'growth_check_entry_clicked',
    heading: 'What keeps stopping you?',
    text: 'looks at five things that help you move forward, where in your life they come easiest, and the goals you may have given up on.',
  },
  relationships: {
    scene: hero('relationships'), link: 'Relationship quiz', event: 'relationship_check_entry_clicked',
    heading: 'Do people know how much you care?',
    text: 'looks at how you listen, stay in touch, keep promises, share the work and disagree, and who may be feeling it most.',
  },
  emotions: {
    scene: hero('emotions'), link: 'Emotions quiz', event: 'emotion_check_entry_clicked',
    heading: 'How hard do small things hit you?',
    text: 'shows how fast your feelings start, how big they get, how long they stay and what sets them off.',
  },
  executive: {
    scene: hero('executive'), link: 'Executive function quiz', event: 'exec_check_entry_clicked',
    heading: 'Which everyday skills cost you most?',
    text: 'looks at five everyday skills, such as getting started and keeping track of time, and shows where in your life they get in the way.',
  },
};

const CSS = `
/* One size for every window of this kind (quizzes, guides, profile): --window
   is the height, --art the picture’s. It can only grow if text needs it. */
.rp-exec-check { --window: 600px; --art: 190px; position: relative; overflow: hidden; display: grid; gap: 20px; align-items: center; padding: 24px; border-radius: 18px; min-height: var(--window); box-sizing: border-box; align-content: center; background: linear-gradient(180deg, var(--marigold-50), var(--white) 70%); border-top: 5px solid var(--accent-alt-deep); box-shadow: 0 18px 50px rgba(0,0,0,.13), 0 2px 8px rgba(0,0,0,.05); scroll-margin-top: 80px; cursor: pointer; transition: transform .2s, box-shadow .2s; }
.rp-exec-check:hover { transform: translateY(-3px); box-shadow: 0 24px 60px rgba(0,0,0,.17), 0 2px 8px rgba(0,0,0,.05); }
.rp-exec-check-art { height: var(--art); }
.rp-exec-check-art > img { display: block; width: 100%; height: 100%; max-width: 320px; margin: 0 auto; object-fit: contain; }
.rp-exec-check-tag { display: inline-block; padding: 6px 14px; border-radius: 999px; background: var(--chip-yellow); color: var(--marigold-800); font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; }
.rp-exec-check h3 { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 27px; line-height: 1.15; color: var(--ink); margin: 12px 0 8px; }
.rp-exec-check p { font-size: 16px; line-height: 1.5; color: var(--rp-text); margin: 0 0 18px; }
.rp-exec-check-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.rp-exec-check .btn { width: auto; padding: 0 18px; border-radius: 999px; text-decoration: none; }
/* The main button covers the whole window, so clicking anywhere on it works.
   No press animation here: a transform would shrink that area mid-click. */
.rp-exec-check .btn.primary::after { content: ''; position: absolute; inset: 0; }
.rp-exec-check .btn.primary:active { transform: none; }
.rp-exec-check .btn.quiet { position: relative; z-index: 1; background: var(--white); color: var(--ink); border: 1px solid #D9D9D2; }
@media (max-width: 350px) { .rp-exec-check { --window: 632px; } }
@media (min-width: 720px) {
  .rp-exec-check { --window: 332px; --art: 240px; grid-template-columns: 1.7fr 1fr; padding: 24px 32px; gap: 28px; }
  .rp-exec-check-art { order: 1; }
  .rp-exec-check .btn { padding: 0 20px; }
}
@media (min-width: 1300px) {
  .rp-exec-check { grid-template-columns: 1.35fr 1fr; padding: 24px 36px; }
  .rp-exec-check h3 { font-size: 34px; }
  .rp-exec-check p { font-size: 17px; }
  .rp-exec-check .btn { padding: 0 28px; }
  .rp-exec-check .btn.primary { padding: 0 38px; }
}
@media (prefers-reduced-motion: reduce) { .rp-exec-check { transition: none; } .rp-exec-check:hover { transform: none; } }
/* Sidebar links to the windows. Hidden on pages that don’t have the window. */
.rp-exec-check-link { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 18px; padding: 11px 14px; border-radius: 12px; background: var(--accent); color: var(--ink) !important; font-weight: 700; font-size: 14px; line-height: 1.3; text-decoration: none; }
.rp-exec-check-link:hover { background: var(--accent-alt-deep); }
.rp-exec-check-link:has(+ .rp-exec-check-link) { margin-bottom: 8px; }
.rp-toc-mobile .rp-exec-check-link { margin: 0 0 8px; }
.rp-toc-mobile ul + .rp-exec-check-link { margin-top: 14px; }
${Object.entries(QUIZZES).map(([, q]) => `.rp-root:not(:has(#${q.anchor})) .rp-exec-check-link[href="#${q.anchor}"]`).join(', ')} { display: none; }
`;

function injectStyles() {
  if (document.getElementById('rp-exec-check-styles')) return;
  const tag = document.createElement('style');
  tag.id = 'rp-exec-check-styles'; tag.textContent = CSS;
  document.head.appendChild(tag);
}

// One link per quiz, in page order. A tap in the mobile menu also closes it.
export function renderQuizLinks() {
  injectStyles();
  return Object.entries(QUIZZES).map(([key, q]) => `<a class="rp-exec-check-link" href="#${q.anchor}" onclick="const d = this.closest('details'); if (d) d.open = false;">${ENTRIES[key].link} <span aria-hidden="true">→</span></a>`).join('');
}

// The window on its own, for use inside a section.
export function quizWindow(key) {
  injectStyles();
  const meta = QUIZZES[key]; const E = ENTRIES[key];
  const done = !!quizStore(meta).loadResult();
  // A saved-result link (?r=<id>) is carried along so "Go back" can return to it.
  const r = currentUrlResultId();
  const href = (view) => `${meta.page}${[view && 'view=results', r && `r=${encodeURIComponent(r)}`].filter(Boolean).reduce((s, p, i) => s + (i ? '&amp;' : '?') + p, '')}`;
  const click = (what) => `onclick="window.rpQuizEntryClick('${key}','${what}')"`;
  return `
        <div class="rp-exec-check" id="${meta.anchor}">
          <div class="rp-exec-check-art">${E.scene()}</div>
          <div>
            <span class="rp-exec-check-tag">${done ? '✓ Completed' : 'Free quiz'}</span>
            <h3>${done ? `Your ${meta.title}` : E.heading}</h3>
            <p>${done
    ? "You’ve already done this one. Look at your results, or take it again if things have changed."
    : `The ${meta.title} ${E.text}`}</p>
            <div class="rp-exec-check-btns">${done
    ? `<a class="btn primary" href="${href(true)}" ${click('results')}>View results</a><a class="btn quiet" href="${href(false)}" ${click('retake')}>Retake the quiz</a>`
    : `<a class="btn primary" href="${href(false)}" ${click('start')}>Start the quiz&nbsp;<span aria-hidden="true">→</span></a>`}</div>
          </div>
        </div>`;
}
// The window in a white band of its own, under a section.
export function renderQuizEntry(key) {
  return `
    <section class="rp-band rp-band-a">
      <div class="rp-band-inner">${quizWindow(key)}
      </div>
    </section>`;
}

window.rpQuizEntryClick = (key, action) => logResultEvent(ENTRIES[key].event, { action });

// "Go back" on a sub quiz links to its window. The results page is rendered
// by script, so wait for the window and then scroll to it.
const target = Object.values(QUIZZES).map((q) => q.anchor).find((a) => location.hash === `#${a}`);
if (target) {
  const until = Date.now() + 4000;
  const seek = () => {
    const el = document.getElementById(target);
    if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 60);
    else if (Date.now() < until) setTimeout(seek, 50);
  };
  seek();
}
