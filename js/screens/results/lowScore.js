/* ============================================================
   Results page — low-score state
   overall_pct < LOW_THRESHOLD (40): no type, no locked blocks, no
   offer — just the number, one plain sentence, and the disclaimer.
   ============================================================ */

import { DISCLAIMER } from './config.js';
import { injectResultsStyles } from './styles.js';
import { setNoIndex } from '../../utils.js';

export function renderLowScoreResults(overallPct) {
  injectResultsStyles();
  setNoIndex();
  return `
    <div class="rp-root">
      <div class="rp-low-score">
        <h1 class="rp-h1" style="text-align:center;">Overall pattern strength: ${overallPct}% · Low</h1>
        <p class="rp-hook">Your answers don't show strong signs of the patterns commonly associated with ADHD.</p>
        <p class="disclaimer" style="text-align:center;">${DISCLAIMER}</p>
      </div>
    </div>`;
}
