/* ============================================================
   Results page: the in-depth report. Works for any type: everything that
   differs per type comes from its data file (results/data/*.js).

   Order: hero, Introduction, Character Traits, Career, Growth, Relationships,
   Emotions, Executive Dysfunction, everyday toolkit, closing offer. The four sub quiz windows in
   between come from js/subquiz/entry.js.
   ============================================================ */

import { PRICES, UNLOCK_LABEL, DISCLAIMER, BAR_COLORS, BAR_CHIP_COLORS } from './config.js';
import { getOrCreateResultId, saveResultSnapshot, logResultEvent } from './storage.js';
import { injectResultsStyles } from './styles.js';
import { guideWindow } from './guideWindow.js';
import { ownsProduct, ownsAnyProduct, isLocalDev, getDevOverride, setDevOverride } from './unlocks.js';
import { TRAIT_READINGS, TRAIT_ICONS, traitLevel, TRAIT_LEVEL_LABELS } from './data/traitReadings.js';
import { quizWindow, renderQuizLinks } from '../../subquiz/entry.js';
import { escapeHtml, setNoIndex } from '../../utils.js';

const paragraphs = (list) => list.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

// The five scored patterns (state.js) under the names this page uses, in the
// order of its bars.
const AREA_LABELS = { impulsivity: 'Attention Regulation', overload: 'Working Memory', paralysis: 'Task Initiation', time: 'Time Perception', emotion: 'Mental Energy' };
const AREA_ORDER = ['impulsivity', 'overload', 'paralysis', 'time', 'emotion'];

// The numbered sections, in page order. `band` picks the background (a / b).
// What unlocks a section is the personal profile, except the Introduction.
const PROFILE = 'personal_profile';
const SECTIONS = [
  { id: 'areas', band: 'b', tocLabel: 'Your career', label: 'Section Two', heading: 'Your Career' },
  { id: 'growth', band: 'a', tocLabel: 'Growth', label: 'Section Three', heading: 'Growth' },
  { id: 'relationships', band: 'b', tocLabel: 'Relationships', label: 'Section Four', heading: 'Your Relationships' },
  { id: 'emotions', band: 'a', tocLabel: 'Emotions', label: 'Section Five', heading: 'Emotional Regulation' },
  { id: 'executive', band: 'b', tocLabel: 'Executive Function', label: 'Section Six', heading: 'Executive Dysfunction' },
];
const sectionDef = (id) => SECTIONS.find((s) => s.id === id);

// Full-width image placeholder: used in the Introduction and under "Your
// Career", so both always have the same dimensions.
const SECTION_IMAGE = '<div class="rp-illustration rp-intro-image" aria-hidden="true">Image placeholder</div>';

// Chapter-style title: "Section One" label over a larger heading.
function chapterHead(id, label, title) {
  return `<div class="rp-section-head rp-chapter-head" id="${id}"><h2 class="rp-h2"><span class="rp-chapter-label">${escapeHtml(label)}</span> ${escapeHtml(title)}</h2></div>`;
}

// A section's title and image, then its background band around `inner`.
// `wave` gives the yellow band with wavy edges.
const sectionHead = (def) => `
        ${chapterHead(def.id, def.label, def.heading)}
        ${SECTION_IMAGE}`;
const band = (def, inner, wave = false) => `
    <section class="rp-band rp-band-${def.band} rp-band-cut${wave ? ' rp-band-wave' : ''}">${wave ? waveEdge('top') + waveEdge('bottom') : ''}
      <div class="rp-band-inner">
        ${inner}
      </div>
    </section>`;

// Rounds a 0-100 score to the middle of one of 5 zones. Everything a locked
// chart draws goes through this, so the exact score never reaches the DOM.
function scoreZone(score) {
  return Math.min(Math.floor(score / 20), 4) * 20 + 10;
}
const LOCK_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
// ---- 5 traits chart: brick bars + detail panel ----
// Each row is a button. Wide: hovering a row shows its panel beside the rows.
// Narrow: tapping opens the panel under the row (hover is off there, since
// opening a panel moves the rows under the pointer). Click and keyboard focus
// work everywhere. The meaning text is the data file's areas.tooltips.
// Free for everyone: it has no locked version.
const BRICK_COUNT = 24;
function traitBricks(pct) {
  const filled = Math.round((pct / 100) * BRICK_COUNT);
  return Array.from({ length: BRICK_COUNT }, (_, i) => `<span class="rp-brick${i < filled ? ' filled' : ''}"></span>`).join('');
}
function traitSlider(num, name, pct, color, chipColor, tooltipText) {
  const value = `<span class="rp-slider-pct">${pct}%</span>`;
  const open = num === 1;
  return `
    <button type="button" class="rp-slider-row${open ? ' active' : ''}" aria-expanded="${open}" aria-controls="rp-slider-panel-${num}" style="--at:${pct};--c:${color};" onmouseenter="window.rpSelectTrait(this, true)" onfocus="window.rpSelectTrait(this, true)" onclick="window.rpSelectTrait(this)">
      <span class="rp-slider-title">${value}<span>${escapeHtml(name)}</span></span>
      <span class="rp-slider-track">${traitBricks(pct)}</span>
      <span class="rp-slider-ends"><span>Low</span><span>High</span></span>
    </button>
    <div class="rp-slider-panel${open ? ' active' : ''}" id="rp-slider-panel-${num}" style="--c:${color};--chip:${chipColor};">
      <span class="rp-slider-panel-num">Trait ${num} of ${AREA_ORDER.length}</span>
      <h3 class="rp-slider-panel-title">${value}<span>${escapeHtml(name)}</span></h3>
      <div class="rp-illustration rp-slider-panel-image" aria-hidden="true">Image placeholder</div>
      <p>${escapeHtml(tooltipText)}</p>
    </div>`;
}
window.rpSelectTrait = (row, wideOnly) => {
  // 720px matches the two-column breakpoint in styles.js.
  if (wideOnly && !window.matchMedia('(min-width: 720px)').matches) return;
  const box = row.parentElement;
  box.querySelectorAll('.active').forEach((el) => el.classList.remove('active'));
  box.querySelectorAll('.rp-slider-row').forEach((el) => el.setAttribute('aria-expanded', String(el === row)));
  row.classList.add('active');
  row.nextElementSibling.classList.add('active');
};

// The section list: a sidebar on desktop, a fold-out menu on phones.
function tocHtml() {
  const links = (number) => SECTIONS.map((s, i) => `<li><a href="#${s.id}">${number(i + 1)}${escapeHtml(s.tocLabel)}</a></li>`).join('');
  return `
    <nav class="rp-toc-desktop" aria-label="Sections">
      <p class="rp-toc-title">Explore your report</p>
      <ol>${links((n) => `<span>0${n}</span>`)}</ol>
      ${renderQuizLinks()}
      <p class="rp-toc-note">Your experience is individual.<br>This guide is educational and does not provide a diagnosis.</p>
    </nav>
    <details class="rp-toc-mobile">
      <summary>☰ Sections</summary>
      <ul>${links((n) => `${n}. `)}</ul>
      ${renderQuizLinks()}
    </details>`;
}

// "Unlock now" card, identical on every locked chart: same copy,
// size and position. Goes last inside a `.rp-chart-panel`, below the chart.
// No motion and no blur on the card, per explicit request. Not rendered in
// shared mode.
function chartGateCard(resultId, copy = 'Get your personal profile to see your full results.') {
  return `
    <div class="rp-pattern-gate-card">
      <div class="rp-pattern-gate-topbar" aria-hidden="true"></div>
      <div class="rp-pattern-gate-badge">
        <span class="rp-pattern-gate-glow" aria-hidden="true"></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="position:relative;" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" stroke="var(--ink)" stroke-width="2"/>
          <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <p class="rp-pattern-gate-title">Unlock now</p>
      <p class="rp-pattern-gate-copy">${escapeHtml(copy)}</p>
      <button type="button" class="btn primary rp-pattern-gate-btn" onclick="window.rpUnlock && window.rpUnlock('${PROFILE}','${escapeHtml(resultId)}')">${UNLOCK_LABEL}</button>
    </div>`;
}

// ---- Lockable sections ----
// Wraps a section that has both a locked and an unlocked version. Only
// the version being shown is put in the DOM. State comes from, in order:
// the dev toggle (localhost only), then purchases (unlocks.js). Shared links
// always get the locked version, so a link can't hand out paid copy. `product`
// is what unlocks it; leave it out for the personal profile. `follows` is the
// key of another lockable whose state (and dev toggle) this one shares.
const lockables = new Map();
function isLockableUnlocked({ key, follows, product = PROFILE, shared }) {
  if (shared) return false;
  const override = getDevOverride(follows || key);
  return override ? override === 'unlocked' : ownsProduct(product);
}
function lockableInner(s) {
  const unlocked = isLockableUnlocked(s);
  const toggle = isLocalDev() && !s.shared && !s.follows
    ? `<button type="button" class="rp-dev-lock-toggle" onclick="window.rpDevToggleLock('${escapeHtml(s.key)}')" title="Development only: switch this section between locked and unlocked">DEV · ${unlocked ? '🔓 Unlocked' : '🔒 Locked'}</button>`
    : '';
  return toggle + (unlocked ? s.renderUnlocked() : s.renderLocked());
}
function lockable(s) {
  lockables.set(s.key, s);
  return `<div class="rp-lockable" data-lockable="${escapeHtml(s.key)}">${lockableInner(s)}</div>`;
}
if (isLocalDev()) {
  window.rpDevToggleLock = function rpDevToggleLock(key) {
    const s = lockables.get(key);
    if (!s) return;
    setDevOverride(key, isLockableUnlocked(s) ? 'locked' : 'unlocked');
    lockables.forEach((l) => {
      const el = document.querySelector(`[data-lockable="${l.key}"]`);
      if (el && (l.key === key || l.follows === key)) el.innerHTML = lockableInner(l);
    });
  };
}

// Titled intro blocks ({ heading, body[] }) of the intro.
function heroSections(sections) {
  return sections.map((s) => `
    <div class="rp-hero-section">
      ${s.heading ? `<h2 class="rp-h2">${escapeHtml(s.heading)}</h2>` : ''}
      <div class="rp-body">${paragraphs(s.body)}</div>
    </div>`).join('');
}

// The intro image sits after the first block, in both lock states.
function introWithImage(sections) {
  return `
    ${heroSections(sections.slice(0, 1))}
    ${SECTION_IMAGE}
    ${heroSections(sections.slice(1))}`;
}

// Large promo card under the intro's last paragraph, shown once the
// section is unlocked ('upgrade'). The 'unlock' variant (for the locked
// state) is parked for now. Both point at the
// Complete bundle for now, so the upgrade one disappears for anyone who
// already owns it. Copy only names things that bundle includes.
const INTRO_WINDOWS = {
  unlock: {
    tag: 'Your full report',
    title: 'Unlock Your Entire Profile',
    copy: "What you've read so far is only part of the picture. Get the full introduction, every type guide, your personal profile and your assessment prep, all in one place.",
    cta: 'Unlock now',
  },
  upgrade: {
    tag: 'Go further',
    title: 'Upgrade',
    copy: "You've unlocked this section. Take the next step with your personal profile, your assessment prep and every type guide, all in one place.",
    cta: 'Upgrade now',
  },
};
function introWindow(kind, resultId) {
  if (!ownsAnyProduct()) return ''; // first-time visitors get only the closing offer
  if (kind === 'upgrade' && ownsProduct('complete')) return '';
  const w = INTRO_WINDOWS[kind];
  return `
    <div class="rp-exec-check rp-profile-window">
      <div class="rp-exec-check-art"><div class="rp-illustration" aria-hidden="true">Image placeholder</div></div>
      <div>
        <span class="rp-exec-check-tag">${escapeHtml(w.tag)}</span>
        <h3>${escapeHtml(w.title)}</h3>
        <p>${escapeHtml(w.copy)}</p>
        <div class="rp-exec-check-btns"><button type="button" class="btn primary" onclick="window.rpUnlock && window.rpUnlock('complete','${escapeHtml(resultId)}')">${escapeHtml(w.cta)}&nbsp;<span aria-hidden="true">→</span></button></div>
      </div>
    </div>`;
}

// ---- 12 character traits chart (locked intro) ----
// Locked teaser: half-circle gauges with a locked "%" tag and a soft
// highlight showing ROUGHLY where the person lands. The score is rounded to
// one of 5 zones before it reaches the markup, so the exact number is never
// in the DOM.
// `scores` is { traitKey: 0-100 } from state.js's buildTraitScores(); a
// trait with no score (e.g. an older saved result) gets an empty gauge.
const GAUGE_ARC = 'M20 100A80 80 0 0 1 180 100';
function gaugeZone(score, color) {
  if (typeof score !== 'number') return '';
  const mid = scoreZone(score);
  const arc = (half, opacity) => {
    const from = Math.max(mid - half, 0);
    const len = Math.min(mid + half, 100) - from;
    return `<path d="${GAUGE_ARC}" pathLength="100" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="16" stroke-dasharray="${len} 200" stroke-dashoffset="${-from}"/>`;
  };
  return `<g class="rp-gauge-zone">${arc(14, 0.5)}${arc(8, 1)}</g>`;
}
// Unlocked: filled to the exact score.
function gaugeFill(score, color) {
  return score > 0 ? `<path d="${GAUGE_ARC}" pathLength="100" fill="none" stroke="${color}" stroke-width="16" stroke-dasharray="${score} 200"/>` : '';
}
// The bold marker on the arc is always the PERSON'S score (0% sits at the far
// left end, 100% at the far right). Unlocked only: while locked, gaugeZone's
// blurred area stands in for it.
function gaugeMarker(score) {
  if (typeof score !== 'number') return '';
  return `<circle class="rp-gauge-you" cx="20" cy="100" r="11" transform="rotate(${score * 1.8} 100 100)" fill="var(--ink)" stroke="var(--white)" stroke-width="5"/>`;
}
// Published average for adults with ADHD (data file's `average`): a small grey
// pointer OUTSIDE the arc, so it can't be mistaken for the person's score.
// Public data, so it also shows while locked.
function gaugeAverage(average) {
  if (!average) return '';
  return `<path class="rp-gauge-avg" d="M7 100L-6 92.5V107.5Z" transform="rotate(${average.pct * 1.8} 100 100)" fill="var(--ink-faint)"/>`;
}
// The gauges again in words, directly under them. One entry per trait with a
// score: an icon tile in the trait's gauge color, "Name: Level", then the
// reading from data/traitReadings.js.
// Locked: grey icons, trait names, a lock tag for the level and a blurred
// stand-in line. The real level and reading are never in the DOM.
const LOCKED_READING = 'Your level for this trait, what it means for you, and one practical step to take.';
// Same color per trait as its gauge (shifted each row of 4).
function traitColorIndex(i) {
  return (i + Math.floor(i / 4)) % BAR_COLORS.length;
}
// Dark partner of each BAR_COLORS entry (index-for-index), from index.html's
// existing tokens, so the icon reads clearly on its pale tile.
const ICON_INKS = ['var(--marigold-800)', 'var(--coral-ink)', 'var(--teal-700)', 'var(--blue-ink)'];
const iconTileHtml = (style, svg) => `<span class="rp-reading-icon" style="${style}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></span>`;
function traitIcon(key, i, locked) {
  const c = traitColorIndex(i);
  const style = locked ? 'background:var(--border);color:var(--ink-faint)' : `background:${BAR_CHIP_COLORS[c]};color:${ICON_INKS[c]}`;
  return iconTileHtml(style, TRAIT_ICONS[key]);
}
function traitReadings(traits, scores, locked) {
  const items = traits.map((t, i) => ({ t, i })).filter(({ t }) => TRAIT_READINGS[t.key] && (locked || typeof scores[t.key] === 'number')).map(({ t, i }) => {
    const level = locked ? null : traitLevel(scores[t.key]);
    const levelTag = locked
      ? `<span class="rp-lock-tag" role="img" aria-label="Locked">${LOCK_ICON}</span>`
      : `<span class="rp-reading-level">${TRAIT_LEVEL_LABELS[level]}</span>`;
    const text = locked ? LOCKED_READING : escapeHtml(TRAIT_READINGS[t.key][level]);
    return `
        <div class="rp-reading">
          ${traitIcon(t.key, i, locked)}
          <div class="rp-reading-body">
            <h4 class="rp-reading-title">${escapeHtml(t.name)}: ${levelTag}</h4>
            <p class="rp-reading-text"${locked ? ' aria-hidden="true"' : ''}>${text}</p>
          </div>
        </div>`;
  });
  if (!items.length) return '';
  return `
      <div class="rp-readings${locked ? ' locked' : ''}">
        <h3 class="rp-gauge-label rp-readings-label">What your scores mean</h3>
        <div class="rp-readings-grid">${items.join('')}</div>
      </div>`;
}
function traitGaugesCard(traits, scores, resultId, locked) {
  const hasScores = traits.some((t) => typeof scores[t.key] === 'number');
  // Tick marks at 25/50/75% across the arc (center 100,100, radius 80).
  const ticks = [45, 90, 135].map((deg) => `<path d="M11 100H29" transform="rotate(${deg} 100 100)" stroke="var(--white)" stroke-width="3"/>`).join('');
  // Locked: plain grey, per explicit request, so color is part of what gets
  // unlocked. Unlocked: the 5 traits bars' palette (BAR_COLORS + pale
  // BAR_CHIP_COLORS), shifted each row of 4 so colors don't line up in
  // columns.
  const gauge = (score, i, average) => {
    const c = traitColorIndex(i);
    const color = locked ? 'var(--ink-faint)' : BAR_COLORS[c];
    const track = locked ? 'var(--border)' : BAR_CHIP_COLORS[c];
    return `
      <div class="rp-gauge-chart">
        <svg viewBox="-8 -8 216 137" aria-hidden="true">
          <path d="${GAUGE_ARC}" fill="none" stroke="${color}" stroke-opacity="${locked ? 0.3 : 0.55}" stroke-width="20" stroke-linecap="round"/>
          <path d="${GAUGE_ARC}" fill="none" stroke="var(--white)" stroke-width="16" stroke-linecap="round"/>
          <path d="${GAUGE_ARC}" fill="none" stroke="${track}" stroke-width="16" stroke-linecap="round"/>
          ${locked ? gaugeZone(score, color) : gaugeFill(score, color)}
          ${ticks}
          ${gaugeAverage(average)}
          ${locked ? '' : gaugeMarker(score)}
          <text x="20" y="124" text-anchor="middle">Low</text><text x="180" y="124" text-anchor="middle">High</text>
        </svg>
        ${locked ? `<span class="rp-lock-tag rp-gauge-tag" role="img" aria-label="Your score is locked">${LOCK_ICON}%</span>` : `<span class="rp-gauge-tag rp-gauge-value">${typeof score === 'number' ? `${score}%` : '–'}</span>`}
      </div>`;
  };
  return `
    <div class="rp-chart-panel" id="compare-traits">
      <h3 class="rp-gauge-label">People with your personality type</h3>
      <div class="rp-gauge-legend"><span><i class="you${locked ? ' locked' : ''}"></i>You</span><span><i class="avg"></i>Average adult with ADHD</span></div>
      ${locked ? `<p class="rp-gauge-note">${hasScores ? 'The highlight shows roughly where you land. Your exact scores are hidden.' : 'Your scores are hidden.'}</p>` : ''}
      <div class="rp-gauge-grid">${traits.map((t, i) => `
        <div class="rp-gauge"><p class="rp-gauge-name">${escapeHtml(t.name)}</p>${gauge(scores[t.key], i, t.average)}
          <p class="rp-gauge-compare">${escapeHtml(t.average ? (t.average.label || `Average ${t.average.pct}%`) : 'No average available')}</p></div>`).join('')}</div>
      ${traitReadings(traits, scores, locked)}
      ${locked ? chartGateCard(resultId) : ''}
    </div>`;
}

// ---- Share / Email / Compare strip under the 5 traits chart ----
// None of these need a backend. Share and Email carry the result type plus a
// link to the quiz itself, NOT a saved-result link: those only open on the
// device that took the quiz (see storage.js). The email includes the five
// scores. Compare scrolls to the 12-trait chart.
const ACTION_ICONS = {
  share: '<path d="M12 15V4M8 7.5 12 3.5l4 4M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/>',
  email: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  compare: '<path d="M5 20v-8M12 20V4M19 20v-5"/>',
};
function actionIcon(name) {
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ACTION_ICONS[name]}</svg>`;
}
function resultActions({ typeLabel, pcts, resultId }) {
  const quizUrl = `${window.location.origin}${window.location.pathname}`;
  const intro = `My ADHD quiz result: ${typeLabel}.`;
  const scores = ['', ...AREA_ORDER.map((key) => `${AREA_LABELS[key]}: ${pcts[key]}%`)];
  const body = [intro, ...scores, '', `Take the quiz: ${quizUrl}`].join('\r\n');
  const mailto = `mailto:?subject=${encodeURIComponent('My ADHD quiz results')}&body=${encodeURIComponent(body)}`;
  return `
      <div class="rp-actions" data-text="${escapeHtml(intro)}" data-url="${escapeHtml(quizUrl)}" data-result="${escapeHtml(resultId)}">
        <p>Would you like to share, email or compare your results?</p>
        <div class="rp-actions-btns">
          <button type="button" class="rp-action primary" onclick="window.rpTraitAction('share', this)">${actionIcon('share')}<span aria-live="polite">Share</span></button>
          <a class="rp-action" href="${escapeHtml(mailto)}" onclick="window.rpTraitAction('email', this)">${actionIcon('email')}<span>Email</span></a>
          <button type="button" class="rp-action" onclick="window.rpTraitAction('compare', this)">${actionIcon('compare')}<span>Compare</span></button>
        </div>
      </div>`;
}
window.rpTraitAction = async (kind, el) => {
  const { text, url, result } = el.closest('.rp-actions').dataset;
  const event = { share: 'result_share_clicked', email: 'result_email_requested', compare: 'result_compare_clicked' }[kind];
  logResultEvent(event, { result_id: result, source: 'traits_chart' });
  if (kind === 'compare') {
    const target = document.getElementById('compare-traits');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (kind !== 'share') return; // email is a plain mailto link
  if (navigator.share) {
    try { await navigator.share({ title: 'My ADHD quiz results', text, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; } // closed the share sheet
  }
  const label = el.querySelector('span');
  try { await navigator.clipboard.writeText(`${text} ${url}`); label.textContent = 'Copied!'; }
  catch (e) { label.textContent = "Couldn't copy"; }
  setTimeout(() => { label.textContent = 'Share'; }, 2000);
};

// ---- Section One: Character Traits ----
// The five-scales intro and bars, then the 12 trait gauges. Its own lockable,
// unlocked by the personal profile (what its "Unlock now" cards sell).
// The bars are free: exact scores for everyone, shared links included. Only
// the gauges lock (grey, rough zones); shared links don't get them at all.
function sectionOne({ data, typeLabel, pcts, traitScores, resultId, shared }, locked) {
  const a = data.areas;
  const traitBars = AREA_ORDER.map((key, i) => traitSlider(
    i + 1, AREA_LABELS[key], pcts[key],
    BAR_COLORS[i % BAR_COLORS.length], BAR_CHIP_COLORS[i % BAR_COLORS.length],
    a.tooltips[key],
  )).join('');
  return `
    ${chapterHead('character-traits', 'Section One', 'Character Traits')}
    <div class="rp-body"><p>${escapeHtml(a.hook)}</p></div>
    <div class="rp-chart-panel">
      <div class="rp-sliders-card">
      <div class="rp-sliders">${traitBars}</div>${shared ? '' : resultActions({ typeLabel, pcts, resultId })}
      </div>
    </div>
    <div class="rp-body rp-after-bars">${paragraphs(a.body)}</div>
    ${shared ? '' : traitGaugesCard(a.traits12, traitScores, resultId, locked)}`;
}

// The bar shared with the wiki (wiki/*.html): same links, same look. The wiki
// finds the way back through the result saved in this browser, so a shared
// link, which saves nothing, goes without it.
const NAV_LAST = {
  own: `<a href="#" aria-current="page" onclick="this.closest('.rp-root').scrollTo(0, 0); return false;">Your results</a>`,
  gate: '<a href="index.html">Take the quiz</a>',
  other: '', // someone whose own result is another type
};
const siteNav = (view) => `
      <nav class="rp-site-nav" aria-label="Main">
        <a class="rp-site-logo" href="wiki/index.html">Understanding ADHD</a>
        <a href="wiki/types.html">ADHD types</a>
        ${NAV_LAST[view]}
      </nav>`;

// The page's main title: a full-width band above the sidebar and the report,
// the counterpart of the closing offer's footer. The picture stands behind the
// wave, which hides its lower edge.
// `view` is 'own', 'gate' or 'other' (NAV_LAST). Only 'own' may say the answers
// point to this type.
function renderHero({ data, typeLabel, shared, view = 'own' }) {
  return `
    <header class="rp-hero">
      ${shared ? '' : siteNav(view)}
      <div class="rp-hero-inner">
        <div class="rp-hero-text">
          <h1 class="rp-hero-title"><span class="rp-hero-lead">${view === 'own' ? 'Your answers show signs of:' : 'A closer look at:'}</span> ${escapeHtml(typeLabel)} <span class="rp-hero-mark">ADHD<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M5 15C70 6 190 4 295 9C215 10 140 13 92 20" fill="none" stroke="var(--marigold-500)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></h1>
          <p class="rp-hero-disclaimer">${escapeHtml(DISCLAIMER)}</p>
        </div>
        <img class="rp-hero-art" src="${escapeHtml(data.hero.image)}" width="540" height="480" alt="">
      </div>
      <svg class="rp-hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 28C260 93 460 -17 720 23C980 63 1180 -12 1440 33V120H0Z" fill="var(--marigold-300)"/>
        <path d="M0 50C260 115 460 5 720 45C980 85 1180 10 1440 55V120H0Z" fill="var(--white)"/>
      </svg>
    </header>`;
}

// The Introduction and Section One.
function renderIntro(ctx) {
  const { data, typeKey, resultId, shared } = ctx;
  const h = data.hero;
  return `
    <section class="rp-band rp-band-a rp-hero-body-band">
      <div class="rp-band-inner">
        <div class="rp-hero-text-col">
          ${lockable({
            key: `${typeKey}:intro`,
            product: `type_guide_${typeKey}`,
            shared,
            renderUnlocked: () => introWithImage(h.sections) + (shared ? '' : introWindow('upgrade', resultId)),
            renderLocked: () => introWithImage(h.locked_sections) + (shared ? '' : introWindow('unlock', resultId)),
          })}
          ${lockable({
            key: `${typeKey}:character-traits`,
            shared,
            renderUnlocked: () => sectionOne(ctx, false),
            renderLocked: () => sectionOne(ctx, true),
          })}
        </div>
      </div>
    </section>`;
}

// Wave edge for the full-window tinted section: related to the hero's wave
// but its own curve, with a slightly deeper yellow ribbon between the white
// page and the section's pale yellow. The bottom edge is the same drawing turned 180deg.
function waveEdge(side) {
  return `
      <svg class="rp-wave-edge rp-wave-edge-${side}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30C190 -8 400 4 640 46C880 88 1090 92 1250 58C1330 41 1390 22 1440 14V120H0Z" fill="var(--marigold-100)"/>
        <path d="M0 52C210 10 420 30 660 72C900 114 1100 108 1260 74C1340 57 1395 44 1440 40V120H0Z" fill="var(--rp-band-bg)"/>
      </svg>`;
}
// Titled 2-column list (icon, bold title, short description), the "Your
// Career" section's lists. Same icon tile as the "What your scores mean"
// readings (.rp-reading-icon): pale chip background, dark ink icon from the
// same palette family.
const TITLED_ICONS = {
  ok: { bg: 'var(--chip-teal)', ink: 'var(--teal-700)', svg: '<path d="m5 12.5 4.5 4.5L19 7.5"/>' },
  warn: { bg: 'var(--chip-yellow)', ink: 'var(--marigold-800)', svg: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>' },
  career: { bg: 'var(--chip-blue)', ink: 'var(--blue-ink)', svg: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>' },
  guides: { bg: 'var(--chip-teal)', ink: 'var(--teal-700)', svg: '<path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.500 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.500v14"/>' },
  prep: { bg: 'var(--chip-yellow)', ink: 'var(--marigold-800)', svg: '<rect x="5" y="4.500" width="14" height="16.500" rx="2"/><path d="M9 4.500V3h6v1.500M8.500 13l2.500 2.500 4.500-5"/>' },
  pdf: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11.5v6M9.5 15l2.5 2.5 2.5-2.5"/>' },
  energy: { bg: 'var(--chip-blue)', ink: 'var(--blue-ink)', svg: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
  drain: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10.5v3"/>' },
  people: { bg: 'var(--chip-teal)', ink: 'var(--teal-700)', svg: '<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/>' },
  settle: { bg: 'var(--chip-blue)', ink: 'var(--blue-ink)', svg: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>' },
  step: { bg: 'var(--chip-teal)', ink: 'var(--teal-700)', svg: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>' },
  style: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>' },
};
function iconTile(icon) {
  const ic = TITLED_ICONS[icon];
  return iconTileHtml(`background:${ic.bg};color:${ic.ink}`, ic.svg);
}
const titledText = (i, tag = 'h4') => `<div><${tag} class="rp-titled-title">${escapeHtml(i.title)}</${tag}><p class="rp-titled-text">${escapeHtml(i.text)}</p></div>`;
function titledGrid(items, icon) {
  const mark = iconTile(icon);
  return `<div class="rp-feature-grid rp-titled-grid">${items.map((i) => `
          <div class="rp-feature-item">${mark}${titledText(i)}</div>`).join('')}</div>`;
}
// Upgrade window closing each unlocked section: tag, title,
// one line, icon rows, arrow button. Sells the Complete bundle, so each row names
// something that bundle really includes, and it's hidden for its owners.
const WINDOW_ITEMS = [
  { icon: 'guides', title: 'All 3 type guides', text: 'Read about all three ADHD types, and better understand colleagues who work differently from you.' },
  { icon: 'prep', title: 'Assessment prep', text: 'Get your thoughts in order before you talk to a professional about ADHD.' },
  { icon: 'pdf', title: 'PDF download', text: 'Keep your full report and come back to it whenever you need it.' },
];
// `copyHtml` is fixed markup from this file, never user data.
const SECTION_WINDOWS = {
  areas: { title: 'Unlock Career Potential', copyHtml: 'Upgrade to the <a href="#offer">Complete bundle</a> and take your career further:' },
  growth: { title: 'Unlock Growth Potential', copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and keep growing:' },
  relationships: { title: 'Unlock Relationship Potential', copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and grow closer to the people you love:' },
  emotions: { title: 'Unlock Emotional Balance', copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and understand your feelings better:' },
  executive: { title: 'Unlock Your Follow-Through', copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and get more done:' },
};
function sectionWindow(sectionId, resultId) {
  const { title, copyHtml } = SECTION_WINDOWS[sectionId];
  if (!ownsAnyProduct() || ownsProduct('complete')) return '';
  return `
    <div class="rp-intro-window rp-career-window">
      <span class="rp-intro-window-tag">Upgrade now</span>
      <h3 class="rp-intro-window-title">${escapeHtml(title)}</h3>
      <p class="rp-intro-window-copy">${copyHtml}</p>
      <div class="rp-career-window-list">${WINDOW_ITEMS.map((i) => `
        <div class="rp-career-window-item">${iconTile(i.icon)}${titledText(i)}</div>`).join('')}
      </div>
      <button type="button" class="btn primary rp-intro-window-btn" onclick="window.rpUnlock && window.rpUnlock('complete','${escapeHtml(resultId)}')">Upgrade now <span aria-hidden="true">→</span></button>
    </div>`;
}
// A heading with its list.
const plainList = (heading, items, icon) => `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
        ${titledGrid(items, icon)}`;

// Locked lists show blurred stand-ins under an "Unlock now" card. The
// stand-ins are filler, so the real items are never in the DOM.
const BLURRED_ITEMS = [
  { title: 'Lorem ipsum dolor', text: 'Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna.' },
  { title: 'Tempor incididunt', text: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { title: 'Magna aliqua', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.' },
];
// `copy` is the card's text ("{n}" becomes `count`); null means no card.
function blurredItems(count, icon, copy, resultId) {
  const items = Array.from({ length: count }, (_, i) => BLURRED_ITEMS[i % BLURRED_ITEMS.length]);
  return `
        <div class="rp-blurred">
          <div class="rp-blurred-items" aria-hidden="true">${titledGrid(items, icon)}</div>
          ${copy ? chartGateCard(resultId, copy.replace('{n}', count)) : ''}
        </div>`;
}
// Everything blurred.
const blurredList = (heading, count, icon, copy, resultId) => `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>${blurredItems(count, icon, copy, resultId)}`;
// The first `free` items readable, the rest blurred.
function partialList(heading, items, icon, free, copy, resultId) {
  if (items.length <= free) return plainList(heading, items, icon);
  return `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
        <div class="rp-partial">
          ${titledGrid(items.slice(0, free), icon)}${blurredItems(items.length - free, icon, copy, resultId)}
        </div>`;
}

// ---- Career ----
// Strengths are free. Locked: the first weaknesses are readable and the rest
// blurred, and so are career ideas and work styles. Shared links get only the
// readable parts.
const LOCKED_FREE_WEAKNESSES = 4;
function renderAreas({ data, typeKey, resultId, shared }) {
  const def = sectionDef('areas');
  const c = data.career;
  const start = `${sectionHead(def)}
        <div class="rp-body">${paragraphs(c.intro)}</div>
        ${plainList('Your Strengths', c.strengths, 'ok')}`;
  const unlocked = () => start
    + plainList('Your Weaknesses', c.weaknesses, 'warn')
    + plainList('Career Ideas You Might Love', c.careers, 'career')
    + plainList('Work Styles that Suit You', c.work_styles, 'style')
    + sectionWindow('areas', resultId);
  // Career ideas have no card of their own, so the section keeps to two.
  const locked = () => start
    + partialList('Your Weaknesses', c.weaknesses, 'warn', LOCKED_FREE_WEAKNESSES, 'Get your personal profile to see {n} more weaknesses.', resultId)
    + blurredList('Career Ideas You Might Love', c.careers.length, 'career', null, resultId)
    + blurredList('Work Styles that Suit You', c.work_styles.length, 'style', 'Get your personal profile to see {n} work styles that bring out your best.', resultId)
    + introWindow('unlock', resultId);
  const lockedShared = () => start + plainList('Your Weaknesses', c.weaknesses.slice(0, LOCKED_FREE_WEAKNESSES), 'warn');
  const section = lockable({
    key: `${typeKey}:career`,
    shared,
    renderUnlocked: unlocked,
    renderLocked: shared ? lockedShared : locked,
  });
  // No quiz for this section, so only the guide window.
  return band(def, section + (shared ? '' : sectionWindows('areas', { typeKey, resultId }, { quiz: false, lockKey: 'career' })), true);
}

// The end of a section that has a guide: the quiz window if it has a quiz, then
// the guide window, which follows the section's lock (`lockKey`).
function sectionWindows(id, { typeKey, resultId }, { quiz = true, lockKey = id } = {}) {
  return `
        <div class="rp-section-windows">${quiz ? quizWindow(id) : ''}
          ${lockable({
            key: `${typeKey}:${id}:guide`,
            follows: `${typeKey}:${lockKey}`,
            renderUnlocked: () => guideWindow(id, { resultId }),
            renderLocked: () => guideWindow(id, { locked: true, resultId }),
          })}
        </div>`;
}

// ---- Growth, Relationships, Emotions ----
// Copy: the data file's entry of the same name,
// { intro: [...], lists: [{ heading, icon, items, ...locked }] }. While locked:
// - `locked_free`: that many items stay readable, the rest are blurred
// - `locked_copy` alone: the whole list is blurred. It is the card's text;
//   `locked_card: false` leaves the card out
// - neither: the list is free
// Not part of shared links.
function lockedList(l, resultId) {
  if (l.locked_free != null) return partialList(l.heading, l.items, l.icon, l.locked_free, l.locked_copy, resultId);
  if (l.locked_copy) return blurredList(l.heading, l.items.length, l.icon, l.locked_card === false ? null : l.locked_copy, resultId);
  return plainList(l.heading, l.items, l.icon);
}
// `windows`: end the section with its quiz and guide windows.
function renderListSection(id, { data, typeKey, resultId }, { wave, windows } = {}) {
  const def = sectionDef(id);
  const copy = data[id];
  const start = `${sectionHead(def)}
        <div class="rp-body">${paragraphs(copy.intro)}</div>`;
  return band(def, lockable({
    key: `${typeKey}:${id}`,
    renderUnlocked: () => start + copy.lists.map((l) => plainList(l.heading, l.items, l.icon)).join('') + sectionWindow(id, resultId),
    renderLocked: () => start + copy.lists.map((l) => lockedList(l, resultId)).join('') + introWindow('unlock', resultId),
  }) + (windows ? sectionWindows(id, { typeKey, resultId }) : ''), wave);
}

// ---- Executive Dysfunction ----
// Intro and two lists as above, then three scored
// sub-areas (data.executive.areas). Each sub-area's level comes from the
// saved pattern score `pcts[area.key]` through traitLevel(); with no score
// the level line, bar and level paragraph are left out. Locked: strengths,
// the first 2 weaknesses, sub-area 1 in full, then sub-areas 2-3 show their
// heading and level with blurred stand-in text (the real text is never in
// the DOM) and one unlock card on the last. Shared links get the free parts
// with no blur, cards or windows.
const EXEC_LEVEL_WORDS = { low: 'small', moderate: 'moderate', high: 'big' };
const EXEC_LEVEL_STEPS = { low: 1, moderate: 2, high: 3 };
function execLevel(area, pcts) {
  const score = pcts[area.key];
  return typeof score === 'number' && isFinite(score) ? traitLevel(score) : null;
}
function execLevelHtml(area, level) {
  if (!level) return '';
  const steps = EXEC_LEVEL_STEPS[level];
  const bar = [1, 2, 3].map((i) => `<i class="${i <= steps ? 'on' : ''}"></i>`).join('');
  return `
        <div class="rp-exec-level">
          <span class="rp-exec-bar rp-exec-bar-${level}" role="img" aria-label="${EXEC_LEVEL_WORDS[level]} challenge">${bar}</span>
          <p class="rp-exec-level-line">${escapeHtml(area.name)} is a ${EXEC_LEVEL_WORDS[level]} challenge for you.</p>
        </div>`;
}
function execAreaBody(area, level) {
  return `
        <div class="rp-body">
          ${level ? `<p>${escapeHtml(area.levels[level])}</p>` : ''}
          ${paragraphs(area.body)}
          <p class="rp-exec-try-lead">${escapeHtml(area.tryLead)}</p>
        </div>
        <ul class="rp-exec-try">${area.try.map((t) => `
          <li>${iconTile('step')}<span>${escapeHtml(t)}</span></li>`).join('')}
        </ul>
        <div class="rp-body"><p>${escapeHtml(area.closing)}</p></div>`;
}
const EXEC_STAND_IN = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
function execArea(area, pcts, { blurred = false, card = null, resultId } = {}) {
  const level = execLevel(area, pcts);
  const head = `
        <div class="rp-exec-area">
        <h3 class="rp-sub-h3">${escapeHtml(area.heading)}</h3>
        ${execLevelHtml(area, level)}`;
  if (!blurred) return head + execAreaBody(area, level) + '</div>';
  return head + `
        <div class="rp-blurred rp-exec-blurred">
          <div class="rp-blurred-items" aria-hidden="true">
            <div class="rp-body"><p>${EXEC_STAND_IN}</p><p>${EXEC_STAND_IN}</p></div>
            <ul class="rp-exec-try">${[1, 2, 3].map(() => `<li>${iconTile('step')}<span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span></li>`).join('')}</ul>
          </div>
          ${card ? chartGateCard(resultId, card) : ''}
        </div>
        </div>`;
}
function renderExecutive({ data, typeKey, resultId, pcts, shared }) {
  const def = sectionDef('executive');
  const copy = data.executive;
  const [strengths, weaknesses] = copy.lists;
  const [firstArea, ...otherAreas] = copy.areas;
  const start = `${sectionHead(def)}
        <div class="rp-body">${paragraphs(copy.intro)}</div>
        ${plainList(strengths.heading, strengths.items, strengths.icon)}`;
  const note = `
        <p class="rp-exec-note">${escapeHtml(copy.note)}</p>`;
  const unlocked = () => start + plainList(weaknesses.heading, weaknesses.items, weaknesses.icon)
    + copy.areas.map((a) => execArea(a, pcts)).join('') + note + sectionWindow('executive', resultId);
  const lockedShared = () => start + plainList(weaknesses.heading, weaknesses.items.slice(0, weaknesses.locked_free), weaknesses.icon)
    + execArea(firstArea, pcts) + note;
  const locked = () => start + lockedList(weaknesses, resultId)
    + execArea(firstArea, pcts)
    + otherAreas.map((a, i) => execArea(a, pcts, {
      blurred: true,
      resultId,
      card: i === otherAreas.length - 1 ? copy.areas_locked_copy.replace('{n}', otherAreas.length) : null,
    })).join('')
    + note + introWindow('unlock', resultId);
  const section = lockable({
    key: `${typeKey}:executive`,
    shared,
    renderUnlocked: unlocked,
    renderLocked: shared ? lockedShared : locked,
  });
  return band(def, section + (shared ? '' : sectionWindows('executive', { typeKey, resultId })), true);
}

// ---- Everyday toolkit ----
// The last thing before the footer: the general, printable guide. It belongs
// to no section, so it has a lock (and dev toggle) of its own.
function renderToolkit({ typeKey, resultId }) {
  return `
    <section class="rp-band rp-band-a rp-toolkit" id="toolkit" aria-label="Everyday toolkit">
      <div class="rp-band-inner">
        ${lockable({
          key: `${typeKey}:toolkit`,
          renderUnlocked: () => guideWindow('toolkit', { resultId }),
          renderLocked: () => guideWindow('toolkit', { locked: true, resultId }),
        })}
      </div>
    </section>`;
}

// ---- closing offer ----
// The one upgrade banner a visitor who hasn't bought anything sees: a
// full-width footer under the whole page, sidebar included (every window
// inside the sections is hidden for them). Once they own any product it
// disappears; what replaces it is still to be decided. Copy only names
// things that are on this page.
const FINAL_OFFER = {
  tag: 'Your full results',
  title: 'See the whole picture',
  copy: "You've read the free part of your report. Unlock the rest and get everything your answers say about you, in one place.",
  items: [
    { title: 'Every section, in full', text: 'Career ideas, work styles, what energizes and drains you, what you need from people and what helps you settle.' },
    { title: 'All your weaknesses', text: 'All 10 in each section, not just the first four.' },
    { title: '12 character trait scores', text: 'Your exact score for each trait and what it means day to day.' },
  ],
  cta: 'Unlock my full results',
  note: 'One-time payment',
  fineprint: '30-day money-back guarantee if you are not satisfied.',
};
function renderFinalOffer(resultId) {
  if (ownsAnyProduct()) return '';
  const o = FINAL_OFFER;
  return `
    <footer class="rp-offer-footer" id="offer">
      <svg class="rp-offer-footer-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C220 4 470 6 720 38C970 70 1220 74 1440 34V90H0Z" fill="var(--marigold-300)"/>
        <path d="M0 56C240 20 480 24 730 52C980 80 1230 84 1440 50V90H0Z" fill="var(--marigold-100)"/>
      </svg>
      <div class="rp-offer-footer-inner">
        <div class="rp-illustration rp-offer-footer-image" aria-hidden="true">Image placeholder</div>
        <div class="rp-offer-footer-body">
          <span class="rp-offer-footer-tag">${escapeHtml(o.tag)}</span>
          <h2 class="rp-offer-footer-title">${escapeHtml(o.title)}</h2>
          <p class="rp-offer-footer-copy">${escapeHtml(o.copy)}</p>
          <div class="rp-offer-footer-list">${o.items.map((i) => `
            <div class="rp-offer-footer-item">${iconTile('ok')}${titledText(i, 'h3')}</div>`).join('')}
          </div>
          <div class="rp-offer-footer-buy">
            <p class="rp-offer-footer-price">${PRICES[PROFILE]} €<span>${escapeHtml(o.note)}</span></p>
            <button type="button" class="btn rp-offer-footer-btn" onclick="window.rpUnlock && window.rpUnlock('${PROFILE}','${escapeHtml(resultId)}')">${escapeHtml(o.cta)} <span aria-hidden="true">→</span></button>
          </div>
          <p class="rp-offer-footer-fineprint">${escapeHtml(o.fineprint)}</p>
        </div>
      </div>
    </footer>`;
}

/* ---------------- Public entry ---------------- */
// `shared`: the public version of someone's result. Free parts only, with no
// unlock cards or offer.
export function renderTypeResultsPage({ typeKey, typeLabel, data, overallPct, level, inattentiveScore, hyperactiveScore, pcts, traitScores, isOwnType = true }, shared) {
  injectResultsStyles();
  setNoIndex();
  const resultId = getOrCreateResultId();
  // Saved in this browser, so a `?r=<id>` link can show the same numbers later.
  if (!shared && isOwnType) {
    saveResultSnapshot(resultId, { typeKey, overallPct, level, inattentiveScore, hyperactiveScore, pcts, traitScores, savedAt: Date.now() });
  }
  // What every section needs. Older saved results have no trait scores.
  const ctx = { data, typeKey, typeLabel, pcts, traitScores: traitScores || {}, resultId, shared, view: isOwnType ? 'own' : 'other' };

  if (shared) {
    return `
      <div class="rp-root">
        ${renderHero(ctx)}
        <div class="rp-shell">
          <div class="rp-main">
            ${renderIntro(ctx)}
            ${renderAreas(ctx)}
            ${renderExecutive(ctx)}
            <div class="rp-share-cta">
              <p class="rp-hook">What about you? <a href="${escapeHtml(location.pathname)}">Take the free quiz</a></p>
            </div>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="rp-root">
      ${renderHero(ctx)}
      <div class="rp-shell">
        ${tocHtml()}
        <div class="rp-main">
          ${renderIntro(ctx)}
          ${renderAreas(ctx)}
          ${renderListSection('growth', ctx, { windows: true })}
          ${renderListSection('relationships', ctx, { wave: true, windows: true })}
          ${renderListSection('emotions', ctx, { windows: true })}
          ${renderExecutive(ctx)}
          ${renderToolkit(ctx)}
        </div>
      </div>
      ${renderFinalOffer(resultId)}
    </div>`;
}

// For people who haven't taken the quiz (`?type=`, see results.js): the real
// header, then a blurred glimpse of the page behind a pop-up. `inert` keeps the
// blurred part out of reach of the keyboard and screen readers. It is built from
// the public version with no scores, so nothing paid is behind the blur.
export function renderTypeGate({ typeKey, typeLabel, data }) {
  injectResultsStyles();
  setNoIndex();
  const ctx = { data, typeKey, typeLabel, pcts: Object.fromEntries(AREA_ORDER.map((k) => [k, 50])), traitScores: {}, resultId: '', shared: true };
  return `
    <div class="rp-root">
      ${renderHero({ data, typeLabel, view: 'gate' })}
      <div class="rp-gate" inert aria-hidden="true">
        <div class="rp-shell">
          ${tocHtml()}
          <div class="rp-main">${renderIntro(ctx)}</div>
        </div>
      </div>
      <div class="rp-gate-popup" role="dialog" aria-labelledby="rp-gate-title" aria-describedby="rp-gate-copy">
        <img src="assets/quiz-art/face-you.svg" width="88" height="88" alt="">
        <div>
          <h2 id="rp-gate-title">You haven’t taken the quiz yet</h2>
          <p id="rp-gate-copy">This page is built around your answers. Take the free quiz first, and it opens for you.</p>
          <a class="btn primary" href="index.html">Take the quiz&nbsp;<span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>`;
}
