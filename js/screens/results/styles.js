/* ============================================================
   Results page: its styles, as `.rp-*` classes. Added to <head> the first
   time a results screen renders, on top of index.html's own styles and
   tokens (colors, --space-flow, --space-label).
   ============================================================ */

const STYLE_ID = 'rp-results-styles';

const CSS = `
.rp-root {
  --rp-text: #3C3C3C; /* reading text: a touch softer than --ink so long paragraphs don't look dense */
  position: fixed; inset: 0;
  background: var(--white);
  z-index: 20;
  overflow-y: auto; overflow-x: hidden; /* x: the wave section's full-window background is 100vw, wider than the space beside the scrollbar */
  /* Titles set 'Fredoka' on their own rules. */
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  color: var(--ink);
}
/* The 20px side padding is what each .rp-band's -20px margin cancels, so a
   band's background reaches the screen edge on phones while its text stays in. */
/* Up to the 1024px layout below: never narrower than 95% of the window. */
.rp-shell { width: 100%; max-width: max(640px, 95vw); margin: 0 auto; padding: 0 20px 48px; box-sizing: border-box; }
.rp-h1 {
  font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 38px; line-height: 1.12;
  color: var(--ink); margin: 6px 0 10px;
}
.rp-hook { font-weight: 700; font-size: 18px; line-height: 1.45; color: var(--ink); margin: 0 0 var(--space-flow); }
/* 18px / 1.45 (26px lines). Weight 400 matters: 500 reads as cramped.
   All reading text on the page uses it. Spacing: index.html's
   --space-flow between paragraphs and between a paragraph and any chart,
   image or card; --space-label from a label/sub-heading to its content. */
.rp-body p { font-weight: 400; font-size: 18px; line-height: 1.45; color: var(--rp-text); margin: 0 0 var(--space-flow); }
.rp-sub-h3 { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 22px; color: var(--ink); margin: var(--space-flow) 0 var(--space-label); }

/* Placeholder box for an illustration. */
.rp-illustration {
  height: 260px; display: flex; align-items: center; justify-content: center;
  border-radius: 20px; background: var(--card);
  color: var(--ink-faint); font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: .03em;
  margin: var(--space-flow) 0;
}

.rp-band.rp-hero-body-band { padding-top: 28px; }
/* Adds to the band's own bottom padding for a clear break before the next
   section. */
.rp-hero-text-col { margin: 0 0 24px; }
.rp-hero-text-col .rp-body { margin: 0; }
.rp-hero-section .rp-h2 { margin-bottom: var(--space-label); }
.rp-hero-section + .rp-hero-section { margin-top: 36px; }
/* Locked/unlocked sections + their localhost-only dev toggle, pinned to
   the section's top-right corner beside its first heading. */
.rp-lockable { position: relative; }
.rp-dev-lock-toggle {
  position: absolute; top: 2px; right: 0; z-index: 5; cursor: pointer;
  padding: 7px 12px; border: 2px dashed var(--ink); border-radius: 999px;
  background: var(--white); color: var(--ink); font-weight: 700; font-size: 12px;
}
/* The longer upgrade card (template.js's sectionWindow): centered, slightly
   narrower than the text, accent top edge. */
.rp-intro-window {
  position: relative; overflow: hidden; width: 94%; max-width: 760px; margin: 36px auto 0; padding: 26px 20px 30px; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  background: var(--white); border-top: 5px solid var(--accent-alt-deep); border-radius: 18px;
  box-shadow: 0 18px 50px rgba(0,0,0,.13), 0 2px 8px rgba(0,0,0,.05);
}
.rp-intro-window-tag {
  margin-top: 18px; padding: 6px 14px; border-radius: 999px; background: var(--chip-yellow);
  color: var(--marigold-800); font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: .04em;
}
.rp-intro-window-title { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 24px; line-height: 1.2; color: var(--ink); margin: 10px 0 8px; }
.rp-intro-window-copy { font-weight: 500; font-size: 16px; line-height: 1.6; color: var(--ink); max-width: 600px; margin: 0 0 20px; text-wrap: balance; }
.btn.rp-intro-window-btn { width: auto; padding: 15px 38px; font-size: 16px; border-radius: 999px; }
/* Closing offer (template.js's renderFinalOffer): a full-width footer under
   the whole page, sidebar included. A wave like the hero's leads from the
   white page into a deeper yellow than the section bands; the text uses the
   page's titled-list style, and the button is dark so it stands out on yellow. */
.rp-offer-footer { position: relative; background: var(--marigold-100); padding: 0 20px 48px; }
.rp-offer-footer-wave { display: block; width: calc(100% + 40px); height: 56px; margin: 0 -20px; background: var(--white); }
.rp-offer-footer-inner { max-width: 1120px; margin: 0 auto; padding-top: 12px; display: flex; flex-direction: column; gap: 28px; }
.rp-illustration.rp-offer-footer-image { width: 100%; height: 220px; margin: 0; background: var(--white); border: 2px solid var(--marigold-300); border-radius: 24px; box-sizing: border-box; }
.rp-offer-footer-tag {
  display: inline-block; padding: 6px 14px; border-radius: 999px; background: var(--white);
  color: var(--marigold-800); font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: .04em;
}
.rp-offer-footer-title { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 32px; line-height: 1.15; color: var(--ink); margin: 14px 0 12px; }
.rp-offer-footer-title::after { content: ''; display: block; width: 64px; height: 6px; margin-top: 14px; border-radius: 999px; background: var(--marigold-500); }
.rp-offer-footer-copy { font-size: 17px; line-height: 1.6; color: var(--rp-text); margin: 0 0 var(--space-flow); max-width: 560px; }
.rp-offer-footer-list { display: grid; gap: 18px; margin: 0 0 var(--space-flow); }
.rp-offer-footer-item { display: flex; align-items: flex-start; gap: 14px; }
.rp-offer-footer-item .rp-reading-icon { background: var(--white); }
.rp-offer-footer-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; }
.rp-offer-footer-price { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 44px; line-height: 1; color: var(--ink); margin: 0; }
.rp-offer-footer-price span { display: block; margin-top: 6px; font-family: 'Inter', sans-serif; font-weight: 600; font-size: 13px; color: var(--marigold-800); }
.btn.rp-offer-footer-btn { width: auto; gap: 10px; padding: 0 32px; border-radius: 999px; background: var(--ink); color: var(--white); }
.rp-offer-footer-fineprint { font-size: 13px; font-weight: 500; color: var(--marigold-800); margin: 18px 0 0; }
/* Locked lists (Career, Growth, Relationships, Emotions): blurred stand-in items with the unlock card on top. */
.rp-blurred { position: relative; margin: 0 0 var(--space-flow); }
.rp-blurred-items { filter: blur(5px); opacity: .75; user-select: none; pointer-events: none; }
.rp-blurred .rp-titled-grid { margin: 0; }
/* Partly locked list: readable items, then the blurred rest, at the list's own row gap. */
.rp-partial > .rp-titled-grid { margin-bottom: 22px; }
/* Executive Dysfunction sub-areas: level bar + line, Things to Try Now list, note. */
.rp-exec-area + .rp-exec-area { margin-top: calc(var(--space-flow) + 12px); padding-top: var(--space-flow); border-top: 1px solid var(--border); }
.rp-exec-area + .rp-exec-area > .rp-sub-h3 { margin-top: 0; }
.rp-exec-level { display: flex; align-items: center; gap: 14px; margin: 0 0 var(--space-label); }
.rp-exec-bar { flex: none; display: inline-flex; gap: 4px; }
.rp-exec-bar i { display: block; width: 26px; height: 8px; border-radius: 999px; background: var(--track); }
.rp-exec-bar i.on { background: var(--marigold-500); }
.rp-exec-level-line { margin: 0; font-weight: 800; font-size: 18px; line-height: 1.35; color: var(--ink); }
.rp-body p.rp-exec-try-lead { margin-bottom: var(--space-label); font-weight: 700; }
.rp-exec-try { list-style: none; margin: 0 0 var(--space-flow); padding: 0; display: grid; gap: 12px; }
.rp-exec-try li { display: flex; align-items: center; gap: 14px; font-size: 17px; line-height: 1.45; color: var(--rp-text); }
.rp-exec-try .rp-reading-icon { width: 32px; height: 32px; border-radius: 10px; }
.rp-exec-try .rp-reading-icon svg { width: 18px; height: 18px; }
.rp-exec-blurred { min-height: 340px; }
.rp-exec-note { margin: var(--space-flow) 0; font-size: 14px; font-weight: 500; line-height: 1.5; color: var(--ink-soft); }
/* Cards built on the sub quiz card (js/subquiz/entry.js), which sets their
   size: the guide windows (guideWindow.js) and the profile windows. */
.rp-section-windows { display: grid; gap: 36px; margin-top: 36px; }
.rp-toolkit { scroll-margin-top: 60px; } /* clear of the phone menu bar */
.rp-profile-window { margin-top: 36px; }
.rp-profile-window .rp-illustration { width: 100%; max-width: 300px; height: 100%; margin: 0 auto; border: 2px solid var(--border); box-sizing: border-box; }
.rp-guide-cover > div { position: relative; height: 100%; aspect-ratio: 536 / 760; margin: 0 auto; transform: rotate(3deg); }
.rp-guide-cover img { display: block; width: 100%; height: 100%; border-radius: 6px 12px 12px 6px; box-shadow: 0 14px 30px rgba(0,0,0,.18), 0 2px 6px rgba(0,0,0,.08); }
.rp-guide-window .btn.quiet:disabled { opacity: .55; cursor: default; }
.rp-guide-lock { position: absolute; right: -16px; bottom: -14px; display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: var(--accent); color: var(--ink); border: 4px solid var(--white); }
.rp-exec-check-art .rp-guide-lock svg { width: 24px; height: 24px; margin: 0; }
.rp-blurred .rp-pattern-gate-card { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: calc(100% - 16px); max-width: 520px; margin: 0; }
/* Career and Growth's upgrade window: same card, no image, a list of what's in it. */
.rp-career-window .rp-intro-window-tag { margin-top: 6px; }
.rp-career-window a { color: var(--ink); font-weight: 700; text-decoration: underline; text-decoration-color: var(--accent-alt-deep); text-decoration-thickness: 2px; text-underline-offset: 4px; }
.rp-career-window-list { display: grid; gap: 22px; width: 100%; max-width: 540px; margin: 8px 0 var(--space-flow); text-align: left; }
.rp-career-window .btn { gap: 10px; }
.rp-career-window .rp-titled-text { text-wrap: pretty; }
.rp-career-window-item { display: flex; align-items: flex-start; gap: 18px; }
.rp-career-window .rp-reading-icon { width: 52px; height: 52px; border-radius: 16px; }
.rp-career-window .rp-reading-icon svg { width: 28px; height: 28px; }
/* 12 character traits chart: small multiples, 2 columns on phones and 4 on
   desktop, with the shared "Unlock now" gate placed below the grid. */
.rp-gauge-label { display: inline-block; margin: 0 0 var(--space-label); padding: 5px 12px; border-radius: 999px; background: var(--marigold-100); color: var(--marigold-800); font-weight: 700; font-size: 13px; line-height: 1.3; }
.rp-gauge-legend { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 0 0 10px; font-weight: 600; font-size: 13px; color: var(--ink); }
.rp-gauge-legend span { display: inline-flex; align-items: center; gap: 7px; }
.rp-gauge-legend i { display: block; border-radius: 999px; }
.rp-gauge-legend i.you { width: 13px; height: 13px; background: var(--ink); }
.rp-gauge-legend i.you.locked { width: 20px; height: 9px; background: var(--ink-faint); filter: blur(1px); }
.rp-gauge-legend i.avg { width: 0; height: 0; border-radius: 0; border: 6px solid transparent; border-top: 10px solid var(--ink-faint); border-bottom: 0; }
.rp-gauge-compare { margin: 2px 0 0; text-align: center; font-weight: 500; font-size: 12px; line-height: 1.4; color: var(--ink-soft); }
.rp-gauge-note { margin: 0 0 var(--space-label); font-weight: 500; font-size: 14px; color: var(--ink-soft); }
.rp-gauge-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 18px; }
.rp-gauge { display: flex; flex-direction: column; justify-content: flex-end; }
.rp-gauge-name { text-align: center; margin: 0 0 6px; font-weight: 700; font-size: 14px; line-height: 1.3; color: var(--ink); }
.rp-gauge-chart { position: relative; width: 100%; max-width: 186px; margin: 0 auto; }
.rp-gauge-zone { filter: blur(2px); }
.rp-gauge-chart > svg { display: block; width: 100%; height: auto; }
.rp-gauge-chart text { font-size: 15px; font-weight: 500; fill: var(--ink-faint); }
.rp-lock-tag {
  flex-shrink: 0; display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 9px; border-radius: 999px; background: var(--ink); color: var(--white); font-weight: 700; font-size: 13px; line-height: 1.3;
}
.rp-gauge-tag { position: absolute; left: 50%; bottom: 22%; transform: translateX(-50%); }
.rp-gauge-value { font-weight: 800; font-size: 19px; line-height: 1.3; color: var(--ink); }
.rp-readings { margin-top: var(--space-flow); padding-top: var(--space-flow); border-top: 1px solid var(--border); }
.rp-readings-label { margin: 12px 0 var(--space-flow); padding: 8px 20px; font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 19px; line-height: 1.2; }
.rp-readings-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px 32px; }
.rp-reading-title { margin: 0; font-weight: 800; font-size: 16px; line-height: 1.35; color: var(--ink); }
.rp-reading { display: flex; align-items: flex-start; gap: 14px; }
.rp-reading-body { min-width: 0; }
.rp-reading-icon { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; }
.rp-reading-icon svg { width: 22px; height: 22px; }
.rp-reading-level { color: var(--marigold-800); }
.rp-reading-text { margin: 4px 0 0; font-weight: 500; font-size: 14px; line-height: 1.55; color: var(--ink-soft); }
.rp-readings.locked { margin-bottom: var(--space-flow); }
.rp-readings.locked .rp-reading-title .rp-lock-tag { vertical-align: middle; }
.rp-readings.locked .rp-reading-text { filter: blur(4px); user-select: none; pointer-events: none; }
/* Image placeholder after the Introduction: full text width,
   taller on desktop (2:1 at 900px wide) — see the 1024px media query. */
.rp-illustration.rp-intro-image { height: 320px; margin: var(--space-flow) 0; border: 2px solid var(--border); box-sizing: border-box; }

/* ---- Bands: one full-width background block per section ----  */
.rp-band {
  padding: 34px 20px 50px;
  margin: 0 -20px;
  position: relative;
}
.rp-band.rp-band-cut { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 18px), 0 100%); }
/* --rp-band-bg repeats the band's background, for shapes that must match it. */
.rp-band.rp-band-a { background: var(--white); --rp-band-bg: var(--white); }
.rp-band.rp-band-b { background: var(--card); --rp-band-bg: var(--card); }
/* Section after Section One: the whole page changes to pale
   yellow with wavy edges in the hero's style (template.js's waveEdge). --wave is the
   height of each edge. The fill and edges are 100vw wide so they span the
   full window, behind the sidebar, while the text stays in its column;
   --shift is how far the window's center sits from this column's center
   (see the 1024px query). .rp-root hides the sideways overflow. */
.rp-band.rp-band-wave {
  --wave: 64px; --shift: 0px; --rp-band-bg: var(--marigold-50);
  background: none; z-index: 0; clip-path: none;
  padding-top: calc(var(--wave) + 24px); padding-bottom: calc(var(--wave) + 30px);
}
.rp-band-wave::before, .rp-wave-edge { position: absolute; z-index: -1; left: calc(50% + var(--shift)); width: 100vw; margin-left: -50vw; }
/* 1px overlap so no hairline shows between the fill and the edges. */
.rp-band-wave::before { content: ''; top: calc(var(--wave) - 1px); bottom: calc(var(--wave) - 1px); background: var(--rp-band-bg); }
.rp-wave-edge { display: block; height: var(--wave); }
.rp-wave-edge-top { top: 0; }
.rp-wave-edge-bottom { bottom: 0; transform: rotate(180deg); }
.rp-band-inner { max-width: 720px; margin: 0 auto; position: relative; }

.rp-section-head { display: flex; align-items: center; gap: 12px; margin: 0 0 var(--space-label); scroll-margin-top: 90px; }
h2.rp-h2 {
  font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 30px; line-height: 1.25;
  color: var(--ink); margin: 0;
}

/* Chapter-style section title ("Section One" label + large heading + accent
   rule), clearly a step above the plain h2/h3 headings. */
.rp-chapter-head { display: block; margin: 72px 0 var(--space-flow); }
.rp-band-wave .rp-chapter-head { margin-top: 0; } /* the wave already gives the space above */
/* Right after a wave band (Career -> Growth): the wave's own padding is
   already most of the gap, so a shorter top margin here. */
.rp-band-wave + .rp-band .rp-chapter-head { margin-top: 24px; }
.rp-chapter-head h2.rp-h2 { display: block; font-size: 38px; line-height: 1.15; }
.rp-chapter-head h2.rp-h2::after { content: ''; display: block; width: 72px; height: 6px; margin-top: 16px; border-radius: 999px; background: var(--accent); }
.rp-chapter-label {
  display: table; margin-bottom: 14px; padding: 7px 16px; border-radius: 999px; background: var(--chip-yellow); color: var(--marigold-800);
  font-size: 14px; line-height: 1.3; letter-spacing: .06em; text-transform: uppercase;
}

/* Text between the 5 bars and the 12 trait gauges. */
.rp-hero-text-col .rp-body.rp-after-bars { margin-top: 0; }

/* ---- Hero: the page's main title. Full window width in the closing offer's
   yellow, and the one title on the page this large. ---- */
.rp-hero { --wave: 56px; position: relative; overflow: hidden; background: var(--marigold-100); }
.rp-hero-inner { display: grid; gap: 28px; max-width: max(640px, 95vw); margin: 0 auto; padding: 44px 20px 0; box-sizing: border-box; } /* same width as .rp-shell */
/* The bar to the wiki. Looks like .site-nav in wiki/css/site.css. */
.rp-site-nav { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; max-width: max(640px, 95vw); margin: 0 auto; padding: 28px 20px 0; box-sizing: border-box; }
.rp-site-nav a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; font-size: 15px; color: var(--ink); text-decoration: none; }
.rp-site-nav a:hover, .rp-site-nav a[aria-current] { color: var(--marigold-800); box-shadow: inset 0 -3px 0 var(--marigold-500); }
.rp-site-nav .rp-site-logo { margin-right: auto; font: 700 22px 'Fredoka', sans-serif; }
.rp-site-nav .rp-site-logo:hover { color: var(--ink); box-shadow: none; }
@media (max-width: 519px) { .rp-site-nav .rp-site-logo { flex-basis: 100%; } }
.rp-site-nav + .rp-hero-inner { padding-top: 28px; }
/* Sized by the window's width, so the longest word fits its line on any phone. */
.rp-hero-title { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: clamp(44px, 15.5vw, 96px); line-height: 1; letter-spacing: -.01em; color: var(--ink); margin: 0; }
.rp-hero-lead { display: block; margin: 0 0 14px; font-weight: 600; font-size: 21px; line-height: 1.3; letter-spacing: 0; color: var(--marigold-800); }
/* The yellow line under every section title, here as a pen stroke. */
.rp-hero-mark { position: relative; display: table; padding-bottom: .2em; }
.rp-hero-mark svg { position: absolute; left: 0; bottom: 0; width: 100%; height: .2em; overflow: visible; }
.rp-hero-disclaimer { margin: 22px 0 0; max-width: 24em; font-weight: 500; font-size: 16px; line-height: 1.5; color: var(--marigold-800); text-wrap: balance; }
.rp-hero-art { display: block; width: 100%; max-width: 320px; height: auto; margin: 0 auto calc(var(--wave) * .45); } /* raised, but its lower edge stays behind the wave */
.rp-hero-wave { position: absolute; left: 0; bottom: -1px; display: block; width: 100%; height: var(--wave); }
@media (min-width: 720px) {
  .rp-hero { --wave: 90px; }
  .rp-hero-inner { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); align-items: center; gap: 32px; padding-top: 48px; }
  .rp-hero-text { padding-bottom: var(--wave); }
  .rp-hero-title { font-size: clamp(56px, 7.7vw, 108px); }
  .rp-hero-lead { font-size: 26px; }
  .rp-hero-art { max-width: 520px; align-self: end; }
}

/* ---- Locked charts: one frame holding the chart and, directly below it,
   the same "Unlock now" card (template.js's chartGateCard). The card never
   covers the chart. Both charts share these rules; no per-chart variants. */
.rp-chart-panel { margin: var(--space-flow) 0; padding: 14px; box-sizing: border-box; background: var(--card); border: 2px solid var(--border); border-radius: 22px; }
.rp-pattern-gate-card {
  position: relative; width: 100%; box-sizing: border-box; margin-top: 38px;
  background: var(--white); border: 2px solid var(--border);
  border-radius: 18px; padding: 26px 20px 14px; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  box-shadow: 0 6px 18px rgba(0,0,0,.07);
}
.rp-pattern-gate-topbar { position: absolute; top: 0; left: 0; right: 0; height: 7px; background: var(--accent-alt-deep); border-radius: 16px 16px 0 0; }
.rp-pattern-gate-badge {
  position: relative; width: 40px; height: 40px; border-radius: 50%; background: var(--accent-alt-deep);
  display: flex; align-items: center; justify-content: center; margin: -46px 0 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,.14);
}
.rp-pattern-gate-glow {
  position: absolute; inset: -7px; border-radius: 50%; background: var(--accent-alt-deep);
  opacity: .5;
}
.rp-pattern-gate-title { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 19px; color: var(--ink); margin: 0; }
.rp-pattern-gate-copy { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; font-weight: 500; font-size: 14px; color: var(--ink-soft); line-height: 1.5; margin: 0 0 6px; }
.rp-pattern-gate-btn { width: auto !important; padding: 10px 24px !important; font-size: 14px !important; display: inline-flex !important; border-radius: 100px !important; transition: transform .15s ease; }
.rp-pattern-gate-btn:hover { transform: translateY(-1px); }

/* ---- 5 traits chart (template.js's traitSlider) ----
   Narrow: each trait's panel opens right under its row. Wide: rows on the
   left, one panel on the right; all panels share that grid cell so the
   height never jumps when switching. --at is 0-100, --c the trait color. */
.rp-sliders-card { background: var(--white); border: 2px solid var(--border); border-radius: 18px; overflow: hidden; }
.rp-sliders { display: grid; grid-template-columns: minmax(0, 1fr); padding: 10px; }
.rp-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 18px; padding: 14px 26px; background: var(--border); }
.rp-actions p { margin: 0; font-weight: 600; font-size: 15px; line-height: 1.4; color: var(--ink); }
.rp-actions-btns { display: flex; flex-wrap: wrap; gap: 8px; }
.rp-action {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px; box-sizing: border-box; min-height: 44px; padding: 8px 18px; margin: 0;
  border: 2px solid var(--border); border-radius: 999px; background: var(--white); color: var(--ink);
  font-family: inherit; font-weight: 700; font-size: 14px; line-height: 1.2; text-decoration: none; cursor: pointer; transition: transform .15s ease;
}
.rp-action.primary { border-color: var(--accent); background: var(--accent); }
.rp-action:hover { transform: translateY(-1px); }
.rp-action:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
#compare-traits { scroll-margin-top: 20px; }
.rp-slider-row {
  display: block; width: 100%; box-sizing: border-box; padding: 9px 16px 8px; margin: 0; border: 0; border-radius: 12px;
  background: transparent; font-family: inherit; text-align: left; color: var(--ink); cursor: pointer;
}
.rp-slider-row:hover, .rp-slider-row.active { background: var(--border); }
.rp-slider-row:focus-visible { outline: 3px solid var(--accent-alt-deep); outline-offset: -3px; }
.rp-slider-title {
  position: relative; left: calc(var(--at) * 1%); transform: translateX(calc(var(--at) * -1%));
  display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; font-weight: 700; font-size: 15px; line-height: 1.4;
}
.rp-slider-pct { font-weight: 800; color: var(--ink); color: color-mix(in srgb, var(--c) 50%, var(--ink)); }
.rp-slider-track { display: flex; gap: 3px; margin: 5px 0 4px; }
.rp-brick { flex: 1 1 0; min-width: 0; height: 13px; box-sizing: border-box; border: 1.5px solid #E3E3DC; border-radius: 4px; background: var(--white); }
.rp-brick.filled { border-color: transparent; background: var(--c); }
.rp-slider-ends { display: flex; justify-content: space-between; font-weight: 500; font-size: 12px; line-height: 1.3; color: var(--ink-soft); }
.rp-slider-panel { display: none; box-sizing: border-box; padding: 18px; margin: 4px 0 8px; border-radius: 12px; background: var(--border); text-align: center; }
.rp-slider-panel.active { display: block; }
.rp-slider-panel-num { display: block; font-weight: 600; font-size: 13px; color: var(--ink-soft); }
.rp-slider-panel-title { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 8px; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 20px; line-height: 1.25; color: var(--ink); }
.rp-slider-panel .rp-slider-panel-image { height: 130px; margin: 14px 0; border-radius: 14px; background: var(--chip); color: var(--ink-soft); }
.rp-slider-panel p { margin: 0; text-align: left; font-weight: 500; font-size: 15px; line-height: 1.55; color: var(--ink); }
@media (min-width: 720px) {
  .rp-sliders { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); }
  .rp-slider-row { grid-column: 1; }
  .rp-slider-row.active { border-radius: 12px 0 0 12px; }
  .rp-slider-panel { display: block; visibility: hidden; grid-column: 2; grid-row: 1 / span 5; margin: 0; }
  .rp-slider-panel.active { visibility: visible; }
  .rp-slider-panel:nth-of-type(1) { border-top-left-radius: 0; }
}

/* ---- Two-column lists: icon, bold title, short text ---- */
.rp-feature-grid { display: grid; grid-template-columns: 1fr; gap: 14px; margin: 0 0 var(--space-flow); }
.rp-feature-item { display: flex; gap: 10px; align-items: flex-start; }
/* Titled items (Your Career lists): icon tile + bold title over a short
   description. The tile is .rp-reading-icon, shared with the readings. */
.rp-titled-grid { gap: 22px 32px; }
.rp-titled-grid .rp-feature-item { gap: 14px; }
.rp-titled-title { margin: 0; font-weight: 700; font-size: 18px; line-height: 1.35; color: var(--ink); }
.rp-titled-text { margin: 4px 0 0; font-weight: 400; font-size: 16px; line-height: 1.5; color: var(--rp-text); }
.rp-feature-item span { display: block; font-weight: 700; font-size: 18px; line-height: 1.45; color: var(--ink); }
/* The icon is a <span> too: keep it a centered flex box, not the block
   the rule above sets for the item's text. */
.rp-feature-item .rp-reading-icon { display: grid; }

/* ---- Section list: fold-out menu on phones, sidebar from 1024px ---- */
.rp-toc-mobile { position: sticky; top: 0; z-index: 5; background: var(--white); border-bottom: 1.5px solid var(--border); padding: 10px 20px; margin: 0 -20px 8px; }
.rp-toc-mobile summary { list-style: none; cursor: pointer; font-weight: 800; font-size: 15px; color: var(--ink); display: flex; align-items: center; gap: 6px; }
.rp-toc-mobile ul { margin: 10px 0 0; padding-left: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
.rp-toc-mobile a { font-weight: 700; font-size: 15px; color: var(--ink-soft); text-decoration: none; }
.rp-toc-desktop { display: none; }

.rp-low-score { padding: 60px 24px; max-width: 480px; margin: 0 auto; text-align: center; }

/* Larger than index.html's .disclaimer, on this page only. */
.rp-root .disclaimer { font-size: 15px; line-height: 1.6; }

.rp-share-cta { text-align: center; margin-top: 20px; }
.rp-share-cta a { font-weight: 800; font-size: 14px; color: var(--ink); text-decoration: underline; }

/* Quiz not taken yet: the page is blurred under its header, with a pop-up on
   top. Cut to one window's height: there is nothing to scroll to. */
.rp-gate { height: 100vh; overflow: hidden; filter: blur(11px); opacity: .75; user-select: none; pointer-events: none; }
.rp-gate-popup {
  position: fixed; z-index: 30; left: 50%; bottom: max(20px, 12vh); transform: translateX(-50%);
  display: flex; align-items: center; gap: 24px; width: calc(100% - 32px); max-width: 580px; padding: 30px 32px; box-sizing: border-box;
  border-top: 6px solid var(--marigold-500); border-radius: 22px; background: var(--white);
  box-shadow: 0 24px 70px rgba(42,42,42,.24), 0 2px 8px rgba(42,42,42,.08);
  animation: rp-gate-in .4s ease-out both;
}
.rp-gate-popup img { flex: none; }
.rp-gate-popup h2 { margin: 0 0 8px; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 27px; line-height: 1.15; color: var(--ink); text-wrap: balance; }
.rp-gate-popup p { margin: 0 0 18px; font-size: 16px; line-height: 1.5; color: var(--rp-text); }
.rp-gate-popup .btn { width: auto; height: 52px; padding: 0 30px; border-radius: 999px; text-decoration: none; }
@keyframes rp-gate-in { from { opacity: 0; transform: translate(-50%, 24px); } }
@media (max-width: 519px) {
  .rp-gate-popup { bottom: 16px; padding: 22px; gap: 16px; align-items: flex-start; }
  .rp-gate-popup img { width: 56px; height: 56px; }
  .rp-gate-popup h2 { font-size: 23px; }
}
@media (prefers-reduced-motion: reduce) { .rp-gate-popup { animation: none; } }

/* Desktop: content column with a sticky sidebar. */
@media (min-width: 1024px) {
  /* The left side adds the bands' 44px, so the title lines up with the text below it. */
  .rp-hero-inner { max-width: 1320px; padding: 56px 40px 0 84px; }
  .rp-site-nav { max-width: 1320px; padding: 28px 40px 0 84px; }
  .rp-illustration.rp-intro-image { height: 450px; }
  .rp-chart-panel { padding: 22px; }
  .rp-gauge-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 26px 22px; }
  .rp-readings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rp-intro-window { padding: 32px 40px 38px; }
  .rp-offer-footer { padding: 0 40px 72px; }
  .rp-offer-footer-wave { width: calc(100% + 80px); height: 90px; margin: 0 -40px; }
  .rp-offer-footer-inner { flex-direction: row; align-items: center; gap: 56px; padding-top: 24px; }
  .rp-illustration.rp-offer-footer-image { flex: 0 0 42%; height: 380px; }
  .rp-offer-footer-title { font-size: 44px; }
  .rp-intro-window-title { font-size: 29px; }
  .rp-shell { max-width: 1320px; display: flex; gap: 32px; align-items: flex-start; padding: 40px 40px 80px; }
  /* 988 + 32 gap + 220 sidebar = 1240: the shell's 1320 minus its side padding. */
  .rp-main { flex: 1; min-width: 0; max-width: 988px; }
  .rp-toc-mobile { display: none; }
  /* Sticky, and a real item in the row, so it can't overlap the text. White, to stay readable over the colored bands. */
  .rp-toc-desktop {
    display: flex; flex-direction: column;
    position: sticky; top: 56px;
    width: 220px; flex-shrink: 0; z-index: 6;
    background: var(--white);
    /* White margin around the list when it passes over the yellow section;
       a shadow, so the layout doesn't move. Invisible on white. */
    border-radius: 4px; box-shadow: 0 0 0 14px var(--white);
    /* The sidebar comes first in the markup, because the phone menu beside it has
       to stick to the top of the page. This only moves it to the right. */
    order: 1;
  }
  .rp-toc-desktop .rp-toc-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--ink-faint); margin: 0 0 12px; white-space: nowrap; }
  .rp-toc-desktop ol { list-style: none; margin: 0 0 20px; padding: 0; display: flex; flex-direction: column; }
  .rp-toc-desktop ol a {
    display: flex; align-items: center; gap: 10px; padding: 10px 8px;
    border-left: 3px solid transparent; font-weight: 600; font-size: 14px; line-height: 1.4;
    color: var(--ink-soft); text-decoration: none; white-space: nowrap;
  }
  .rp-toc-desktop ol a span { color: var(--ink-faint); font-weight: 700; font-size: 12px; flex-shrink: 0; }
  .rp-toc-desktop ol a:hover { background: var(--marigold-50); }
  .rp-toc-note { font-size: 12px; font-weight: 500; color: var(--ink-faint); line-height: 1.6; margin: 0; }

  /* 988px column minus the bands' own 44px side padding. */
  .rp-band-inner { max-width: 900px; }
  .rp-h1 { font-size: 46px; }
  h2.rp-h2 { font-size: 34px; }
  .rp-chapter-head h2.rp-h2 { font-size: 50px; }
  .rp-band { margin: 0 0 20px; padding: 44px 44px 58px; border-radius: 28px; clip-path: none !important; }
  /* --shift: half of the sidebar's 220px + 32px gap. Shared links have no
     sidebar, so there it is half of whatever .rp-main's 988px cap leaves. */
  .rp-band.rp-band-wave { --wave: 120px; --shift: 126px; padding-top: calc(var(--wave) + 28px); padding-bottom: calc(var(--wave) + 36px); }
  .rp-shell:not(:has(.rp-toc-desktop)) .rp-band-wave { --shift: max(0px, (min(100vw, 1320px) - 1068px) / 2); }
  .rp-band.rp-hero-body-band { padding-top: 0; }
}

@media (min-width: 480px) {
  .rp-feature-grid { grid-template-columns: 1fr 1fr; }
}
`;

const FONT_LINK_ID = 'rp-results-font-inter';

// Only this page uses Inter, so the main quiz doesn't have to load it.
function injectResultsFonts() {
  if (document.getElementById(FONT_LINK_ID)) return;
  const link = document.createElement('link');
  link.id = FONT_LINK_ID;
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
  document.head.appendChild(link);
}

export function injectResultsStyles() {
  injectResultsFonts();
  if (document.getElementById(STYLE_ID)) return;
  const tag = document.createElement('style');
  tag.id = STYLE_ID;
  tag.textContent = CSS;
  document.head.appendChild(tag);
}
