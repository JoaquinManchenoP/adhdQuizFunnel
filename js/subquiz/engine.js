/* ============================================================
   Shared page controller for the sub quizzes. Two views on one page: the
   test (all statements in one scroll) and the results (?view=results).
   Each quiz passes its own content, drawings and result sections to
   runQuiz(). Separate from the main quiz: nothing here reads or changes
   that quiz's state. Answers stay in this browser.

   A quiz is:
   - meta: its entry in registry.js; data: its data-*.js file
   - sub, intro: copy above the statements; hero(): the header drawing
   - sections(r, { c, backHref }): the result sections in page order, each
     made with section() in ui.js. r = scores, c = numbers the sources
   - optional: mount(root, r) starts its charts and may return a clean-up;
     observe = extra selectors that animate when they come into view
   ============================================================ */

import { quizStore, scoreQuiz } from './scoring.js';
import { citer } from './ui.js';

const app = document.getElementById('app');
const params = () => new URLSearchParams(location.search);
// Stored value 0..6 (0 = fits best, see scoring.js). Shown the other way round,
// so the row fills up the more a statement fits.
const SCALE = ['Exactly like me', 'Mostly like me', 'A bit like me', 'Somewhere in between', 'Not much like me', 'Mostly not like me', 'Not like me at all'];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollTo = (el, block = 'center') => el && el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block });

export function runQuiz(Q) {
  const { title: TITLE, page: PAGE, anchor: ANCHOR } = Q.meta;
  const { QUESTIONS, SOURCES } = Q.data;
  const { emptyAnswers, loadDraft, saveDraft, clearDraft, loadResult, saveResult } = quizStore(Q.meta);
  let answers = emptyAnswers();
  let memoryResult = null; // used only if this browser blocks storage
  let cleanup = () => {};

  function url(view) {
    const p = new URLSearchParams();
    if (view) p.set('view', view);
    if (params().get('r')) p.set('r', params().get('r'));
    const q = p.toString();
    return `${PAGE}${q ? `?${q}` : ''}`;
  }
  function backHref() {
    const r = params().get('r');
    return `index.html${r ? `?r=${encodeURIComponent(r)}` : ''}#${ANCHOR}`;
  }
  function go(view) { history.pushState(null, '', url(view)); render(); }

  const wave = '<svg class="ex-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0,50 C260,115 460,5 720,45 C980,85 1180,10 1440,55 L1440,120 L0,120 Z" fill="#fff"/></svg>';
  function header(sub, faded) {
    return `
      <header class="ex-hero${faded ? ' faded' : ''}">
        <div class="ex-wrap ex-hero-in">
          <div class="ex-hero-text">
            <a class="ex-back" href="${backHref()}"><span aria-hidden="true">←</span> Go back</a>
            <h1>${TITLE}</h1><p>${sub}</p>
          </div>
          <div class="ex-hero-art">${Q.hero()}</div>
        </div>${wave}
      </header>`;
  }

  /* ---------------- Test ---------------- */
  function question(q, i) {
    return `
      <fieldset class="ex-q" id="q${i}">
        <legend><span>${q.text}</span></legend>
        <div class="ex-answer">
          <div class="ex-bricks">${SCALE.map((l, v) => `
            <label class="ex-brick"><input type="radio" name="q${i}" value="${v}" aria-label="${l}"${answers[i] === v ? ' checked' : ''}><i title="${l}"></i></label>`).reverse().join('')}
          </div>
          <div class="ex-ends" aria-hidden="true"><span>Not like me</span><b class="ex-pick">${answers[i] === null ? '' : SCALE[answers[i]]}</b><span>Exactly like me</span></div>
          <p class="ex-missed" hidden>Please choose an answer here.</p>
        </div>
      </fieldset>`;
  }
  function renderTest() {
    answers = loadDraft();
    const done = loadResult() || memoryResult;
    app.innerHTML = `
      ${header(Q.sub)}
      <main class="ex-wrap ex-test">
        ${done ? `<section class="ex-done"><div><strong class="ex-done-tag">✓ Completed</strong><h2>You've already completed this test.</h2><p>See your previous results, or answer again below.</p></div><button type="button" class="ex-btn" id="exView">View results</button></section>` : ''}
        <div class="ex-intro ex-text">
          ${Q.intro}
        </div>
        <form id="exForm" novalidate>
          <div class="ex-progress"><div class="ex-progress-track"><i id="exBar"></i></div><span id="exCount" aria-live="off"></span></div>
          ${QUESTIONS.map(question).join('')}
          <div class="ex-submit"><button type="submit" class="ex-btn big">See my results <span aria-hidden="true">→</span></button>
            <p id="exLeft" role="status"></p><p class="ex-small">Your answers stay in this browser. We don't send or store them anywhere else. This is a self-reflection tool, not a diagnosis.</p></div>
        </form>
      </main>`;

    const form = document.getElementById('exForm');
    const left = () => answers.filter((a) => a === null).length;
    const progress = () => {
      const n = QUESTIONS.length - left();
      document.getElementById('exBar').style.width = `${(n / QUESTIONS.length) * 100}%`;
      document.getElementById('exCount').textContent = `${n} of ${QUESTIONS.length}`;
    };
    progress();
    // Move on by itself only for taps and clicks: with the keyboard, arrow
    // keys change the answer, so the page must stay still.
    let pointer = false; let timer;
    form.addEventListener('pointerdown', () => { pointer = true; });
    form.addEventListener('keydown', () => { pointer = false; });
    form.addEventListener('change', (e) => {
      const i = Number(e.target.name.slice(1)); const first = answers[i] === null;
      answers[i] = Number(e.target.value); saveDraft(answers); progress();
      const box = document.getElementById(`q${i}`);
      box.querySelector('.ex-pick').textContent = SCALE[answers[i]];
      box.classList.remove('missed'); box.querySelector('.ex-missed').hidden = true;
      if (!left()) document.getElementById('exLeft').textContent = '';
      clearTimeout(timer);
      if (pointer && first) timer = setTimeout(() => scrollTo(document.getElementById(`q${i + 1}`) || form.querySelector('.ex-submit')), 260);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault(); clearTimeout(timer);
      if (left()) {
        answers.forEach((a, i) => { const b = document.getElementById(`q${i}`); b.classList.toggle('missed', a === null); b.querySelector('.ex-missed').hidden = a !== null; });
        document.getElementById('exLeft').textContent = left() === 1 ? 'One statement still needs an answer.' : `${left()} statements still need an answer.`;
        const box = document.getElementById(`q${answers.indexOf(null)}`);
        scrollTo(box); box.querySelector('input').focus({ preventScroll: true });
        return;
      }
      memoryResult = { answers: [...answers] };
      saveResult(answers); clearDraft(); go('results');
    });
    const view = document.getElementById('exView');
    if (view) view.addEventListener('click', () => go('results'));
  }

  /* ---------------- Results ---------------- */
  function renderResults(saved) {
    const r = scoreQuiz(Q.data, saved.answers); const c = citer();
    // Built in page order, so the source numbers run in order too.
    const parts = Q.sections(r, { c, backHref });
    const body = parts.map((p) => p.html).join('');
    const toc = [...parts, { id: 'sources', title: 'Sources' }];
    const links = toc.map((p) => `<li><a href="#${p.id}">${p.title}</a></li>`).join('');
    app.innerHTML = `
      ${header('Your Test Results', true)}
      <div class="ex-wrap ex-layout">
        <details class="ex-toc-m"><summary>On this page</summary><ul>${links}</ul></details>
        <main class="ex-main">${body}
          <section id="sources"><h2>Sources</h2><div class="ex-text"><p>The questions and scores are our own. They are for self-reflection, not a validated clinical scale, and they can't diagnose ADHD. The research comes from these publications:</p></div>
            <ol class="ex-sources">${c.order.map((id, i) => `<li id="source-${i + 1}">${SOURCES[id].cite} <a href="${SOURCES[id].url}" target="_blank" rel="noopener">View source</a></li>`).join('')}</ol></section>
        </main>
        <nav class="ex-toc" aria-label="On this page"><strong>On this page</strong><ul>${links}</ul></nav>
      </div>`;

    const unmount = Q.mount && Q.mount(app, r); // may return its own clean-up
    app.querySelectorAll('.ex-card').forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(on));
      b.querySelector('.front').setAttribute('aria-hidden', String(on)); b.querySelector('.back').setAttribute('aria-hidden', String(!on));
    }));
    document.getElementById('exCopy').addEventListener('click', async (e) => {
      const b = e.currentTarget; b.dataset.label = b.dataset.label || b.textContent;
      try { await navigator.clipboard.writeText(document.getElementById('exPlan').textContent); b.textContent = 'Copied!'; } catch (err) { b.textContent = "Couldn't copy"; }
      setTimeout(() => { b.textContent = b.dataset.label; }, 2000);
    });
    document.getElementById('exRetake').addEventListener('click', () => { clearDraft(); go(''); });
    app.querySelectorAll('.ex-toc-m a').forEach((a) => a.addEventListener('click', () => { app.querySelector('.ex-toc-m').open = false; }));

    // Current section in the sidebar + the grow-in when a chart comes into view.
    const sections = toc.map((p) => document.getElementById(p.id));
    const spy = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const cur = atEnd ? sections[sections.length - 1] : [...sections].reverse().find((s) => s.getBoundingClientRect().top < innerHeight * 0.35) || sections[0];
      app.querySelectorAll('.ex-toc a').forEach((a) => { const on = a.hash === `#${cur.id}`; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', spy, { passive: true }); spy();
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    app.querySelectorAll(['.ex-stage,.ex-bar3d,.ex-scene-box,.ex-ice-box', Q.observe].filter(Boolean).join(',')).forEach((el) => io.observe(el));
    cleanup = () => { removeEventListener('scroll', spy); io.disconnect(); if (unmount) unmount(); };
  }

  /* ---------------- Start ---------------- */
  let shown = null;
  function render() {
    cleanup(); cleanup = () => {};
    const saved = loadResult() || memoryResult;
    const results = params().get('view') === 'results' && saved;
    document.title = results ? `Your results: ${TITLE}` : TITLE;
    if (results) renderResults(saved); else renderTest();
    shown = location.search;
    if (!location.hash) window.scrollTo(0, 0);
  }
  // Also fires for in-page #links, which must not rebuild the page.
  addEventListener('popstate', () => { if (location.search !== shown) render(); });
  render();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
}
