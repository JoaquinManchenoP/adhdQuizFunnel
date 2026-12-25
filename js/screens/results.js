/* ============================================================
   Screen: results. Picks what to show from the scores in js/state.js:

     overall under 40%   -> results/lowScore.js
     inattentive         -> results/template.js + results/data/inattentive.js
     hyperactive-impulsive, combined
                         -> results/legacy.js, until they have a data file

   `?r=<id>` opens a result saved in this browser (results/storage.js), and
   `&shared=1` shows the public version of it.
   ============================================================ */

import * as State from '../state.js';
import { renderLegacyResults } from './results/legacy.js';
import { renderTypeResultsPage } from './results/template.js';
import { renderLowScoreResults } from './results/lowScore.js';
import { injectResultsStyles } from './results/styles.js';
import {
  computeInattentiveScore, computeHyperactiveScore, computeResultType, levelFor, TYPE_LABELS,
} from './results/config.js';
import {
  currentUrlResultId, isSharedModeUrl, loadResultSnapshot, logResultEvent, installSharedModeRouting,
} from './results/storage.js';
import { inattentiveData } from './results/data/inattentive.js';

// To give another type the in-depth page, add its data file here.
const TYPE_DATA_FILES = { inattentive: inattentiveData };

function unavailableLinkHtml() {
  injectResultsStyles();
  return `
    <div class="rp-root">
      <div class="rp-low-score">
        <p class="rp-hook">This saved link isn't available in this browser.</p>
        <p style="font-weight:600;font-size:13px;color:var(--ink-faint);">Results saved on this page are stored on the device that took the quiz — opening the link on a different browser or device can't load them yet.</p>
      </div>
    </div>`;
}

// Returns null for a type without a data file.
function renderFromValues({ overallPct, pcts, traitScores }, shared = false) {
  const inattentiveScore = computeInattentiveScore(pcts);
  const hyperactiveScore = computeHyperactiveScore(pcts);
  const type = computeResultType(overallPct, inattentiveScore, hyperactiveScore);

  if (type === 'low') return renderLowScoreResults(overallPct);

  const data = TYPE_DATA_FILES[type];
  if (!data) return null;
  return renderTypeResultsPage({
    typeKey: type, typeLabel: TYPE_LABELS[type], data,
    overallPct, level: levelFor(overallPct), inattentiveScore, hyperactiveScore, pcts, traitScores,
  }, shared);
}

export function renderResults(state) {
  const linkedId = currentUrlResultId();

  if (linkedId) {
    const snapshot = loadResultSnapshot(linkedId);
    if (!snapshot) return unavailableLinkHtml();
    // A saved hyperactive-impulsive or combined result can't be reopened yet:
    // the original screen needs the live quiz state.
    return renderFromValues(snapshot, isSharedModeUrl()) || unavailableLinkHtml();
  }

  // Straight from the quiz.
  const report = state.buildResultsReport();
  return renderFromValues({ overallPct: report.totalPct, pcts: report.pattern.pcts, traitScores: report.traits }) || renderLegacyResults(state);
}

// Unlock buttons only log for now: there is no payment integration yet.
window.rpUnlock = function rpUnlock(product, resultId) {
  logResultEvent('result_unlock_clicked', { product, result_id: resultId });
  console.info(`[results] "${product}" unlock tapped — payment integration not built yet (see report).`);
};

// On load, before js/main.js renders: see the note in results/storage.js.
installSharedModeRouting(State);
