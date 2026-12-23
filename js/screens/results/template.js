/* ============================================================
   Results page — type-agnostic template
   Renders any of the 3 types (inattentive now; hyperactive-impulsive/
   combined later) from the same markup, driven only by: a type key, a
   type label, and that type's data file (js/screens/results/data/*.js).
   Adding a type later = adding one data file; nothing here changes.
   See §4/§5/§6/§7 of the build spec for the exact section table,
   locked-block rule, offer/pricing block, and the hook-first/semantic-
   HTML rules this follows.

   T-next: layout rebuilt to track a reference page the user supplied
   (a 16personalities-style type report) — alternating full-bleed
   "bands" per section, a numbered-badge header on each major content
   section, a bigger illustration slot, strengths/challenges shown as a
   2-column feature grid instead of a bare list, locked content shown
   as a small grid of blurred placeholder cards, a compact sidebar
   "card" (type badge + numbered links + an embedded unlock/share CTA)
   instead of a plain link list, and the offer block closing inside a
   tinted banner. Content/data schema is unchanged; see the report.
   ============================================================ */

import { PRICES, UNLOCK_LABELS, DISCLAIMER, BAR_COLORS, BAR_CHIP_COLORS } from './config.js';
import { getOrCreateResultId, saveResultSnapshot, logResultEvent, isSharedModeUrl } from './storage.js';
import { injectResultsStyles } from './styles.js';
import { ownsProduct, ownsAnyProduct, isLocalDev, getDevOverride, setDevOverride } from './unlocks.js';
import { TRAIT_READINGS, TRAIT_ICONS, traitLevel, TRAIT_LEVEL_LABELS } from './data/traitReadings.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Labels/order renamed to the 5 named traits in the "Your 5 {Type} Traits,
// Measured" content (see data/inattentive.js's areas.traits) — same 5
// underlying pct keys as before (time/overload/impulsivity/paralysis/
// emotion), just redisplayed under new names in a new order, since the
// user confirmed the actual per-key scoring doesn't need to line up with
// these names yet (future work; see memory on this). Order below matches
// the numbered 1-5 trait write-ups so the bars and the detail cards read
// in the same sequence.
const AREA_LABELS = { impulsivity: 'Attention Regulation', overload: 'Working Memory', paralysis: 'Task Initiation', time: 'Time Perception', emotion: 'Mental Energy' };
const AREA_ORDER = ['impulsivity', 'overload', 'paralysis', 'time', 'emotion'];

// The page's sections, in order. `band` picks the background (hero / a / b);
// `toc` + `num` put a section in the sidebar.
const SECTION_DEFS = [
  { id: 'hero', toc: false, band: 'hero' },
  { id: 'areas', toc: true, num: 1, band: 'b', tocLabel: 'Your career', heading: 'Your Career', lockedHeading: 'How your top areas connect', product: 'personal_profile' },
  { id: 'growth', toc: true, num: 2, band: 'a', tocLabel: 'Growth', heading: 'Growth', product: 'personal_profile' },
  { id: 'relationships', toc: true, num: 3, band: 'b', tocLabel: 'Relationships', heading: 'Your Relationships', product: 'personal_profile' },
  { id: 'emotions', toc: true, num: 4, band: 'a', tocLabel: 'Emotions', heading: 'Emotional Regulation', product: 'personal_profile' },
];

// Disabled for now, per explicit user request — every call site except
// the header's floating hero illustration (brought back per follow-up
// request) renders nothing.
function illustrationSlot(sectionId, size) {
  if (sectionId !== 'hero') return '';
  const cls = size ? `rp-illustration rp-illustration-${size}` : 'rp-illustration';
  return `<div class="${cls}" aria-hidden="true">illustration: ${escapeHtml(sectionId)}</div>`;
}

// Every full-bleed section band, slanted on its bottom edge (mobile
// only — the desktop media query turns the clip off for the rounded-
// panel layout there). `hero` gets no slant on its own illustration-
// bearing second half, since that's a plain full-width continuation.
function bandClass(def) {
  return `rp-band rp-band-${def.band} rp-band-cut`;
}

// Full-width image placeholder: used in the Introduction and under "Your
// Career", so both always have the same dimensions.
const SECTION_IMAGE = '<div class="rp-illustration rp-intro-image" aria-hidden="true">Image placeholder</div>';

// Chapter-style title: "Section One" label over a larger heading.
function chapterHead(id, label, title) {
  return `<div class="rp-section-head rp-chapter-head" id="${id}"><h2 class="rp-h2"><span class="rp-chapter-label">${escapeHtml(label)}</span> ${escapeHtml(title)}</h2></div>`;
}

// Rounds a 0-100 score to the middle of one of 5 zones. Everything a locked
// chart draws goes through this, so the exact score never reaches the DOM.
function scoreZone(score) {
  return Math.min(Math.floor(score / 20), 4) * 20 + 10;
}
const LOCK_TAG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>%`;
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
      <p>${escapeHtml(tooltipText || '')}</p>
    </div>`;
}
if (typeof window !== 'undefined') {
  window.rpSelectTrait = (row, wideOnly) => {
    // 720px matches the two-column breakpoint in styles.js.
    if (wideOnly && !window.matchMedia('(min-width: 720px)').matches) return;
    const box = row.parentElement;
    box.querySelectorAll('.active').forEach((el) => el.classList.remove('active'));
    box.querySelectorAll('.rp-slider-row').forEach((el) => el.setAttribute('aria-expanded', String(el === row)));
    row.classList.add('active');
    row.nextElementSibling.classList.add('active');
  };
}

// One numbered trait write-up under the areas bars: name + description,
// then its "what helps" tip as a plain follow-on sentence — no inline
// <strong>. A bolded "What helps:" label was tried and dropped: bolding
// a 2-word label while the actual advice sits in regular weight
// inverts the emphasis (the label isn't what matters, the advice is),
// so neither line is bolded and both read at the same weight as the
// description above it.
function traitCard(num, trait) {
  return `
    <div class="rp-trait">
      <h3 class="rp-sub-h3">${num}. ${escapeHtml(trait.name)}</h3>
      <div class="rp-body">
        <p>${escapeHtml(trait.description)}</p>
        <p>What helps: ${escapeHtml(trait.tip)}</p>
      </div>
    </div>`;
}

// The "why no two minds look the same" subsection following the 5 trait
// cards. Its 12 items are name+description pairs (glossary shape), not
// standalone statements, so they get their own card markup rather than
// reusing plainCardGrid's single-bold-span treatment (which bolds an
// item's entire text — right for a short standalone statement elsewhere
// on this page, wrong here since it would bold the description along
// with the name). Only the name is bold; the description stays at the
// same plain weight as the rest of the page's body text.
function traitNameGrid(items) {
  if (!items || !items.length) return '';
  return `<div class="rp-plain-grid">${items.map((i) => `<div class="rp-plain-card"><p class="rp-trait-glossary"><strong>${escapeHtml(i.name)}:</strong> ${escapeHtml(i.description)}</p></div>`).join('')}</div>`;
}
function traitsTwelveBlock(heading, intro, items) {
  return `
    <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
    <div class="rp-body">${(intro || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
    ${traitNameGrid(items)}`;
}

function tocHtml(typeLabel, resultId) {
  const items = SECTION_DEFS.filter((s) => s.toc);
  const linksOrdered = (tag) => items.map((s) => `<li><a href="#${s.id}">${tag === 'ol' ? '' : (s.num + '. ')}${escapeHtml(s.tocLabel)}</a></li>`).join('');
  // Desktop list only — a plain zero-padded number span + label, no
  // counter-generated numbering, matching a reference layout the user
  // supplied as closely as possible (see .rp-toc-desktop in styles.js).
  const desktopLinks = items.map((s) => `<li><a href="#${s.id}"><span>${String(s.num).padStart(2, '0')}</span>${escapeHtml(s.tocLabel)}</a></li>`).join('');
  return `
    <nav class="rp-toc-desktop" aria-label="Sections">
      <p class="rp-toc-title">Explore your report</p>
      <ol>${desktopLinks}</ol>
      <p class="rp-toc-note">Your experience is individual.<br>This guide is educational and does not provide a diagnosis.</p>
    </nav>
    <details class="rp-toc-mobile">
      <summary>☰ Sections</summary>
      <ul>${linksOrdered('ul')}</ul>
    </details>`;
}

// ---- hero ----
// Two bands, matching the reference's own short cream title strip
// giving way to a plain-white area for the big illustration + body
// copy + the overall/type-split bars, rather than one long cream block.
//
// T023 (full from-scratch rebuild — see TEAM_WORKFLOW.md): the prior
// round-1 redesign (kicker badge + gradient + "small lead-in line, then
// the type name alone at giant scale") was explicitly rejected by the
// user as not different enough. Replaced with a different mechanic
// entirely: an uppercase eyebrow (plain text, no pill/badge), the type
// name rendered as a single solid-filled tag/chip (the "reveal," not a
// giant standalone headline), the hook line as normal body copy below
// it, then a conic-gradient stat *ring* (the same conic-gradient-driven
// circular-meter technique this app's own instantResult gauge already
// uses — new `.rp-stat-ring` class, not a shared/edited class, per this
// file's own "never touch index.html" rule) paired with its level label
// as one inline stat row. No gradient band background, no decorative
// SVG circles, no stacked lead-in+giant-name structure survives.
// "Unlock now" card, identical on every locked chart: same copy,
// size and position. Goes last inside a `.rp-chart-panel`, below the chart.
// No motion and no blur on the card, per explicit request. Not rendered in
// shared mode.
function chartGateCard(resultId, copy = 'Get your personal profile to see your full results.') {
  const product = 'personal_profile';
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
      <button type="button" class="btn primary rp-pattern-gate-btn" onclick="window.rpUnlock && window.rpUnlock('${escapeHtml(product)}','${escapeHtml(resultId)}')">${escapeHtml(UNLOCK_LABELS[product])}</button>
    </div>`;
}

// ---- Lockable sections ----
// Wraps a section that has both a locked and an unlocked version. Only
// the version being shown is put in the DOM. State comes from, in order:
// the dev toggle (localhost only), then purchases (unlocks.js). A section
// whose locked copy isn't written yet stays unlocked for visitors. Shared
// links always get the locked version, so a link can't hand out paid copy.
const lockables = new Map();
function isLockableUnlocked({ key, product, shared, hasLockedCopy }) {
  if (shared) return !hasLockedCopy;
  const override = getDevOverride(key);
  if (override) return override === 'unlocked';
  return !hasLockedCopy || ownsProduct(product);
}
function lockableInner(s) {
  const unlocked = isLockableUnlocked(s);
  const toggle = isLocalDev() && !s.shared
    ? `<button type="button" class="rp-dev-lock-toggle" onclick="window.rpDevToggleLock('${escapeHtml(s.key)}')" title="Development only: switch this section between locked and unlocked">DEV · ${unlocked ? '🔓 Unlocked' : '🔒 Locked'}</button>`
    : '';
  const lockedHtml = () => (s.hasLockedCopy
    ? s.renderLocked()
    : '<div class="rp-illustration">Locked version: copy not added yet</div>');
  return toggle + (unlocked ? s.renderUnlocked() : lockedHtml());
}
function lockable(s) {
  lockables.set(s.key, s);
  return `<div class="rp-lockable" data-lockable="${escapeHtml(s.key)}">${lockableInner(s)}</div>`;
}
if (isLocalDev()) {
  window.rpDevToggleLock = function rpDevToggleLock(key) {
    const s = lockables.get(key);
    const el = document.querySelector(`[data-lockable="${key}"]`);
    if (!s || !el) return;
    setDevOverride(key, isLockableUnlocked(s) ? 'locked' : 'unlocked');
    el.innerHTML = lockableInner(s);
  };
}

// Titled intro blocks ({ heading, body[] }) of the intro.
function heroSections(sections) {
  return sections.map((s) => `
    <div class="rp-hero-section">
      ${s.heading ? `<h2 class="rp-h2">${escapeHtml(s.heading)}</h2>` : ''}
      <div class="rp-body">${s.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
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
    <div class="rp-intro-window">
      <svg class="rp-intro-window-bg" viewBox="0 0 900 190" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H900V158C760 118 640 138 500 162C340 190 180 172 0 128Z" fill="var(--marigold-50)"/></svg>
      <div class="rp-illustration rp-intro-window-image" aria-hidden="true">Image placeholder</div>
      <span class="rp-intro-window-tag">${escapeHtml(w.tag)}</span>
      <h3 class="rp-intro-window-title">${escapeHtml(w.title)}</h3>
      <p class="rp-intro-window-copy">${escapeHtml(w.copy)}</p>
      <button type="button" class="btn primary rp-intro-window-btn" onclick="window.rpUnlock && window.rpUnlock('complete','${escapeHtml(resultId)}')">${escapeHtml(w.cta)}</button>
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
function traitIcon(key, i, locked) {
  const c = traitColorIndex(i);
  const style = locked ? 'background:var(--border);color:var(--ink-faint)' : `background:${BAR_CHIP_COLORS[c]};color:${ICON_INKS[c]}`;
  return `<span class="rp-reading-icon" style="${style}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TRAIT_ICONS[key] || ''}</svg></span>`;
}
function traitReadings(traits, scores, locked) {
  const items = traits.map((t, i) => ({ t, i })).filter(({ t }) => TRAIT_READINGS[t.key] && (locked || typeof scores[t.key] === 'number')).map(({ t, i }) => {
    const level = locked ? null : traitLevel(scores[t.key]);
    const levelTag = locked
      ? `<span class="rp-lock-tag" role="img" aria-label="Locked">${LOCK_TAG.replace('%', '')}</span>`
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
  if (!traits || !traits.length) return '';
  const hasScores = traits.some((t) => typeof scores[t.key] === 'number');
  // Tick marks at 25/50/75% across the arc (center 100,100, radius 80).
  const ticks = [45, 90, 135].map((deg) => `<path d="M11 100H29" transform="rotate(${deg} 100 100)" stroke="var(--white)" stroke-width="3"/>`).join('');
  // Locked: plain grey, per explicit request, so color is part of what gets
  // unlocked. Unlocked: the 5 traits bars' palette (BAR_COLORS + pale
  // BAR_CHIP_COLORS), shifted each row of 4 so colors don't line up in
  // columns.
  const gauge = (score, i, average) => {
    const c = (i + Math.floor(i / 4)) % BAR_COLORS.length;
    const color = locked ? 'var(--ink-faint)' : BAR_COLORS[c];
    const track = locked ? 'var(--border)' : BAR_CHIP_COLORS[c];
    return `
      <div class="rp-gauge-chart">
        <svg viewBox="-8 -8 216 137" aria-hidden="true">
          <path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="${color}" stroke-opacity="${locked ? 0.3 : 0.55}" stroke-width="20" stroke-linecap="round"/>
          <path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="var(--white)" stroke-width="16" stroke-linecap="round"/>
          <path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="${track}" stroke-width="16" stroke-linecap="round"/>
          ${locked ? gaugeZone(score, color) : gaugeFill(score, color)}
          ${ticks}
          ${gaugeAverage(average)}
          ${locked ? '' : gaugeMarker(score)}
          <text x="20" y="124" text-anchor="middle">Low</text><text x="180" y="124" text-anchor="middle">High</text>
        </svg>
        ${locked ? `<span class="rp-lock-tag rp-gauge-tag" role="img" aria-label="Your score is locked">${LOCK_TAG}</span>` : `<span class="rp-gauge-tag rp-gauge-value">${typeof score === 'number' ? `${score}%` : '–'}</span>`}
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
if (typeof window !== 'undefined') {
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
}

// ---- Section One: Character Traits ----
// The five-scales intro and bars, then the 12 trait gauges. Its own lockable,
// unlocked by the personal profile (what its "Unlock now" cards sell).
// The bars are free: exact scores for everyone, shared links included. Only
// the gauges lock (grey, rough zones); shared links don't get them at all.
function sectionOne({ data, typeLabel, pcts, traitScores, resultId, shared, locked }) {
  const a = data.areas;
  const traitBars = AREA_ORDER.map((key, i) => traitSlider(
    i + 1, AREA_LABELS[key], pcts[key],
    BAR_COLORS[i % BAR_COLORS.length], BAR_CHIP_COLORS[i % BAR_CHIP_COLORS.length],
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
    <div class="rp-body rp-after-bars">${(a.body || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
    ${shared ? '' : traitGaugesCard(a.traits12, traitScores, resultId, locked)}`;
}

function renderHero(data, typeKey, typeLabel, pcts, traitScores, resultId, shared) {
  const h = data.hero;
  const one = { data, typeLabel, pcts, traitScores, resultId, shared };
  return `
    <section class="rp-band rp-band-hero">
      <svg class="rp-hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,50 C260,115 460,5 720,45 C980,85 1180,10 1440,55 L1440,120 L0,120 Z" style="fill:var(--white);"></path>
      </svg>
      <div class="rp-hero-float">${illustrationSlot('hero', 'float')}</div>
      <div class="rp-band-inner">
        <div class="rp-hero-head">
          <div class="rp-hero-top-row">
            <div class="rp-hero-top-block">
              <h1 class="rp-hero-type-title"><span class="rp-hero-type-lead">Your answers show signs of:</span> <span class="rp-hero-type-emphasis">${escapeHtml(typeLabel)} ADHD</span></h1>
              <p class="rp-hero-disclaimer">⚠️ ${escapeHtml(DISCLAIMER)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="rp-band rp-band-a rp-hero-body-band">
      <div class="rp-band-inner">
        <div class="rp-hero-text-col">
          ${lockable({
            key: `${typeKey}:intro`,
            product: `type_guide_${typeKey}`,
            shared,
            hasLockedCopy: !!h.locked_sections,
            renderUnlocked: () => introWithImage(h.sections) + (shared ? '' : introWindow('upgrade', resultId)),
            renderLocked: () => introWithImage(h.locked_sections) + (shared ? '' : introWindow('unlock', resultId)),
          })}
          ${lockable({
            key: `${typeKey}:character-traits`,
            product: 'personal_profile',
            shared,
            hasLockedCopy: true,
            renderUnlocked: () => sectionOne({ ...one, locked: false }),
            renderLocked: () => sectionOne({ ...one, locked: true }),
          })}
        </div>
      </div>
    </section>`;
}

// ---- areas (section 1 in the numbered sequence) ----
// Write-ups only: the five-scales intro and bars live in sectionOne().
// Wave edge for the full-window tinted section: related to the hero's wave
// but its own curve, with a slightly deeper yellow ribbon between the white
// page and the section's pale yellow (the hero's own background). The bottom edge is the same drawing turned 180deg.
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
  style: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>' },
};
function iconTile(icon) {
  const ic = TITLED_ICONS[icon];
  return `<span class="rp-reading-icon" style="background:${ic.bg};color:${ic.ink}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic.svg}</svg></span>`;
}
function titledGrid(items, icon) {
  if (!items || !items.length) return '';
  const mark = iconTile(icon);
  return `<div class="rp-feature-grid rp-titled-grid">${items.map((i) => `
          <div class="rp-feature-item">${mark}<div><h4 class="rp-titled-title">${escapeHtml(i.title)}</h4><p class="rp-titled-text">${escapeHtml(i.text)}</p></div></div>`).join('')}</div>`;
}
// Upgrade window closing the unlocked Career and Growth sections: tag, title,
// one line, icon rows, arrow button. Sells the Complete bundle, so each row names
// something that bundle really includes, and it's hidden for its owners.
const CAREER_WINDOW_ITEMS = [
  { icon: 'career', title: 'Work and study guide', text: 'See how your ADHD type shows up at work and what can help you through the day.' },
  { icon: 'guides', title: 'All 3 type guides', text: 'Read about all three ADHD types, and better understand colleagues who work differently from you.' },
  { icon: 'prep', title: 'Assessment prep', text: 'Get your thoughts in order before you talk to a professional about ADHD.' },
  { icon: 'pdf', title: 'PDF download', text: 'Keep your full report and come back to it whenever you need it.' },
];
// Same bundle, minus the work guide, which belongs to Career.
const GROWTH_WINDOW_ITEMS = CAREER_WINDOW_ITEMS.slice(1);
// `copyHtml` is fixed markup from this file, never user data.
function sectionWindow({ title, copyHtml, items }, resultId) {
  if (!ownsAnyProduct() || ownsProduct('complete')) return '';
  return `
    <div class="rp-intro-window rp-career-window">
      <span class="rp-intro-window-tag">Upgrade now</span>
      <h3 class="rp-intro-window-title">${escapeHtml(title)}</h3>
      <p class="rp-intro-window-copy">${copyHtml}</p>
      <div class="rp-career-window-list">${items.map((i) => `
        <div class="rp-career-window-item">${iconTile(i.icon)}<div><h4 class="rp-titled-title">${escapeHtml(i.title)}</h4><p class="rp-titled-text">${escapeHtml(i.text)}</p></div></div>`).join('')}
      </div>
      <button type="button" class="btn primary rp-intro-window-btn" onclick="window.rpUnlock && window.rpUnlock('complete','${escapeHtml(resultId)}')">Upgrade now <span aria-hidden="true">→</span></button>
    </div>`;
}
function careerWindow(resultId) {
  return sectionWindow({
    title: 'Unlock Career Potential',
    copyHtml: 'Upgrade to the <a href="#offer">Complete bundle</a> and take your career further:',
    items: CAREER_WINDOW_ITEMS,
  }, resultId);
}
function relationshipsWindow(resultId) {
  return sectionWindow({
    title: 'Unlock Relationship Potential',
    copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and grow closer to the people you love:',
    items: GROWTH_WINDOW_ITEMS,
  }, resultId);
}
function emotionsWindow(resultId) {
  return sectionWindow({
    title: 'Unlock Emotional Balance',
    copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and understand your feelings better:',
    items: GROWTH_WINDOW_ITEMS,
  }, resultId);
}
function growthWindow(resultId) {
  return sectionWindow({
    title: 'Unlock Growth Potential',
    copyHtml: 'Upgrade to the <strong>Complete bundle</strong> and keep growing:',
    items: GROWTH_WINDOW_ITEMS,
  }, resultId);
}
// A locked Career or Growth list: its real heading, then blurred stand-in items with an
// unlock card on top (no card when `copy` is null). The stand-ins are filler, so the real items are never in
// the DOM.
const BLURRED_ITEMS = [
  { title: 'Lorem ipsum dolor', text: 'Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna.' },
  { title: 'Tempor incididunt', text: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { title: 'Magna aliqua', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.' },
];
function blurredList(heading, count, icon, copy, resultId) {
  const items = Array.from({ length: count }, (_, i) => BLURRED_ITEMS[i % BLURRED_ITEMS.length]);
  return `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
        <div class="rp-blurred">
          <div class="rp-blurred-items" aria-hidden="true">${titledGrid(items, icon)}</div>
          ${copy ? chartGateCard(resultId, copy) : ''}
        </div>`;
}
// A list where only the first `free` items are readable while locked: those
// items, then blurred stand-ins for the rest under one unlock card (no card
// when `copy` is null). As with blurredList, the hidden items are never in
// the DOM.
function partialList(heading, items, icon, free, copy, resultId) {
  const hidden = items.length - free;
  if (hidden <= 0) return `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
        ${titledGrid(items, icon)}`;
  const stand = Array.from({ length: hidden }, (_, i) => BLURRED_ITEMS[i % BLURRED_ITEMS.length]);
  return `
        <h3 class="rp-sub-h3">${escapeHtml(heading)}</h3>
        <div class="rp-partial">
          ${titledGrid(items.slice(0, free), icon)}
          <div class="rp-blurred">
            <div class="rp-blurred-items" aria-hidden="true">${titledGrid(stand, icon)}</div>
            ${copy ? chartGateCard(resultId, copy.replace('{n}', hidden)) : ''}
          </div>
        </div>`;
}
// How many weaknesses stay readable in a locked section.
const LOCKED_FREE_WEAKNESSES = 4;
const LOCKED_WEAKNESS_COPY = 'Get your personal profile to see {n} more weaknesses.';

// Lockable, unlocked by the personal profile. Strengths are free. Locked: the
// first 4 weaknesses are readable and the rest blurred; career ideas and work
// styles are blurred, each with an unlock card, then the same 'unlock' window
// as the locked Introduction. Shared links get the strengths and the first 4
// weaknesses only.
function renderAreas(data, def, typeKey, resultId, shared) {
  const c = data.career;
  const head = `
        ${chapterHead(def.id, 'Section Two', def.heading)}
        ${SECTION_IMAGE}`;
  const intro = c ? `
        <div class="rp-body">${c.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>` : '';
  const free = c ? `
        <h3 class="rp-sub-h3">Your Strengths</h3>
        ${titledGrid(c.strengths, 'ok')}
        <h3 class="rp-sub-h3">Your Weaknesses</h3>
        ${titledGrid(c.weaknesses, 'warn')}` : '';
  const freeLocked = c ? `
        <h3 class="rp-sub-h3">Your Strengths</h3>
        ${titledGrid(c.strengths, 'ok')}
        ${shared ? `<h3 class="rp-sub-h3">Your Weaknesses</h3>
        ${titledGrid(c.weaknesses.slice(0, LOCKED_FREE_WEAKNESSES), 'warn')}`
    : partialList('Your Weaknesses', c.weaknesses, 'warn', LOCKED_FREE_WEAKNESSES, LOCKED_WEAKNESS_COPY, resultId)}` : '';
  // Data files without career copy yet keep the earlier trait write-ups.
  const paid = () => (c ? `
        <h3 class="rp-sub-h3">Career Ideas You Might Love</h3>
        ${titledGrid(c.careers, 'career')}
        <h3 class="rp-sub-h3">Work Styles that Suit You</h3>
        ${titledGrid(c.work_styles, 'style')}`
    : (data.areas.traits || []).map((t, i) => traitCard(i + 1, t)).join('')
      + (data.areas.traits12 ? traitsTwelveBlock(data.areas.traits12_heading, data.areas.traits12_intro, data.areas.traits12) : ''));
  // Career Ideas is blurred with no card of its own: Career keeps two cards,
  // on the weaknesses above and on Work Styles below.
  const paidLocked = () => blurredList('Career Ideas You Might Love', c.careers.length, 'career', null, resultId)
    + blurredList('Work Styles that Suit You', c.work_styles.length, 'style', `Get your personal profile to see ${c.work_styles.length} work styles that bring out your best.`, resultId)
    + introWindow('unlock', resultId);
  return `
    <section class="${bandClass(def)} rp-band-wave">${waveEdge('top')}${waveEdge('bottom')}
      <div class="rp-band-inner">
        ${lockable({
          key: `${typeKey}:career`,
          product: def.product,
          shared,
          hasLockedCopy: !!c,
          renderUnlocked: () => head + intro + free + paid() + (shared ? '' : careerWindow(resultId)),
          renderLocked: () => head + intro + freeLocked + (shared ? '' : paidLocked()),
        })}
      </div>
    </section>`;
}

// ---- Growth, Relationships, Emotions ----
// Same layout and the same locked/unlocked states as Career. Copy: the data
// file's `growth` / `relationships` / `emotions`, each
// { intro: [...], lists: [{ heading, icon, items, locked_copy }] }.
// Lists with a `locked_copy` are blurred while locked; "{n}" in it becomes the
// number of items. `locked_card: false` keeps the blur but drops that list's
// unlock card. The others are free. `wave` gives the yellow wavy band
// Career uses, so the sections alternate yellow and white.
function renderListSection(copy, def, { label, key, windowHtml, wave }, resultId) {
  const head = `
        ${chapterHead(def.id, label, def.heading)}
        ${SECTION_IMAGE}`;
  const intro = copy ? `
        <div class="rp-body">${copy.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>` : '';
  const lists = (locked) => (copy ? copy.lists : []).map((l) => (locked && l.locked_free != null
    ? partialList(l.heading, l.items, l.icon, l.locked_free, l.locked_copy, resultId)
    : locked && l.locked_copy
    ? blurredList(l.heading, l.items.length, l.icon, l.locked_card === false ? null : l.locked_copy.replace('{n}', l.items.length), resultId)
    : `
        <h3 class="rp-sub-h3">${escapeHtml(l.heading)}</h3>
        ${titledGrid(l.items, l.icon)}`)).join('');
  return `
    <section class="${bandClass(def)}${wave ? ' rp-band-wave">' + waveEdge('top') + waveEdge('bottom') : '">'}
      <div class="rp-band-inner">
        ${lockable({
          key,
          product: def.product,
          shared: false, // not part of shared links
          hasLockedCopy: !!copy,
          renderUnlocked: () => head + intro + lists(false) + (copy ? windowHtml() : ''),
          renderLocked: () => head + intro + lists(true) + introWindow('unlock', resultId),
        })}
      </div>
    </section>`;
}
function renderGrowth(data, def, typeKey, resultId) {
  return renderListSection(data.growth, def, { label: 'Section Three', key: `${typeKey}:growth`, windowHtml: () => growthWindow(resultId) }, resultId);
}
function renderRelationships(data, def, typeKey, resultId) {
  if (!data.relationships) return '';
  return renderListSection(data.relationships, def, { label: 'Section Four', key: `${typeKey}:relationships`, windowHtml: () => relationshipsWindow(resultId), wave: true }, resultId);
}
function renderEmotions(data, def, typeKey, resultId) {
  if (!data.emotions) return '';
  return renderListSection(data.emotions, def, { label: 'Section Five', key: `${typeKey}:emotions`, windowHtml: () => emotionsWindow(resultId) }, resultId);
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
  const product = 'personal_profile';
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
            <div class="rp-offer-footer-item">${iconTile('ok')}<div><h3 class="rp-titled-title">${escapeHtml(i.title)}</h3><p class="rp-titled-text">${escapeHtml(i.text)}</p></div></div>`).join('')}
          </div>
          <div class="rp-offer-footer-buy">
            <p class="rp-offer-footer-price">${PRICES[product]} €<span>${escapeHtml(o.note)}</span></p>
            <button type="button" class="btn rp-offer-footer-btn" onclick="window.rpUnlock && window.rpUnlock('${product}','${escapeHtml(resultId)}')">${escapeHtml(o.cta)} <span aria-hidden="true">→</span></button>
          </div>
          <p class="rp-offer-footer-fineprint">${escapeHtml(o.fineprint)}</p>
        </div>
      </div>
    </footer>`;
}

function quizStartHref() {
  // Link only — the quiz start page itself is untouched (out of scope).
  return location.pathname;
}

/* ---------------- Public entry ---------------- */
// mode: { shared: boolean }
export function renderTypeResultsPage({ typeKey, typeLabel, data, overallPct, level, inattentiveScore, hyperactiveScore, pcts, traitScores }, mode = {}) {
  injectResultsStyles();
  const shared = !!mode.shared;
  const resultId = getOrCreateResultId();

  // Persist a snapshot for this result_id so a save/share link opened
  // later (same browser) can reload the same numbers — see the report
  // for what a real backend would add for cross-device sharing.
  if (!shared) {
    saveResultSnapshot(resultId, { typeKey, overallPct, level, inattentiveScore, hyperactiveScore, pcts, traitScores, savedAt: Date.now() });
  }

  // noindex both the normal and shared views of this page — results.js's
  // router is the only thing that ever toggles this, and only while this
  // screen is showing; index.html's own static meta tag is never edited.
  const robotsMeta = document.querySelector('meta[name="robots"]');
  if (robotsMeta) robotsMeta.setAttribute('content', 'noindex,nofollow');

  const areasDef = SECTION_DEFS.find((s) => s.id === 'areas');
  const growthDef = SECTION_DEFS.find((s) => s.id === 'growth');
  const relationshipsDef = SECTION_DEFS.find((s) => s.id === 'relationships');
  const emotionsDef = SECTION_DEFS.find((s) => s.id === 'emotions');

  const heroHtml = renderHero(data, typeKey, typeLabel, pcts, traitScores || {}, resultId, shared);
  const areasHtml = renderAreas(data, areasDef, typeKey, resultId, shared);

  if (shared) {
    // Shared mode: sections 1 and 3 (free parts only), no locked blocks,
    // no offer, never the name/email, ends with a link back to the quiz.
    return `
      <div class="rp-root">
        <div class="rp-shell">
          <div class="rp-main">
            ${heroHtml}
            ${areasHtml}
            <div class="rp-share-cta">
              <p class="rp-hook">What about you? <a href="${escapeHtml(quizStartHref())}">Take the free quiz</a></p>
            </div>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="rp-root">
      <div class="rp-shell">
        ${tocHtml(typeLabel, resultId)}
        <div class="rp-main">
          ${heroHtml}
          ${areasHtml}
          ${renderGrowth(data, growthDef, typeKey, resultId)}
          ${renderRelationships(data, relationshipsDef, typeKey, resultId)}
          ${renderEmotions(data, emotionsDef, typeKey, resultId)}
        </div>
      </div>
      ${renderFinalOffer(resultId)}
    </div>`;
}

export { logResultEvent, isSharedModeUrl };
