/* ============================================================
   Results page — type logic + pricing config
   Pure functions and named, tunable constants only (no DOM/markup
   here). Reads the stored per-user values the quiz already produces
   (js/state.js's buildResultsReport()/buildPatternReport()) but never
   changes how those are computed. Scope: results page only.
   ============================================================ */

// Overall-% -> level label.
const LEVELS = [
  { min: 70, label: 'High' },
  { min: 55, label: 'Medium-high' },
  { min: 40, label: 'Medium' },
  { min: 0, label: 'Low' },
];
export const levelFor = (pct) => LEVELS.find((l) => pct >= l.min)?.label ?? 'Low';

const LOW_THRESHOLD = 40;
const COMBINED_THRESHOLD = 55;

export const TYPE_LABELS = {
  inattentive: 'Inattentive',
  'hyperactive-impulsive': 'Hyperactive-impulsive',
  combined: 'Combined',
};

// inattentive_score = mean(time, overload, paralysis)
export function computeInattentiveScore(pcts) {
  return Math.round((pcts.time + pcts.overload + pcts.paralysis) / 3);
}

// The quiz's two restlessness questions are part of the `impulsivity` pattern
// (state.js's PATTERN_MAP), so that pattern alone is the hyperactive score.
export function computeHyperactiveScore(pcts) {
  return pcts.impulsivity;
}

// Routing: 'low' | 'inattentive' | 'hyperactive-impulsive' | 'combined'
export function computeResultType(overallPct, inattentiveScore, hyperactiveScore) {
  if (overallPct < LOW_THRESHOLD) return 'low';
  if (inattentiveScore >= COMBINED_THRESHOLD && hyperactiveScore >= COMBINED_THRESHOLD) return 'combined';
  if (inattentiveScore === hyperactiveScore) return 'inattentive'; // exact tie below threshold
  return inattentiveScore > hyperactiveScore ? 'inattentive' : 'hyperactive-impulsive';
}

/* ---------------- Pricing ---------------- */
// Every single unlock costs the same (decided: always €9). The
// *_separately values are what a bundle's parts would cost one by one.
export const PRICES = {
  type_guide: 9,
  all_guides: 19,
  all_guides_separately: 27,
  complete: 34,
  complete_separately: 45,
  personal_profile: 9,
  assessment_prep: 9,
};

export const UNLOCK_LABEL = `Unlock your personal profile · €${PRICES.personal_profile}`;

/* ---------------- Fixed copy (verbatim) ---------------- */
export const DISCLAIMER = "This is not an ADHD diagnosis. For a diagnosis, consult a licensed professional.";

// Chart fills, each with its pale partner (same position) for tiles and
// tracks. Never gray or ink as a fill.
export const BAR_COLORS = ['var(--accent)', 'var(--dataviz-coral)', 'var(--dataviz-teal)', 'var(--dataviz-periwinkle)'];
export const BAR_CHIP_COLORS = ['var(--chip-yellow)', 'var(--chip-coral)', 'var(--chip-teal)', 'var(--chip-blue)'];
