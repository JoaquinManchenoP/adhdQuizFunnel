/* ============================================================
   Results page — scoped styles, injected at runtime
   index.html's global <style> block is a shared file this task must
   not edit, so every new rule the results template needs lives here
   instead, under `.rp-*` class names that don't exist anywhere else in
   the app. Injected once into <head> the first time the results
   screen renders; every value below is either an existing adhd-ui/
   quiz-funnel-adhd-ui token (var(--accent), var(--card), the warm bar
   palette, Fredoka/Nunito, the 10px/8px bar-track shape, etc. — all
   already defined in index.html's shared :root, just referenced, never
   redefined) or, where noted, a documented deviation.

   T-next (round 2): tightened against a full walkthrough of the
   reference the user supplied — outline-style numbered badges (not
   solid-filled), real bold sub-headings for Strengths/Weaknesses,
   checkmark/warning icons on strengths vs. challenges, locked content
   shown as its real (required) heading + first line followed by a
   blurred feature-grid with a small chip icon, ONE centered floating
   "Unlock now" card over it (not a fade), a diagonal band-transition
   edge, a redesigned sidebar (gold top accent, small avatar badge, an
   "ON THIS PAGE" label, secondary-style Share/Email/Compare buttons),
   and a decorated closing banner. See the report for what changed.
   ============================================================ */

const STYLE_ID = 'rp-results-styles';

const CSS = `
.rp-root {
  --rp-text: #3C3C3C; /* reading text: a touch softer than --ink so long paragraphs don't look dense */
  position: fixed; inset: 0;
  background: var(--white);
  z-index: 20;
  overflow-y: auto; overflow-x: hidden; /* x: the wave section's full-window background is 100vw, wider than the space beside the scrollbar */
  /* Base/content font — per explicit user request, matched to the
     16personalities reference page's own body-copy font+size (Inter,
     16px), NOT applied to titles/sub-headings, which all explicitly
     declare 'Fredoka' on their own rule below and so don't inherit this.
     Was 'Nunito' — Inter isn't in index.html's Google Fonts <link> (that
     file is never edited by this task), so styles.js's own font
     injection (see injectResultsFonts below) loads it at runtime
     instead, same pattern as injectResultsStyles' own <style> tag. */
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  color: var(--ink);
}
/* 20px side padding here is exactly what each .rp-band's -20px margin
   cancels, so a band's background bleeds flush to the real viewport
   edge on mobile while its content stays inset — see .rp-band below.
   max-width was a flat 640px, which is ~100% on phones (640 never
   binds below that width) but left large dead margins on tablet-ish
   widths up to the 1024px desktop breakpoint below, where the fixed
   640px cap started binding well before the viewport did — down to
   ~62% of the page at 1023px. max(640px, 95vw) keeps phones exactly as
   they were (640px still wins under ~674px wide) while guaranteeing
   the shell never drops under 95% of the viewport from there up to
   the desktop breakpoint, where the 1024px media query below takes
   over with its own fixed 1260px value regardless. */
.rp-shell { width: 100%; max-width: max(640px, 95vw); margin: 0 auto; padding: 0 20px 48px; box-sizing: border-box; }
.rp-h1 {
  font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 38px; line-height: 1.12;
  color: var(--ink); margin: 6px 0 10px;
}
/* Plain text label, not a chip — "Your personality type is" style lead-in
   directly above the big type name, per the reference. */
.rp-eyebrow {
  font-weight: 700; font-size: 15px; color: var(--ink-soft); margin: 0;
}
.rp-hook { font-weight: 700; font-size: 18px; line-height: 1.45; color: var(--ink); margin: 0 0 var(--space-flow); }
/* 18px / 1.45 (26px lines). Weight 400 matters: 500 reads as cramped.
   All reading text on the page uses it. Spacing: index.html's
   --space-flow between paragraphs and between a paragraph and any chart,
   image or card; --space-label from a label/sub-heading to its content. */
.rp-body p { font-weight: 400; font-size: 18px; line-height: 1.45; color: var(--rp-text); margin: 0 0 var(--space-flow); }
.rp-ul { margin: 0 0 var(--space-flow); padding-left: 20px; }
.rp-ul li { font-weight: 400; font-size: 18px; line-height: 1.45; color: var(--rp-text); margin-bottom: 8px; }
.rp-ul li::marker { color: var(--accent-alt-deep); }
/* Real sub-heading weight (Strengths/Weaknesses etc.) — not a muted
   uppercase micro-label, per the reference's own plain bold h3s. */
.rp-sub-h3 { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 22px; color: var(--ink); margin: var(--space-flow) 0 var(--space-label); }

/* Illustration slot — large, central, borderless (a soft panel rather
   than a dashed "debug" box) so the page still reads as production
   layout. Still just a labeled empty box — no images created/sourced,
   per the original build spec. */
.rp-illustration {
  height: 260px; display: flex; align-items: center; justify-content: center;
  border-radius: 20px; background: var(--card);
  color: var(--ink-faint); font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: .03em;
  margin: var(--space-flow) 0;
}
.rp-illustration.rp-illustration-sm { height: 120px; width: 150px; margin: 0; flex-shrink: 0; border-radius: 16px; }
.rp-illustration.rp-illustration-circle { height: 40px; width: 40px; border-radius: 50%; margin: 0; flex-shrink: 0; font-size: 7px; }
/* Sized for the hero's own type-badge slot — bigger than the circle
   avatar, smaller than the full-width illustration below the hero. */
.rp-illustration.rp-illustration-md { height: 92px; width: 92px; margin: 0; flex-shrink: 0; border-radius: 20px; font-size: 9px; background: var(--white); }

/* ---- Hero image + body copy, 2-column (image 1/3, text 2/3) ----
   Was stacked (full-width image on top, body text below) — reorganized
   per request into a row. Scoped override on .rp-illustration's height
   below (not a change to the shared class, which other illustration
   slots on this page still use at their own default 260px) since a
   260px-tall box in a now much narrower 1/3 column reads as an odd
   tall sliver rather than a photo-shaped panel. */
/* Equal 36px gap above and below this row (this specific band's own
   padding-top is bumped to match, just below — scoped to .rp-hero-
   body-band, not the shared .rp-band default, since other 'a'-colored
   bands on the page must keep their own padding) and the same 36px
   again before .rp-hero-pattern-card right after it — three evenly-spaced
   components in this band instead of mismatched ad-hoc margins. (This
   doesn't fold in the hero band's own padding-bottom above — that's
   reserved specifically for the wave divider shape, a different kind
   of space, not a plain inter-component gap.) */
.rp-band.rp-hero-body-band { padding-top: 36px; }
/* Image column retired from this row — the hero illustration now lives
   up in the header band itself (.rp-hero-float, below) — so the text
   simply takes the full width it used to share with that column. */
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
/* Unlock/upgrade promo card under the intro text: centered, slightly
   narrower than the text, accent top edge, tinted wave behind the image. */
.rp-intro-window {
  position: relative; overflow: hidden; width: 94%; max-width: 760px; margin: 36px auto 0; padding: 26px 20px 30px; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  background: var(--white); border-top: 5px solid var(--accent-alt-deep); border-radius: 18px;
  box-shadow: 0 18px 50px rgba(0,0,0,.13), 0 2px 8px rgba(0,0,0,.05);
}
.rp-intro-window-bg { position: absolute; top: 0; left: 0; width: 100%; height: 140px; }
.rp-illustration.rp-intro-window-image { position: relative; width: 100%; max-width: 240px; height: 140px; margin: 0; border: 2px solid var(--border); box-sizing: border-box; }
.rp-intro-window-tag {
  margin-top: 18px; padding: 6px 14px; border-radius: 999px; background: var(--chip-yellow);
  color: var(--marigold-800); font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: .04em;
}
.rp-intro-window-title { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 24px; line-height: 1.2; color: var(--ink); margin: 10px 0 8px; }
.rp-intro-window-copy { font-weight: 500; font-size: 16px; line-height: 1.6; color: var(--ink); max-width: 600px; margin: 0 0 20px; text-wrap: balance; }
.btn.rp-intro-window-btn { width: auto; padding: 15px 38px; font-size: 16px; border-radius: 999px; }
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

/* Hero illustration, floating in the header's own lower-right corner.
   Sibling of .rp-band-inner (not nested inside it) so it's positioned
   against the header band's actual edge, not the centered/max-width
   content column — and placed after .rp-hero-wave in source order so
   it naturally paints above the wave without needing z-index. Reuses
   .rp-locked-overlay's existing "floating card" shadow
   (0 10px 30px rgba(0,0,0,.08)) for the same elevated feel already
   established elsewhere on this page, rather than inventing a new one.
   pointer-events:none since it's decorative (aria-hidden in the slot
   itself) and must never block taps on anything beneath it. */
.rp-hero-float { position: absolute; right: 20px; bottom: 16px; width: 120px; pointer-events: none; }
.rp-illustration.rp-illustration-float {
  height: 120px; width: 100%; margin: 0; font-size: 8px;
  border-radius: 20px; background: var(--white); box-shadow: 0 10px 30px rgba(0,0,0,.08);
}

/* ---- Bands: each major section is a full-bleed (mobile) / rounded
   panel (desktop) alternating-background block, echoing the reference
   layout's gray/white rhythm — built from existing tokens only
   (--white / --card / --chip-yellow), never a new color. The diagonal
   clip on each band's bottom edge tracks the reference's own slanted
   band transitions. */
.rp-band {
  padding: 34px 20px 50px;
  margin: 0 -20px;
  position: relative;
}
.rp-band.rp-band-cut { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 18px), 0 100%); }
/* --rp-band-bg tracks each band's own background so content that needs
   to match the band it's sitting in (the locked-grid overlay card's
   edge) never assumes white. */
.rp-band.rp-band-a { background: var(--white); --rp-band-bg: var(--white); }
.rp-band.rp-band-b { background: var(--card); --rp-band-bg: var(--card); }
/* Section after Section One: the whole page changes to the hero's pale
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
.rp-band-wave .rp-plain-card { border-color: #EFE3BF; }
/* T023: round-1's diagonal gradient band was itself rejected along with
   everything inside it — back to a flat fill, but a soft warm tint
   (--chip-yellow) rather than plain white/card, so the hero band still
   visually announces itself as "the one that matters" without a bold
   color block. Deliberately the SAME tint .rp-band-offer already uses
   below, pairing this page's two most important moments (the reveal,
   the purchase) with one consistent treatment instead of inventing a
   second special color. */
/* Taller than the base .rp-band padding (34px/50px) — the hero is the
   one section meant to feel like a deliberate, roomy moment rather
   than a content band like the rest of the page. */
/* Follow-up (round 15): lighter than the flat --chip-yellow — marigold-50
   is the palest yellow token available, meant to make the darker text
   sitting on top of it easier to read. */
/* Follow-up (round 17): padding-top matched to padding-bottom (both
   92px/112px) so the text block sits centered between the top edge
   and the wave, instead of sitting high with a lot of reserved-for-
   the-wave space below it. */
/* z-index:0 pins this band's own stacking context explicitly below the
   floating sidebar's z-index:6 (.rp-toc-desktop) — the two visually
   overlap near the top of the page once the sidebar floats free of
   the row, so this band's cream background needs to stay under it,
   not relying on implicit z-index:auto ordering for that. */
.rp-band.rp-band-hero { background: var(--marigold-50); --rp-band-bg: var(--marigold-50); padding-top: 92px; padding-bottom: 92px; overflow: hidden; position: relative; z-index: 0; }
/* Unique shape for this band only (not the shared diagonal .rp-band-cut
   every other band uses) — a smooth wave bottom edge instead of a
   straight cut, filled in the next band's own background color
   (var(--white), matching .rp-band-a right after it) so the curve
   itself reads as the transition, not an extra stripe. overflow:hidden
   above keeps it (and the desktop rounded corners) clipped cleanly. */
.rp-hero-wave { position: absolute; left: 0; right: 0; bottom: -1px; width: 100%; height: 68px; display: block; }
.rp-band.rp-band-offer { background: var(--chip-yellow); --rp-band-bg: var(--chip-yellow); }
/* Widened (600 -> 720px) per explicit user request for the content
   column to fill more of the page — 600px was the exact fit for a
   640px phone (640 - .rp-shell's 20px/side padding = 600) but left real
   dead margin at any tablet-ish width above that, up to the 1024px
   desktop breakpoint below, where .rp-shell switches from max(640px,
   95vw) to a fixed layout entirely. 720px still yields to the phone-
   width case (600px of actual room still wins there) while using the
   extra room tablet widths actually have. */
.rp-band-inner { max-width: 720px; margin: 0 auto; position: relative; }
.rp-band:first-of-type { padding-top: 26px; }
/* Same specificity as the rule above (two selectors each), and the
   hero band IS the first .rp-band in the DOM — without this, the rule
   above would silently win by source order and undo the hero's own
   padding-top override just set above. */
.rp-band.rp-band-hero:first-of-type { padding-top: 92px; }

.rp-section-head { display: flex; align-items: center; gap: 12px; margin: 0 0 var(--space-label); scroll-margin-top: 90px; }
/* Outline badge — white fill, accent-deep ring, ink number — not a
   solid accent-filled dot, per the reference's own numbered circles. */
/* display:flex made this a block-level box sitting inside the heading's
   own inline text flow (num + title are both inline content of one
   <h2>, not flex siblings) — its vertical position relative to the
   title text was then whatever the browser's inline-level blockifying
   fallback happened to produce, not a real alignment. inline-flex +
   vertical-align:middle makes it a proper inline-level box centered on
   the title's own middle, same pairing used for inline icon+text
   combos elsewhere on this page (e.g. .rp-tooltip). */
.rp-section-num {
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  vertical-align: middle; margin-right: 12px;
  width: 34px; height: 34px; border-radius: 50%; background: var(--white);
  border: 2px solid var(--accent-alt-deep);
  font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 16px; color: var(--ink);
}
/* Sized up (26 -> 30px here, 28 -> 34px at the 1024px override below)
   per explicit user request — "significantly larger, as long as it
   doesn't break into multiple lines." Checked against every section
   heading's actual rendered text at these sizes: comfortably one line
   at both this base size (in a >=720px-wide content column — see
   .rp-band-inner's own 720px base cap) and the desktop size (900px
   column) for every heading except the work section's "How the {type}
   type shows up at work and study" — the one outlier at ~2x the length
   of the others — which can still wrap on a narrow phone column (and
   already did, marginally, at the smaller pre-existing size too, since
   that heading was always the long end of the set). Shortening that
   one heading's copy, not the font size, is the fix if strict one-line
   behavior is needed there as well. */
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
.rp-band-wave + .rp-band .rp-band-inner > .rp-chapter-head:first-child { margin-top: 24px; }
.rp-chapter-head h2.rp-h2 { display: block; font-size: 38px; line-height: 1.15; }
.rp-chapter-head h2.rp-h2::after { content: ''; display: block; width: 72px; height: 6px; margin-top: 16px; border-radius: 999px; background: var(--accent); }
.rp-chapter-label {
  display: table; margin-bottom: 14px; padding: 7px 16px; border-radius: 999px; background: var(--chip-yellow); color: var(--marigold-800);
  font-size: 14px; line-height: 1.3; letter-spacing: .06em; text-transform: uppercase;
}

/* Text between the 5 bars and the 12 trait gauges. */
.rp-hero-text-col .rp-body.rp-after-bars { margin-top: 0; }

/* ---- T023 hero rebuild ----
   Structurally different mechanic from the rejected round-1 design:
   no kicker pill, no gradient, no decorative circles, no "small lead-
   in line then giant standalone type-name line." Order is: a plain-
   text (no background/pill) eyebrow -> the type name rendered as one
   solid-filled tag/chip (the actual reveal/payoff, sized readably, not
   blown up to a standalone giant headline) -> the hook as normal body
   copy (reusing the page's existing .rp-hook class) -> one inline stat
   row pairing a circular conic-gradient meter with its level label.
   .rp-hero-head just stacks these vertically; sizes scale up at the
   1024px band below. */
.rp-hero-head { position: relative; }
/* Follow-up (round 16): the "Your personalized result" eyebrow label
   above the headline was removed outright — rule removed too. */
/* Follow-up (round 3): the type name chip was the <h1>/primary element;
   now the LEVEL claim ("You show {level} levels of ADHD-related
   traits") is the primary headline and the type name is demoted to a
   small secondary chip underneath it — same reasoning as the straight-
   text option below: this band's background is never white
   (--chip-yellow), so --on-accent-label (not --ink/black) is used for
   any text sitting directly on it. */
/* Follow-up (round 8): sized with clamp()/vw instead of a fixed px, so
   it scales to fill the available width and stays as large as
   possible without wrapping, on anything from a 320px phone up. Fixed
   px alone can't do that — a value safe at 320px wastes space at
   390px+, and a value sized for 390px overflows at 320px. The 1024px
   override below switches to a fixed value since that layout's column
   width is capped, not viewport-relative, so vw stops being the right
   unit there. */
/* Follow-up (round 9): hierarchy pass across the whole hero — weight
   wasn't actually tracking importance (the lead-in span was bolder
   than this headline, and the ring's caption was the single boldest
   text on the page despite being the least important). Headline was
   made the clear anchor via weight; everything else below sits under
   it — see each rule's own note.
   Follow-up (round 12): sized up significantly further — dropped the
   weight back down from 700 at the same time, on purpose: a much
   bigger headline at full boldness reads as shouting. Size alone
   (still the largest, most dominant element by far) carries the
   "most important" signal now; the lighter weight keeps it readable
   instead of overwhelming. */
/* .rp-hero-headline ("You might have ADHD") removed outright per
   explicit user request — the type-title below is now the header's
   only heading, so it's promoted to <h1> (template.js) and sized up
   to take over the headline's old role as the dominant line, instead
   of reading as a secondary line underneath a headline that no longer
   exists. */
/* Follow-up (round 6): was a solid pill/chip — now plain title text
   (no box, no fill).
   Follow-up (round 7): split into two spans so the actual claim
   ("signs of {type} ADHD") visually contrasts with its own lead-in
   ("Your answers show").
   Follow-up (round 8): each span gets its own white-space:nowrap
   (not the shared parent) — so wrapping, if the viewport is too
   narrow for both phrases together, happens BETWEEN them rather than
   mid-phrase, while each one is still sized as large as it can be
   without breaking apart on its own. */
.rp-hero-type-title { margin: 0; line-height: 1.35; }
/* Follow-up (round 14): forced onto its own line ABOVE the type name
   always (display:block), rather than wrapping there only when the
   viewport happened to be too narrow for both on one line — and
   recolored to an actual yellow (marigold-700, a strong amber-gold).
   Still dark enough against this band's pale --chip-yellow fill.
   Sized up (16px -> 20px, 20px -> 26px desktop) now that it leads the
   header rather than sitting under a headline. */
.rp-hero-type-lead {
  font-family: 'Nunito', sans-serif; font-weight: 500; font-size: 20px;
  color: var(--marigold-700); display: block; margin: 0 0 4px;
}
/* Promoted to the header's primary title — sized up (was clamp(18px,
   6.5vw, 29px) / 38px desktop) to take over the removed headline's
   dominant role instead of reading as a secondary line.
   Follow-up (round 15): recolored to an actual bright gold
   (marigold-500) instead of the former headline's brown — a real
   "shade of yellow," clearly brighter than the lead line above it
   (marigold-700), still dark enough to hold up against the band's own
   brighter background. */
.rp-hero-type-emphasis {
  font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: clamp(26px, 9.5vw, 48px);
  color: var(--marigold-500); opacity: 1;
  text-transform: uppercase; letter-spacing: .02em; white-space: nowrap;
}
/* Disclaimer, living in the header itself per explicit user request.
   Follow-up (round 19): moved into normal flow, right under the type-
   title text in .rp-hero-top-block (template.js), instead of being
   absolutely positioned as a separate floating caption low in the
   band — now reads as part of the same header text block rather than
   a disconnected footnote.
   Follow-up (round 20): sized up from an 11px/opacity-.55 micro-caption
   to match the reference the user pointed at (16personalities' profile
   pages set their body copy at a plain, fully-legible 16px) — same
   font-family/weight/size as this page's own .rp-body p, not a shrunken
   footnote treatment.
   Follow-up (round 21): dialed back down, per explicit user request —
   16px read as too prominent for a disclaimer. 12px matches this page's
   other fine-print conventions (.rp-toc-note, .rp-offer-fineprint).
   Also given a leading warning-sign emoji (in the markup, template.js)
   per explicit user request, so the icon inherits this same color/size
   automatically rather than needing its own rule. Kept on
   --on-accent-label (this band's own text color) instead of --ink,
   since it still sits on the yellow hero band.
   Follow-up (round 22): padding-right restored — moving this into
   normal flow (above) dropped the old absolute-positioned rule's own
   right:160px clearance from .rp-hero-float (the floating
   illustration, position:absolute/bottom-anchored within this same
   band, so it doesn't push this paragraph's flow width on its own).
   Without it, on narrow screens this paragraph wraps across enough
   lines to reach down into the illustration's own bottom-right box and
   render underneath/behind it. 160px matches .rp-hero-float's own
   right:20px + width:120px + a small buffer (same number the old
   absolute rule used); the 1024px override below matches its bigger
   desktop box (right:44px + width:170px) the same way. */
.rp-hero-disclaimer {
  margin: 10px 0 0; padding-right: 160px; font-weight: 600; font-size: 12px; line-height: 1.5; color: var(--on-accent-label);
}
/* Follow-up (round 4): the stat badge used to sit inline after the hook
   paragraph, in a left-aligned row — read as disconnected, bolted on
   below a block of text. Moved it up to sit right next to the title
   block instead.
   Follow-up (round 18): the stat badge (ring + "Based on your quiz
   answers") was removed from the hero entirely — rule removed. The
   row wrapper is kept (now wrapping a single child) in case another
   element joins it later; harmless either way with just one child. */
.rp-hero-top-row { display: flex; flex-direction: column; gap: 32px; }
.rp-hero-top-block { flex: 1; min-width: 0; }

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
/* Areas chart only (5 trait rows) — a top:% offset previously either
   ate into the middle rows or (at 90%) overflowed past the wrap's own
   bottom edge into the trait write-ups below it. Bottom-anchored
   instead: per explicit request the card must never spill past the
   chart into the text content below it, and anchoring to the wrap's
   own bottom edge guarantees that regardless of exact card/row
   heights, while still sitting as low (and therefore as far "up" from
   that old overflowing position) as it safely can. */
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
.rp-brick.locked { border-color: transparent; background: #E3E3DC; }
.rp-brick.locked.zone, .rp-brick.locked.zone-edge { background: var(--ink-faint); filter: blur(2px); }
.rp-brick.locked.zone-edge { opacity: .55; }
.rp-slider-ends { display: flex; justify-content: space-between; font-weight: 500; font-size: 12px; line-height: 1.3; color: var(--ink-soft); }
.rp-slider-panel { display: none; box-sizing: border-box; padding: 18px; margin: 4px 0 8px; border-radius: 12px; background: var(--border); text-align: center; }
.rp-slider-panel.active { display: block; }
.rp-slider-panel-num { display: block; font-weight: 600; font-size: 13px; color: var(--ink-soft); }
.rp-slider-panel-title { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 8px; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 20px; line-height: 1.25; color: var(--ink); }
.rp-slider-panel .rp-slider-panel-image { height: 130px; margin: 14px 0; border-radius: 14px; background: var(--chip); color: var(--ink-soft); }
.rp-slider-panel.locked .rp-slider-panel-image { background: var(--white); }
.rp-slider-panel p { margin: 0; text-align: left; font-weight: 500; font-size: 15px; line-height: 1.55; color: var(--ink); }
@media (min-width: 720px) {
  .rp-sliders { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); }
  .rp-slider-row { grid-column: 1; }
  .rp-slider-row.active { border-radius: 12px 0 0 12px; }
  .rp-slider-panel { display: block; visibility: hidden; grid-column: 2; grid-row: 1 / span 5; margin: 0; }
  .rp-slider-panel.active { visibility: visible; }
  .rp-slider-panel:nth-of-type(1) { border-top-left-radius: 0; }
}
.rp-tooltip {
  all: unset; cursor: help; display: inline-flex; align-items: center; justify-content: center;
  width: 18px; height: 18px; border-radius: 50%; background: var(--chip-yellow);
  color: var(--on-accent-label); font-weight: 800; font-size: 11px; flex-shrink: 0;
}

/* ---- Strengths/weaknesses + signs: a plain 2-column text list (no
   card boxes) with a leading icon — tracking the reference's own
   checkmark/warning-marked dual-column trait lists. .ok (strengths):
   a green check. .warn (challenges): an amber "!". .chip (plain
   signs/locked items): a small accent-chip square, adhd-ui's own
   icon-chip pattern, reused here rather than a third icon style. */
.rp-feature-grid { display: grid; grid-template-columns: 1fr; gap: 14px; margin: 0 0 var(--space-flow); }
.rp-feature-item { display: flex; gap: 10px; align-items: flex-start; }
.rp-feature-icon {
  width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; margin-top: 1px;
  display: flex; align-items: center; justify-content: center;
}
.rp-feature-icon.ok { background: #eaf6ef; }
.rp-feature-icon.warn { background: var(--chip-yellow); }
/* Titled items (Your Career lists): icon tile + bold title over a short
   description. The tile is .rp-reading-icon, shared with the readings. */
.rp-titled-grid { gap: 22px 32px; }
.rp-titled-grid .rp-feature-item { gap: 14px; }
.rp-titled-title { margin: 0; font-weight: 700; font-size: 18px; line-height: 1.35; color: var(--ink); }
.rp-titled-text { margin: 4px 0 0; font-weight: 400; font-size: 16px; line-height: 1.5; color: var(--rp-text); }
.rp-feature-icon.chip { width: 20px; height: 20px; border-radius: 6px; background: var(--chip-yellow); margin-top: 2px; }
.rp-feature-item span { display: block; font-weight: 700; font-size: 18px; line-height: 1.45; color: var(--ink); }
/* The icon is a <span> too: keep it a centered flex box, not the block
   the rule above sets for the item's text. */
.rp-feature-item .rp-feature-icon { display: flex; }
.rp-feature-item .rp-reading-icon { display: grid; }

/* Plain neutral 2-column card grid — the type section's list_items
   only (see template.js's plainCardGrid), matching a reference layout
   the user supplied: no icon, just a thin top-border divider ahead of
   the bold text, same text style .rp-feature-item span already uses
   for visual consistency with the rest of the page. Column
   breakpoints mirror .rp-feature-grid's own (480px/1024px) above. */
.rp-plain-grid { display: grid; grid-template-columns: 1fr; gap: 14px 24px; margin: 0 0 var(--space-flow); }
.rp-plain-card { border-top: 1.5px solid var(--border); padding-top: 14px; }
.rp-plain-card span { display: block; font-weight: 700; font-size: 18px; line-height: 1.45; color: var(--ink); }
/* Glossary-shape cards (name: description, e.g. the 12 character traits)
   — only the name should carry weight/emphasis, so this uses a <p> with
   an inline <strong> instead of the bold-whole-span rule just above,
   which is for standalone single-statement cards elsewhere on the page. */
.rp-trait-glossary { margin: 0; font-weight: 400; font-size: 18px; line-height: 1.45; color: var(--rp-text); }
.rp-trait-glossary strong { font-weight: 700; color: var(--ink); }

/* ---- Locked blocks: the real heading + first line (required, always
   shown, never blurred), then the SAME feature-grid shape as above
   reused for blurred placeholder items (a small chip icon + blurred
   decorative text, never the real locked body), with ONE centered
   floating "Unlock now" card over the grid — a solid card, not a
   gradient fade, tracking the reference's own floating unlock card. */
.rp-locked { margin-top: var(--space-flow); }
.rp-locked-heading { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 22px; color: var(--ink); margin: 0 0 var(--space-label); }
.rp-locked-first-line { font-weight: 600; font-size: 18px; color: var(--ink); margin: 0 0 var(--space-flow); }
.rp-locked-grid { position: relative; }
.rp-locked-grid .rp-feature-grid { filter: blur(3px); user-select: none; pointer-events: none; }
.rp-locked-overlay {
  position: absolute; left: 50%; bottom: 6%; transform: translateX(-50%);
  width: calc(100% - 20px); max-width: 320px; box-sizing: border-box;
  background: var(--white); border: 2px solid var(--border); border-top: 4px solid var(--accent-alt-deep);
  border-radius: 18px; padding: 20px; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
}
.rp-locked-lock-badge {
  width: 36px; height: 36px; border-radius: 50%; background: var(--accent);
  display: flex; align-items: center; justify-content: center; margin-bottom: 4px;
}
.rp-locked-overlay-title { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 18px; color: var(--ink); margin: 0; }
.rp-locked-overlay-copy { font-weight: 500; font-size: 14px; color: var(--ink-soft); line-height: 1.5; margin: 0 0 6px; }
.rp-unlock-btn { width: auto !important; padding: 14px 24px !important; font-size: 15px !important; display: inline-flex !important; }

/* Save / Share */
.rp-btn-row { display: flex; gap: 10px; flex-wrap: wrap; }
.rp-btn-row .btn { width: auto; flex: 1; min-width: 140px; }

/* Offer block — decorated banner: gold top border + small corner
   accents, tracking the reference's closing "unlocked" card. */
.rp-offer-banner { position: relative; overflow: hidden; }
.rp-offer-banner::before {
  content: ''; position: absolute; top: -30px; right: -30px; width: 90px; height: 90px;
  background: var(--accent-alt-deep); opacity: .18; border-radius: 28px; transform: rotate(18deg);
}
.rp-offer-banner::after {
  content: ''; position: absolute; bottom: -34px; left: -20px; width: 70px; height: 70px;
  background: var(--accent-alt-deep); opacity: .14; border-radius: 24px; transform: rotate(-12deg);
}
.rp-offer-grid { display: flex; flex-direction: column; gap: 14px; position: relative; }
.rp-offer-card {
  background: var(--white); border: 2px solid var(--border); border-radius: 22px; padding: 22px; box-sizing: border-box;
  display: flex; flex-direction: column; gap: 8px;
}
.rp-offer-card.rp-offer-emphasis { background: var(--ink); border-color: var(--ink); }
.rp-offer-card.rp-offer-emphasis .rp-offer-name,
.rp-offer-card.rp-offer-emphasis .rp-offer-price { color: var(--accent); }
.rp-offer-card.rp-offer-emphasis .rp-offer-includes li { color: var(--white); }
.rp-offer-name { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 19px; color: var(--ink); }
.rp-offer-price { font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 29px; color: var(--ink); }
.rp-offer-separately { font-weight: 700; font-size: 13px; color: var(--ink-faint); text-decoration: line-through; }
.rp-offer-card.rp-offer-emphasis .rp-offer-separately { color: var(--accent-alt-light); opacity: .8; }
.rp-offer-includes { margin: 4px 0 10px; padding-left: 18px; }
.rp-offer-includes li { font-weight: 600; font-size: 14.5px; color: var(--ink); margin-bottom: 6px; display: flex; justify-content: space-between; gap: 8px; }
.rp-offer-fineprint { font-weight: 600; font-size: 13px; color: var(--ink-faint); margin-top: 14px; position: relative; }

/* ---- Sidebar: a compact "type card" — gold top accent bar, a small
   avatar badge, an "ON THIS PAGE" label over the numbered link list, a
   distinct "Unlock full results" row, then secondary (outlined, not
   solid) Share/Email/Compare buttons — tracking the reference's own
   floating sidebar shape instead of a plain link list. */
.rp-toc-mobile { position: sticky; top: 0; z-index: 5; background: var(--white); border-bottom: 1.5px solid var(--border); padding: 10px 20px; margin: 0 -20px 8px; }
.rp-toc-mobile summary { list-style: none; cursor: pointer; font-weight: 800; font-size: 15px; color: var(--ink); display: flex; align-items: center; gap: 6px; }
.rp-toc-mobile ul { margin: 10px 0 0; padding-left: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
.rp-toc-mobile a { font-weight: 700; font-size: 15px; color: var(--ink-soft); text-decoration: none; }
.rp-toc-desktop { display: none; }

.rp-low-score { padding: 60px 24px; max-width: 480px; margin: 0 auto; text-align: center; }

/* Reuses the app's shared .disclaimer class (never edited) but bumps
   its size for this page only, via a more specific results-page
   selector — same technique used throughout this file to avoid
   touching index.html's global stylesheet. */
.rp-root .disclaimer { font-size: 15px; line-height: 1.6; }

.rp-share-cta { text-align: center; margin-top: 20px; }
.rp-share-cta a { font-weight: 800; font-size: 14px; color: var(--ink); text-decoration: underline; }

/* Desktop (>=1024px): centered content column + sticky sidebar card.
   This remains the one adhd-ui/quiz-funnel-adhd-ui deviation on this
   page — neither skill defines a desktop in-page sidebar layout (their
   desktop pattern is the landing-page hero/feature-grid shape); this
   reuses only existing tokens/radii/shadows for it, see the report. */
@media (min-width: 1024px) {
  .rp-hero-float { right: 44px; bottom: 26px; width: 170px; }
  .rp-hero-disclaimer { padding-right: 234px; }
  .rp-illustration.rp-illustration-float { height: 170px; }
  .rp-illustration.rp-intro-image { height: 450px; }
  .rp-chart-panel { padding: 22px; }
  .rp-gauge-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 26px 22px; }
  .rp-readings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rp-intro-window { padding: 32px 40px 38px; }
  .rp-intro-window-bg { height: 165px; }
  .rp-illustration.rp-intro-window-image { max-width: 300px; height: 170px; }
  .rp-intro-window-title { font-size: 29px; }
  /* T023: widened further on top of the earlier 680/600 -> 760/720
     bump (see git log) per explicit user request for more breathing
     room. .rp-shell 1140 -> 1260, .rp-main 760 -> 880, .rp-band-inner
     720 -> 800 below — kept proportional to the sidebar's own fixed
     240px/48px-gap (240 + 48 + 880 = 1168, comfortably inside the
     shell's 1260 - 80px padding = 1180px inner width) and still well
     short of a 1000px+ reading-width text column.
     Follow-up: per explicit user request, the gap to the sidebar was
     tightened (48 -> 32, pulling the sidebar closer/leftward) and
     .rp-main widened (880 -> 950) so the main column takes up more of
     the row. .rp-shell's own cap was bumped 1260 -> 1320 to give that
     extra width room without eating into the sidebar (240 + 32 + 950 =
     1222, comfortably inside the new 1320 - 80px padding = 1240px
     inner width).
     Follow-up: the sidebar was taken out of this flex row entirely —
     see .rp-toc-desktop below, now position:fixed and floating over
     the page instead of reserving its own column — so .rp-main is the
     row's only flex child now and .rp-shell's gap no longer has a
     second item to apply to (left declared; harmless no-op). .rp-main
     widened again (950 -> 1100) to reclaim the space the sidebar used
     to occupy, now that nothing else in the row needs it.
     Follow-up: 1100 was too wide per explicit user feedback — dialed
     back to 900. */
  .rp-shell { max-width: 1320px; display: flex; gap: 32px; align-items: flex-start; padding: 56px 40px 80px; }
  /* Follow-up (round 24): the sidebar is back in this flex row as a
     real second flex item (position:sticky, not position:fixed — see
     .rp-toc-desktop below) per explicit user request: a fixed sidebar
     positioned purely from viewport-width math, independent of where
     .rp-main actually rendered, could overlap the content column at
     plenty of real desktop widths (anywhere the viewport was wide
     enough for the 1024px breakpoint but narrower than ~1100px, main's
     own effective width and the sidebar's viewport-anchored position
     landed on top of each other) — flexbox guarantees that can't happen
     once the sidebar is an actual sibling again. .rp-main dialed back
     1000 -> 988 so main (988) + the row's own 32px gap + the sidebar's
     220px add up to exactly 1240 (.rp-shell's 1320px cap minus its own
     80px side padding) — the row's full available width, zero slack,
     so the sidebar sits flush against the shell's own right edge (as
     far right as this page's layout allows) with guaranteed breathing
     room from .rp-main on its other side. */
  .rp-main { flex: 1; min-width: 0; max-width: 988px; }
  .rp-toc-mobile { display: none; }
  /* Simplified per a reference layout the user supplied, as closely as
     this page's own needs allow: that reference's aside is plain text
     with no background/border/shadow at all, but ours needs to read as
     a floating card wherever it passes over a colored band behind it —
     a fully transparent version would go illegible there. Kept a flat
     white fill only; dropped the card border, colored top accent,
     shadow, type badge, "unlock" banner, and share/email buttons
     entirely. position:sticky (not fixed) is what makes it "float" here
     — it scrolls with the page until it hits top:56px, then holds
     there while .rp-main scrolls past underneath, the same visual
     effect fixed gave, just driven by its real flex-item position
     (width:220px, flex-shrink:0) instead of independent viewport math,
     which is what removes the overlap risk. top:56px matches .rp-shell's
     own padding-top, so the sidebar's own top edge lines up exactly
     with the header band's top edge (the highest point on the page).
     z-index sits above .rp-toc-mobile's own 5 for when a passing band's
     own content/background would otherwise paint over it mid-scroll. */
  .rp-toc-desktop {
    display: flex; flex-direction: column;
    position: sticky; top: 56px;
    width: 220px; flex-shrink: 0; z-index: 6;
    background: var(--white);
    /* White margin around the list when it passes over the yellow section;
       a shadow, so the layout doesn't move. Invisible on white. */
    border-radius: 4px; box-shadow: 0 0 0 14px var(--white);
    /* template.js emits this markup (and the mobile toggle sharing its
       function) BEFORE .rp-main in the DOM — required so the mobile
       toggle's own position:sticky (top:0) anchors to the very top of
       the page, not after all its content. order:1 reorders this
       purely visually, right of .rp-main (default order:0), without
       touching that DOM position — a plain flexbox order flip, not a
       markup change. */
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
  /* Matches .rp-band-hero's own background (var(--marigold-50)) per
     explicit user request, instead of the neutral --card tint every
     other hover state on this page uses. */
  .rp-toc-desktop ol a:hover { background: var(--marigold-50); }
  .rp-toc-note { font-size: 12px; font-weight: 500; color: var(--ink-faint); line-height: 1.6; margin: 0; }

  /* .rp-band-inner's base 600px cap (set above, used on mobile/tablet
     too) was the real bottleneck for "cramped" at desktop width — .rp-
     main's own max-width increase just above does nothing if every
     band's actual text column still clamps to 600px inside it.
     Follow-up: raised 800 -> 860 alongside .rp-main's 880 -> 950 bump
     above — each band's own 44px/side padding (88 total) subtracted
     from 950 leaves 862px of content room, so 860 actually reaches it
     instead of leaving the extra width unused as dead padding.
     Follow-up: raised again, 860 -> 1010, alongside .rp-main's 950 ->
     1100 bump (1100 - 88 = 1012 of content room).
     Follow-up: dialed back to 810 alongside .rp-main's 1100 -> 900.
     Follow-up: widened again, 810 -> 900, alongside .rp-main's 900 ->
     1000 bump (1000 - 88 of each band's own 44px/side padding = 912 of
     content room, so 900 just about reaches it). */
  .rp-band-inner { max-width: 900px; }
  .rp-h1 { font-size: 46px; }
  .rp-band.rp-band-hero { padding-top: 112px; padding-bottom: 112px; }
  .rp-hero-wave { height: 86px; }
  .rp-hero-type-lead { font-size: 26px; }
  .rp-hero-type-emphasis { font-size: 58px; }
  h2.rp-h2 { font-size: 34px; }
  .rp-chapter-head h2.rp-h2 { font-size: 50px; }
  .rp-section-num { width: 38px; height: 38px; font-size: 17px; }
  .rp-feature-grid { grid-template-columns: 1fr 1fr; }
  .rp-plain-grid { grid-template-columns: 1fr 1fr; }
  .rp-band { margin: 0 0 20px; padding: 44px 44px 58px; border-radius: 28px; clip-path: none !important; }
  /* --shift: half of the sidebar's 220px + 32px gap. Shared links have no
     sidebar, so there it is half of whatever .rp-main's 988px cap leaves. */
  .rp-band.rp-band-wave { --wave: 120px; --shift: 126px; padding-top: calc(var(--wave) + 28px); padding-bottom: calc(var(--wave) + 36px); }
  .rp-shell:not(:has(.rp-toc-desktop)) .rp-band-wave { --shift: max(0px, (min(100vw, 1320px) - 1068px) / 2); }
  .rp-band:first-of-type { padding-top: 44px; }
  .rp-band.rp-band-hero:first-of-type { padding-top: 112px; }
  .rp-offer-grid { flex-direction: row; }
  .rp-offer-card { flex: 1; }
}

@media (min-width: 480px) {
  .rp-feature-grid { grid-template-columns: 1fr 1fr; }
  .rp-plain-grid { grid-template-columns: 1fr 1fr; }
}
`;

const FONT_LINK_ID = 'rp-results-font-inter';

// Inter isn't in index.html's Google Fonts <link> (that file is never
// edited by this task — see the "never touch index.html" rule elsewhere
// in this folder's comments), so it's loaded the same way this file
// already injects its own <style> tag: a runtime side effect, not a
// static-file edit. Weights cover every place .rp-root's new Inter base
// font actually renders at a non-default weight (400/500/600/700).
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
