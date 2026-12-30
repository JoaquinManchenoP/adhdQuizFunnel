/* ============================================================
   Screen: results. Picks what to show from the scores in js/state.js:

     overall under 40%   -> results/lowScore.js
     inattentive         -> results/template.js + results/data/inattentive.js
     hyperactive-impulsive, combined
                         -> results/legacy.js, until they have a data file

   `?r=<id>` opens a result saved in this browser (results/storage.js), and
   `&shared=1` shows the public version of it.

   `?type=inattentive` (the wiki's links) opens that type's page for anyone:
     quiz not taken  -> its header, with the rest blurred behind a pop-up
     quiz taken      -> the page with their scores; paid parts stay locked
                        until they are bought (results/unlocks.js)
   ============================================================ */

import { renderLegacyResults } from './results/legacy.js';
import { renderTypeResultsPage, renderTypeGate } from './results/template.js';
import { renderLowScoreResults } from './results/lowScore.js';
import { injectResultsStyles } from './results/styles.js';
import {
  computeInattentiveScore, computeHyperactiveScore, computeResultType, levelFor, TYPE_LABELS,
} from './results/config.js';
import {
  currentUrlResultId, currentUrlTypeKey, isSharedModeUrl, loadResultSnapshot, latestResultSnapshot,
  saveResultSnapshot, getOrCreateResultId, logResultEvent,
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

const typeOf = ({ overallPct, pcts }) => computeResultType(overallPct, computeInattentiveScore(pcts), computeHyperactiveScore(pcts));

// `type` is the page to show, normally the person's own type. Returns null for
// a type without a data file.
function renderFromValues(values, shared = false, type = typeOf(values)) {
  const { overallPct, pcts, traitScores } = values;
  if (type === 'low') return renderLowScoreResults(overallPct);

  const data = TYPE_DATA_FILES[type];
  if (!data) return null;
  return renderTypeResultsPage({
    typeKey: type, typeLabel: TYPE_LABELS[type], data, isOwnType: type === typeOf(values),
    overallPct, level: levelFor(overallPct), inattentiveScore: computeInattentiveScore(pcts), hyperactiveScore: computeHyperactiveScore(pcts), pcts, traitScores,
  }, shared);
}

const quizValues = (state) => {
  const report = state.buildResultsReport();
  return { overallPct: report.totalPct, pcts: report.pattern.pcts, traitScores: report.traits };
};

// Remembers in this browser that the quiz was taken, and with what scores.
// Called once the email is accepted, for every type.
export function saveQuizResult(state) {
  const values = quizValues(state);
  saveResultSnapshot(getOrCreateResultId(), { typeKey: typeOf(values), ...values, savedAt: Date.now() });
}

// Whether this address opens a results page instead of the quiz.
export function urlOpensResults() {
  return Boolean(currentUrlResultId() || TYPE_DATA_FILES[currentUrlTypeKey()]);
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

  const type = currentUrlTypeKey();
  if (TYPE_DATA_FILES[type]) {
    const snapshot = latestResultSnapshot();
    return snapshot
      ? renderFromValues(snapshot, false, type)
      : renderTypeGate({ typeKey: type, typeLabel: TYPE_LABELS[type], data: TYPE_DATA_FILES[type] });
  }

  // Straight from the quiz.
  return renderFromValues(quizValues(state)) || renderLegacyResults(state);
}

// Unlock buttons only log for now: there is no payment integration yet.
window.rpUnlock = function rpUnlock(product, resultId) {
  logResultEvent('result_unlock_clicked', { product, result_id: resultId });
  console.info(`[results] "${product}" unlock tapped — payment integration not built yet (see report).`);
};
