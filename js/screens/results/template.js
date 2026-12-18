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
import { getOrCreateResultId, saveResultSnapshot, buildResultUrl, logResultEvent, isSharedModeUrl } from './storage.js';
import { injectResultsStyles } from './styles.js';
import { ownsProduct, isLocalDev, getDevOverride, setDevOverride } from './unlocks.js';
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

// Centralized headings — identical across all 3 types, or a plain
// {type}/{Type} substitution, per the build spec's §4 table. The one
// exception, special.heading, is genuinely different wording per type
// and lives in each type's own data file instead (see data/inattentive.js).
// `band` picks the alternating background (a/b); `num` is the position
// shown in the numbered badge/sidebar (only the 8 real content sections
// get one — hero/save/offer/share don't, matching the reference's own
// numbering, which only counts its 4 main content blocks).
function sub(tpl, typeKey, typeLabel) {
  return tpl.replace(/\{Type\}/g, typeLabel).replace(/\{type\}/g, typeKey);
}

const SECTION_DEFS = [
  { id: 'hero', toc: false, band: 'hero' },
  { id: 'areas', toc: true, num: 1, band: 'b', tocLabel: 'Your career', heading: 'Your Career', lockedHeading: 'How your top areas connect', product: 'personal_profile' },
  { id: 'growth', toc: true, num: 2, band: 'a', tocLabel: 'Growth', heading: 'Growth' },
  { id: 'save', toc: false, band: 'a', heading: 'Save your results' },
  { id: 'type', toc: true, num: 3, band: 'a', tocLabel: 'Your type', headingTpl: 'What is the {type} type of ADHD?', lockedHeadingTpl: 'Why the {type} type is often missed', product: 'type_guide' },
  { id: 'special', toc: true, num: 4, band: 'b', tocLabel: 'Why missed', lockedHeading: 'Going deeper', product: 'type_guide' },
  { id: 'work', toc: true, num: 5, band: 'a', tocLabel: 'Work & study', headingTpl: 'How the {type} type shows up at work and study', lockedHeading: 'What helps at work', product: 'type_guide' },
  { id: 'daily', toc: true, num: 6, band: 'b', tocLabel: 'Daily life', heading: 'How it affects daily life, time and money', lockedHeading: 'What helps day to day', product: 'type_guide' },
  { id: 'relationships', toc: true, num: 7, band: 'a', tocLabel: 'Relationships', heading: 'How it affects relationships', lockedHeading: 'Relationship pitfalls and how to explain it', product: 'type_guide' },
  { id: 'emotions', toc: true, num: 8, band: 'b', tocLabel: 'Emotions', heading: 'How it affects emotions and self-image', lockedHeading: 'What helps when it hits', product: 'type_guide' },
  { id: 'assessment', toc: true, num: 9, band: 'a', tocLabel: 'Assessment', heading: 'Should you get assessed for ADHD?', lockedHeading: 'Prepare for your assessment', product: 'assessment_prep' },
  { id: 'offer', toc: false, band: 'offer', heading: 'Unlock your full results' },
  { id: 'share', toc: false, band: 'b', heading: 'Save or share your results' },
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

function sectionHead(def, headingText) {
  const num = def.num ? `<span class="rp-section-num">${def.num}</span>` : '';
  return `<div class="rp-section-head" id="${def.id}"><h2 class="rp-h2">${num}${escapeHtml(headingText)}</h2></div>`;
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
// Locked: grey bricks with a blurred rough zone and a lock tag instead of the
// number; positions go through scoreZone so the exact score stays out of the
// DOM.
const BRICK_COUNT = 24;
function traitBricks(pct, locked) {
  const filled = Math.round((pct / 100) * BRICK_COUNT);
  const mid = scoreZone(pct);
  return Array.from({ length: BRICK_COUNT }, (_, i) => {
    if (!locked) return `<span class="rp-brick${i < filled ? ' filled' : ''}"></span>`;
    const dist = Math.abs(((i + 0.5) / BRICK_COUNT) * 100 - mid);
    return `<span class="rp-brick locked${dist <= 8 ? ' zone' : dist <= 14 ? ' zone-edge' : ''}"></span>`;
  }).join('');
}
function traitSlider(num, name, pct, color, chipColor, tooltipText, locked) {
  const at = locked ? scoreZone(pct) : pct;
  const value = locked
    ? `<span class="rp-lock-tag" role="img" aria-label="Your score is locked">${LOCK_TAG}</span>`
    : `<span class="rp-slider-pct">${pct}%</span>`;
  const open = num === 1;
  return `
    <button type="button" class="rp-slider-row${open ? ' active' : ''}${locked ? ' locked' : ''}" aria-expanded="${open}" aria-controls="rp-slider-panel-${num}" style="--at:${at};--c:${color};" onmouseenter="window.rpSelectTrait(this, true)" onfocus="window.rpSelectTrait(this, true)" onclick="window.rpSelectTrait(this)">
      <span class="rp-slider-title">${value}<span>${escapeHtml(name)}</span></span>
      <span class="rp-slider-track">${traitBricks(pct, locked)}</span>
      <span class="rp-slider-ends"><span>Low</span><span>High</span></span>
    </button>
    <div class="rp-slider-panel${open ? ' active' : ''}${locked ? ' locked' : ''}" id="rp-slider-panel-${num}" style="--c:${color};--chip:${chipColor};">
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

// icon: 'ok' (green check, strengths) | 'warn' (amber "!", challenges) |
// 'chip' (plain accent chip square, neutral signs/locked items) — see
// styles.js's .rp-feature-icon comment for why these 3, not one style.
const ICONS = {
  ok: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3 3 7-7" stroke="#3f8f6e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  warn: `<svg width="3" height="11" viewBox="0 0 3 11" fill="none"><rect width="3" height="7" rx="1.5" fill="#8a6d1a"/><circle cx="1.5" cy="9.5" r="1.5" fill="#8a6d1a"/></svg>`,
};
function featureIcon(type) {
  if (type === 'chip') return `<span class="rp-feature-icon chip" aria-hidden="true"></span>`;
  return `<span class="rp-feature-icon ${type}" aria-hidden="true">${ICONS[type]}</span>`;
}
function featureGrid(items, icon) {
  if (!items || !items.length) return '';
  return `<div class="rp-feature-grid">${items.map((i) => `<div class="rp-feature-item">${featureIcon(icon)}<span>${escapeHtml(i)}</span></div>`).join('')}</div>`;
}

function listBlock(items) {
  return featureGrid(items, 'chip');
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

// Plain neutral 2-column card grid (no icon, thin top-border divider) —
// matches a reference layout the user supplied, used only for the type
// section's list_items (renderSimpleSection below), not listBlock's
// other callers (emotions' quoted list stays on the icon/chip style).
function plainCardGrid(items) {
  if (!items || !items.length) return '';
  return `<div class="rp-plain-grid">${items.map((i) => `<div class="rp-plain-card"><span>${escapeHtml(i)}</span></div>`).join('')}</div>`;
}

function strengthsChallenges(strengths, challenges) {
  return `
    <h3 class="rp-sub-h3">Strengths</h3>
    ${featureGrid(strengths, 'ok')}
    <h3 class="rp-sub-h3">Challenges</h3>
    ${featureGrid(challenges, 'warn')}`;
}

// Locked block: the real locked heading + its first line — required,
// always rendered, never blurred — then the SAME feature-grid shape
// used above, reused here with decorative placeholder items (never the
// real locked body, which is never sent to the browser pre-purchase),
// blurred, and ONE centered floating "Unlock now" card over the grid.
// Blurred grid + "Unlock now" overlay disabled for now, per explicit
// user request — only the heading + first-line teaser still renders.
// One-point revert: restore the commented-out block below.
function lockedBlock({ heading, firstLine }) {
  return `
    <div class="rp-locked">
      <p class="rp-locked-heading">${escapeHtml(heading)}</p>
      <p class="rp-locked-first-line">${escapeHtml(firstLine)}</p>
    </div>`;
  // const dataProduct = product === 'type_guide' ? `type_guide_${typeKey}` : product;
  // const label = UNLOCK_LABELS[product];
  // const placeholders = [
  //   'Unlocks after purchase',
  //   'This section unlocks once you get the full report',
  //   'Unlocks after purchase — full detail inside',
  //   'This part of your results is included in the full unlocked report',
  // ];
  // return `
  //   <div class="rp-locked">
  //     <p class="rp-locked-heading">${escapeHtml(heading)}</p>
  //     <p class="rp-locked-first-line">${escapeHtml(firstLine)}</p>
  //     <div class="rp-locked-grid">
  //       <div aria-hidden="true">${featureGrid(placeholders, 'chip')}</div>
  //       <div class="rp-locked-overlay">
  //         <div class="rp-locked-lock-badge"><i data-lucide="lock" width="16" height="16" color="var(--ink)"></i></div>
  //         <p class="rp-locked-overlay-title">Unlock now</p>
  //         <p class="rp-locked-overlay-copy">Get the full report to see this section in full.</p>
  //         <button type="button" class="btn primary rp-unlock-btn" data-product="${escapeHtml(dataProduct)}"
  //           onclick="window.rpUnlock && window.rpUnlock('${escapeHtml(dataProduct)}','${escapeHtml(resultId)}')">${escapeHtml(label)}</button>
  //       </div>
  //     </div>
  //   </div>`;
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
function chartGateCard(resultId) {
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
      <p class="rp-pattern-gate-copy">Get your personal profile to see your full results.</p>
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
// device that took the quiz (see storage.js). Scores go into the email only
// once unlocked. Compare scrolls to the 12-trait chart.
const ACTION_ICONS = {
  share: '<path d="M12 15V4M8 7.5 12 3.5l4 4M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/>',
  email: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  compare: '<path d="M5 20v-8M12 20V4M19 20v-5"/>',
};
function actionIcon(name) {
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ACTION_ICONS[name]}</svg>`;
}
function resultActions({ typeLabel, pcts, resultId, locked }) {
  const quizUrl = `${window.location.origin}${window.location.pathname}`;
  const intro = `My ADHD quiz result: ${typeLabel}.`;
  const scores = locked ? [] : ['', ...AREA_ORDER.map((key) => `${AREA_LABELS[key]}: ${pcts[key]}%`)];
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
// Locked: both charts are grey with rough zones only. Unlocked: colors and
// exact scores. Shared links get the locked bars and no gauges.
function sectionOne({ data, typeLabel, pcts, traitScores, resultId, shared, locked }) {
  const a = data.areas;
  const traitBars = AREA_ORDER.map((key, i) => traitSlider(
    i + 1, AREA_LABELS[key], pcts[key],
    BAR_COLORS[i % BAR_COLORS.length], BAR_CHIP_COLORS[i % BAR_CHIP_COLORS.length],
    a.tooltips[key], locked,
  )).join('');
  return `
    ${chapterHead('character-traits', 'Section One', 'Character Traits')}
    <div class="rp-body"><p>${escapeHtml(a.hook)}</p></div>
    <div class="rp-chart-panel">
      ${locked ? '<p class="rp-gauge-note">The highlight shows roughly where you land. Your exact scores are hidden.</p>' : ''}
      <div class="rp-sliders-card">
      <div class="rp-sliders">${traitBars}</div>${shared ? '' : resultActions({ typeLabel, pcts, resultId, locked })}
      </div>
      ${locked && !shared ? chartGateCard(resultId) : ''}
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
            renderLocked: () => introWithImage(h.locked_sections),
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

// ---- save (section 2) ----
function renderSave(def, resultId) {
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner">
        <h2 class="rp-h2" style="margin-bottom:var(--space-label);">${escapeHtml(def.heading)}</h2>
        <p class="rp-hook">Keep a link to this page, or share a read-only version with someone else.</p>
        <div class="rp-btn-row">
          <button type="button" class="btn primary" onclick="window.rpEmailResults && window.rpEmailResults('${escapeHtml(resultId)}')">Email me my results</button>
          <button type="button" class="btn primary" onclick="window.rpShareResults && window.rpShareResults('${escapeHtml(resultId)}')">Share</button>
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
  energy: { bg: 'var(--chip-blue)', ink: 'var(--blue-ink)', svg: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
  drain: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10.5v3"/>' },
  style: { bg: 'var(--chip-coral)', ink: 'var(--coral-ink)', svg: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>' },
};
function titledGrid(items, icon) {
  if (!items || !items.length) return '';
  const ic = TITLED_ICONS[icon];
  const mark = `<span class="rp-reading-icon" style="background:${ic.bg};color:${ic.ink}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic.svg}</svg></span>`;
  return `<div class="rp-feature-grid rp-titled-grid">${items.map((i) => `
          <div class="rp-feature-item">${mark}<div><h4 class="rp-titled-title">${escapeHtml(i.title)}</h4><p class="rp-titled-text">${escapeHtml(i.text)}</p></div></div>`).join('')}</div>`;
}
// The upgrade window closes the section, inside its yellow band: the same
// introWindow('upgrade') card as under the Introduction. Not on shared links.
function renderAreas(data, def, resultId, shared) {
  const c = data.career;
  // Data files without career copy yet keep the earlier trait write-ups.
  const body = c ? `
        <div class="rp-body">${(c.intro || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
        <h3 class="rp-sub-h3">Your Strengths</h3>
        ${titledGrid(c.strengths, 'ok')}
        <h3 class="rp-sub-h3">Your Weaknesses</h3>
        ${titledGrid(c.weaknesses, 'warn')}
        <h3 class="rp-sub-h3">Career Ideas You Might Love</h3>
        ${titledGrid(c.careers, 'career')}
        <h3 class="rp-sub-h3">Work Styles that Suit You</h3>
        ${titledGrid(c.work_styles, 'style')}`
    : (data.areas.traits || []).map((t, i) => traitCard(i + 1, t)).join('')
      + (data.areas.traits12 ? traitsTwelveBlock(data.areas.traits12_heading, data.areas.traits12_intro, data.areas.traits12) : '');
  return `
    <section class="${bandClass(def)} rp-band-wave">${waveEdge('top')}${waveEdge('bottom')}
      <div class="rp-band-inner">
        ${chapterHead(def.id, 'Section Two', def.heading)}
        ${SECTION_IMAGE}
        ${body}
        ${shared ? '' : introWindow('upgrade', resultId)}
      </div>
    </section>`;
}

// ---- growth (section 2 in the numbered sequence) ----
// White band right after the Career section's yellow one, same chapter
// heading, image and list layout as Career. Copy: the data file's `growth`
// ({ intro: [...], lists: [{ heading, icon, items }] }).
function renderGrowth(data, def) {
  const g = data.growth;
  const intro = g && g.intro ? `<div class="rp-body">${g.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>` : '';
  const lists = g && g.lists ? g.lists.map((l) => `
        <h3 class="rp-sub-h3">${escapeHtml(l.heading)}</h3>
        ${titledGrid(l.items, l.icon)}`).join('') : '';
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner">
        ${chapterHead(def.id, 'Section Three', def.heading)}
        ${SECTION_IMAGE}
        ${intro}
        ${lists}
      </div>
    </section>`;
}

// ---- generic hook/body/list section with a locked block ----
function renderSimpleSection(def, sectionData, heading, typeKey, resultId) {
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner">
        ${sectionHead(def, heading)}
        ${illustrationSlot(def.id)}
        <p class="rp-hook">${escapeHtml(sectionData.hook)}</p>
        <div class="rp-body">${(sectionData.body || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
        ${def.id === 'type' ? plainCardGrid(sectionData.list_items) : listBlock(sectionData.list_items)}
        ${lockedBlock({ heading: def.lockedHeadingTpl ? sub(def.lockedHeadingTpl, typeKey, '') : def.lockedHeading, firstLine: sectionData.locked_first_line, product: def.product, typeKey, resultId })}
      </div>
    </section>`;
}

// ---- strengths/challenges section (work, daily, relationships) ----
function renderTraitsSection(def, sectionData, heading, typeKey, resultId) {
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner">
        ${sectionHead(def, heading)}
        ${illustrationSlot(def.id)}
        <p class="rp-hook">${escapeHtml(sectionData.hook)}</p>
        ${strengthsChallenges(sectionData.strengths, sectionData.challenges)}
        ${lockedBlock({ heading: def.lockedHeading, firstLine: sectionData.locked_first_line, product: def.product, typeKey, resultId })}
      </div>
    </section>`;
}

// ---- offer block (closing banner) ----
function renderOffer(def, typeKey, typeLabel, resultId) {
  const typeGuideProduct = `type_guide_${typeKey}`;
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner rp-offer-banner">
        <h2 class="rp-h2" style="margin-bottom:var(--space-label);">${escapeHtml(def.heading)}</h2>
        <p class="rp-hook">Pick one type guide, all three, or everything including your personal profile and assessment prep.</p>
        <div class="rp-offer-grid">
          <div class="rp-offer-card">
            <span class="rp-offer-name">One type guide</span>
            <span class="rp-offer-price">€${PRICES.type_guide}</span>
            <ul class="rp-offer-includes"><li>This type's locked sections</li></ul>
            <button type="button" class="btn primary" data-product="${escapeHtml(typeGuideProduct)}" onclick="window.rpUnlock && window.rpUnlock('${escapeHtml(typeGuideProduct)}','${escapeHtml(resultId)}')">Unlock · €${PRICES.type_guide}</button>
          </div>
          <div class="rp-offer-card">
            <span class="rp-offer-name">All 3 type guides</span>
            <span class="rp-offer-price">€${PRICES.all_guides} <span class="rp-offer-separately">€${PRICES.all_guides_separately}</span></span>
            <ul class="rp-offer-includes"><li>All 3 types' locked sections</li></ul>
            <button type="button" class="btn primary" data-product="all_guides" onclick="window.rpUnlock && window.rpUnlock('all_guides','${escapeHtml(resultId)}')">Unlock · €${PRICES.all_guides}</button>
          </div>
          <div class="rp-offer-card rp-offer-emphasis">
            <span class="rp-offer-name">Complete</span>
            <span class="rp-offer-price">€${PRICES.complete} <span class="rp-offer-separately">€${PRICES.complete_separately}</span></span>
            <ul class="rp-offer-includes">
              <li><span>3 type guides</span><span>€${PRICES.all_guides_separately}</span></li>
              <li><span>Personal profile</span><span>€${PRICES.personal_profile}</span></li>
              <li><span>Assessment prep</span><span>€${PRICES.assessment_prep}</span></li>
              <li><span>PDF download</span><span>included</span></li>
            </ul>
            <button type="button" class="btn primary" data-product="complete" onclick="window.rpUnlock && window.rpUnlock('complete','${escapeHtml(resultId)}')">Unlock · €${PRICES.complete}</button>
          </div>
        </div>
        <p class="rp-offer-fineprint">Secure checkout. Instant access after purchase.</p>
      </div>
    </section>`;
}

function renderShareSection(def, resultId) {
  return `
    <section class="${bandClass(def)}">
      <div class="rp-band-inner">
        <h2 class="rp-h2" style="margin-bottom:var(--space-label);">${escapeHtml(def.heading)}</h2>
        <p class="rp-hook">Keep this link, or send a read-only copy to someone else.</p>
        <div class="rp-btn-row">
          <button type="button" class="btn primary" onclick="window.rpShareResults && window.rpShareResults('${escapeHtml(resultId)}')">Share</button>
          <button type="button" class="btn primary" onclick="window.rpEmailResults && window.rpEmailResults('${escapeHtml(resultId)}')">Email this to yourself</button>
        </div>
      </div>
    </section>`;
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
  const saveDef = SECTION_DEFS.find((s) => s.id === 'save');
  const typeDef = SECTION_DEFS.find((s) => s.id === 'type');
  const specialDef = SECTION_DEFS.find((s) => s.id === 'special');
  const workDef = SECTION_DEFS.find((s) => s.id === 'work');
  const dailyDef = SECTION_DEFS.find((s) => s.id === 'daily');
  const relDef = SECTION_DEFS.find((s) => s.id === 'relationships');
  const emoDef = SECTION_DEFS.find((s) => s.id === 'emotions');
  const assessDef = SECTION_DEFS.find((s) => s.id === 'assessment');
  const offerDef = SECTION_DEFS.find((s) => s.id === 'offer');
  const shareDef = SECTION_DEFS.find((s) => s.id === 'share');

  const heroHtml = renderHero(data, typeKey, typeLabel, pcts, traitScores || {}, resultId, shared);
  const areasHtml = renderAreas(data, areasDef, resultId, shared);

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

  const typeHeading = sub(typeDef.headingTpl, typeKey, typeLabel);
  const workHeading = sub(workDef.headingTpl, typeKey, typeLabel);

  return `
    <div class="rp-root">
      <div class="rp-shell">
        ${tocHtml(typeLabel, resultId)}
        <div class="rp-main">
          ${heroHtml}
          ${areasHtml}
          ${renderGrowth(data, growthDef)}
          ${renderSave(saveDef, resultId)}
          ${renderSimpleSection(typeDef, data.type_guide, typeHeading, typeKey, resultId)}
          <section class="${bandClass(specialDef)}">
            <div class="rp-band-inner">
              ${sectionHead(specialDef, data.special.heading)}
              ${illustrationSlot('special')}
              <p class="rp-hook">${escapeHtml(data.special.hook)}</p>
              <div class="rp-body">${data.special.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
              ${lockedBlock({ heading: specialDef.lockedHeading, firstLine: data.special.locked_first_line, product: specialDef.product, typeKey, resultId })}
            </div>
          </section>
          ${renderTraitsSection(workDef, data.work, workHeading, typeKey, resultId)}
          ${renderTraitsSection(dailyDef, data.daily, dailyDef.heading, typeKey, resultId)}
          ${renderTraitsSection(relDef, data.relationships, relDef.heading, typeKey, resultId)}
          <section class="${bandClass(emoDef)}">
            <div class="rp-band-inner">
              ${sectionHead(emoDef, emoDef.heading)}
              ${illustrationSlot('emotions')}
              <p class="rp-hook">${escapeHtml(data.emotions.hook)}</p>
              ${listBlock(data.emotions.list_items)}
              ${lockedBlock({ heading: emoDef.lockedHeading, firstLine: data.emotions.locked_first_line, product: emoDef.product, typeKey, resultId })}
            </div>
          </section>
          ${renderSimpleSection(assessDef, data.assessment, assessDef.heading, typeKey, resultId)}
          ${renderOffer(offerDef, typeKey, typeLabel, resultId)}
          ${renderShareSection(shareDef, resultId)}
        </div>
      </div>
    </div>`;
}

export { logResultEvent, buildResultUrl, isSharedModeUrl };
