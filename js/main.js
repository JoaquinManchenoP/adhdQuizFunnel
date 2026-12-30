/* ============================================================
   Entry point of the main quiz: draws the current screen (render), handles
   every tap, and starts the page.

   The screens' markup uses inline onclick="..." handlers. Functions in a
   module aren't global, so the ones the markup calls are put on `window`
   near the bottom of this file.
   ============================================================ */

import * as State from './state.js';
import { topbarHtml } from './components/topbar.js';
import { progressBlockHtml } from './components/progress.js';
import { renderGenderSelect } from './screens/genderSelect.js';
import { renderAgeSelect } from './screens/ageSelect.js';
import { renderDiagnosisStatus } from './screens/diagnosisStatus.js';
import { renderBreather, animateBreatherTimer, ensureBreatherImageVisible, BREATHERS } from './screens/breather.js';
import { renderQuestion } from './screens/question.js';
import { renderCalculating, animateCalculatingScreen } from './screens/calculating.js';
import { renderInstantResult, animateResultGauge } from './screens/instantResult.js';
import { renderSparkloop } from './screens/sparkloop.js';
import { renderThankYou } from './screens/thankYou.js';
import { renderResults, urlOpensResults, saveQuizResult } from './screens/results.js';
import { prefersReducedMotion, hydrateIcons } from './utils.js';
import { poseThinkingSvg } from './components/companion.js';
import { track, trackScreen, trackQuizStarted, secondsSinceStart, utm } from './analytics.js';

// Shared by every milestone log below, so the style only lives in one place.
function logMilestone(label) {
  console.log('%c' + label, 'font-weight:bold;color:#a9790a;');
}

// Logs the instant SparkLoop's own recommendations overlay appears in the
// DOM — independent of armSparkloopFallback() below (which reacts to the
// same element for its own, unrelated purpose). Disconnects after a
// generous window regardless of outcome — armSparkloopFallback's own
// 8s timer has already acted on a no-show by then, so there's nothing
// left for this purely-diagnostic observer to usefully catch.
(function watchForSparkloopMount() {
  if (document.querySelector('sparkloop-signup-flow')) {
    logMilestone('[SparkLoop] Recommendations page loaded');
    return;
  }
  const mo = new MutationObserver(() => {
    if (document.querySelector('sparkloop-signup-flow')) {
      logMilestone('[SparkLoop] Recommendations page loaded');
      mo.disconnect();
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => mo.disconnect(), 15000);
})();

let quizCompletedTracked = false;
// Guards the very first render() of a page load (see render() below) —
// there's no meaningful prior screen to crossfade FROM on a fresh load,
// only ever a later screen-to-screen swap.
let hasRenderedOnce = false;

const SCREENS = {
  genderSelect: renderGenderSelect,
  ageSelect: renderAgeSelect,
  diagnosisStatus: renderDiagnosisStatus,
  breather: renderBreather,
  question: renderQuestion,
  calculating: renderCalculating,
  instantResult: renderInstantResult,
  sparkloop: renderSparkloop,
  thankYou: renderThankYou,
  results: renderResults,
};
// These bring their own full-page layout: no shared top bar or progress bar.
const FULL_PAGE = ['genderSelect', 'thankYou', 'results'];
const TITLED = ['question', 'ageSelect', 'diagnosisStatus', 'breather'];

function render() {
  // The first screen's yellow has to cover the whole page, overscroll included
  // (index.html's `html.adhd-gender-active`), and only while it's showing.
  document.documentElement.classList.toggle('adhd-gender-active', State.screen === 'genderSelect');
  const body = SCREENS[State.screen](State);
  const html = FULL_PAGE.includes(State.screen)
    ? body
    : topbarHtml(State, TITLED.includes(State.screen)) + progressBlockHtml(State) + body;
  const apply = () => { document.getElementById('card').innerHTML = html; hydrateIcons(); };
  // Crossfade between screens, but not on the first render: there is nothing
  // to fade from, and the transition's snapshot covers the whole window, which
  // flashed over the page when SparkLoop sent people back here.
  if (hasRenderedOnce && document.startViewTransition && !prefersReducedMotion()) {
    // The browser may skip a transition (e.g. in a hidden tab). The content
    // still updates, so the rejection is only silenced.
    const transition = document.startViewTransition(apply);
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  } else {
    apply();
  }
  hasRenderedOnce = true;
  // The blurred page for people who haven't taken the quiz isn't a results view.
  trackScreen(document.querySelector('.rp-gate') ? 'resultsGate' : State.screen, State.qIndex);
  if (State.screen === 'instantResult') {
    if (!quizCompletedTracked) {
      quizCompletedTracked = true;
      track('quiz_completed', { subtype: State.fullScoring().subtype });
    }
    logMilestone('[Results] Results page loaded');
    const percent = State.teaserPercent();
    setTimeout(() => animateResultGauge(percent), 200);
  }
  if (State.screen === 'breather') ensureBreatherImageVisible();
}

const markSelected = (i, option = '.option', cls = 'selected') => document.querySelectorAll(`#card ${option}`).forEach((btn, idx) => btn.classList.toggle(cls, idx === i));
function goTo(screen) { State.setScreen(screen); render(); }

// Tapping a gender only marks it. "Continue" or "Skip" moves on.
function selectGenderOption(i) {
  State.setSelectedGender(i);
  markSelected(i, '.adhd-gender-opt', 'adhd-opt-selected');
}
function advanceFromGender() {
  trackQuizStarted();
  goTo('ageSelect');
}
function skipGender() {
  // Skipping clears an option that was already tapped, so nothing is recorded.
  State.setSelectedGender(null);
  advanceFromGender();
}
function selectAge(i) {
  State.setSelectedAge(i);
  markSelected(i);
  setTimeout(() => goTo('diagnosisStatus'), 220);
}
function selectDiagnosis(i) {
  State.setSelectedDiagnosis(i);
  markSelected(i);
  setTimeout(() => { State.setQIndex(0); goTo('question'); }, 220);
}
function selectAnswer(i) {
  State.setAnswer(State.qIndex, i);
  markSelected(i);
  setTimeout(() => {
    const answeredCount = State.qIndex + 1;
    if (State.qIndex >= State.QUESTIONS.length - 1) {
      goTo('calculating');
      setTimeout(() => animateCalculatingScreen(State), 60);
      setTimeout(() => {
        if (State.screen === 'calculating') goTo('instantResult');
      }, 8000);
      return;
    }
    // Every 6 questions: 5 breathers over 34 questions, so the last one
    // ("Almost through") lands with 4 to go.
    if (answeredCount % 6 === 0) {
      State.setBreatherIndex((answeredCount / 6 - 1) % BREATHERS.length);
      goTo('breather');
      setTimeout(() => animateBreatherTimer(), 60);
      setTimeout(() => {
        if (State.screen === 'breather') { State.setQIndex(State.qIndex + 1); goTo('question'); }
      }, 4000);
    } else {
      State.setQIndex(State.qIndex + 1);
      render();
    }
  }, 220);
}
function continueFromSparkloop() { goTo('results'); }
function goBack() {
  if (State.screen === 'ageSelect') goTo('genderSelect');
  else if (State.screen === 'diagnosisStatus') goTo('ageSelect');
  else if (State.screen === 'question') {
    if (State.qIndex > 0) State.setQIndex(State.qIndex - 1);
    else State.setScreen('diagnosisStatus');
    render();
  } else if (State.screen === 'instantResult') { State.setQIndex(State.QUESTIONS.length - 1); goTo('question'); }
}

// SparkLoop's widget notices the sign-up by itself and covers the page. Leave
// it alone: covering, polling or nudging it was what caused visible glitches
// (tested against a bare page). This only steps in if it never shows up.
// Returns the timer, so a failed sign-up can cancel it.
function armSparkloopFallback() {
  return setTimeout(() => {
    if (!document.querySelector('sparkloop-signup-flow')) goTo('sparkloop');
  }, 8000);
}

// A plain hand-off screen, shown the moment the email is sent. SparkLoop's
// overlay fades in over whatever is behind it, and over the colorful results
// that fade looked like a glitch.
function showSparkloopBridge() {
  document.getElementById('card').innerHTML = `
    <div class="fade-in sparkloop-bridge">
      <div class="sparkloop-bridge-icon char-pop-in">${poseThinkingSvg(74)}</div>
      <p class="lede centered small">One second<span class="sparkloop-bridge-dots"><span>.</span><span>.</span><span>.</span></span></p>
    </div>
  `;
  hydrateIcons();
}

async function submitEmail(e) {
  e.preventDefault();
  const email = document.getElementById('emailInput').value;
  const s = State.fullScoring();
  const report = State.buildResultsReport();
  const fallbackTimer = armSparkloopFallback();
  // Also replaces the form, so it can't be submitted twice.
  showSparkloopBridge();
  try {
    const res = await fetch('/.netlify/functions/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email, subtype: s.subtype, score: s.totalScore,
        gender: State.selectedGender !== null ? State.GENDER_OPTIONS[State.selectedGender] : null,
        ageRange: State.selectedAge !== null ? State.AGE_RANGES[State.selectedAge] : null,
        diagnosisStatus: State.selectedDiagnosis !== null ? State.DIAGNOSIS_OPTIONS[State.selectedDiagnosis] : null,
        // Raw answers and scoring version, so a result can be explained later.
        scoringVersion: report.scoringVersion,
        answers: State.answers,
        report,
        ...utm,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error('[subscribe] failed:', res.status, data);
      throw new Error('Subscription request failed');
    }
    track('email_submitted', { subtype: s.subtype, seconds_to_submit: secondsSinceStart() });
    State.setSubmittedEmail(email);
    saveQuizResult(State);
    // No render() here: SparkLoop takes over from the hand-off screen.
  } catch (err) {
    console.error('[subscribe] error:', err);
    track('email_submit_failed');
    clearTimeout(fallbackTimer);
    // The screen is still 'instantResult', so this brings the form back.
    render();
    alert("Something didn't go through. Mind trying again?");
  }
}

/* ============================================================
   DEV-ONLY SCREEN JUMPER — temporary, delete this whole block
   before launch.
   ============================================================ */
function initDevPanel() {
  if (!new URLSearchParams(location.search).has('dev')) return;
  const panel = document.getElementById('devPanel');
  const button = (onclick, color, label) => `<button onclick="${onclick}" style="font-size:11px;padding:6px 10px;border-radius:6px;border:none;background:${color};color:#fff;cursor:pointer;">${label}</button>`;
  const screens = ['genderSelect', 'ageSelect', 'diagnosisStatus', 'question', 'breather', 'calculating', 'instantResult', 'sparkloop', 'results', 'thankYou'];
  panel.style.display = 'flex';
  panel.innerHTML = [
    button('devFillFakeData()', '#8a5a00', '🎲 fake answers'),
    // The free teaser with a chosen pattern on top.
    ...Object.keys(State.PATTERN_LABELS).map((key) => button(`devForcePattern('${key}')`, '#2d5a8a', `teaser → ${State.PATTERN_LABELS[key]}`)),
    // The results page with a chosen type.
    ...['inattentive', 'hyperactive-impulsive', 'combined', 'low'].map((key) => button(`devForceType('${key}')`, '#8a2d5a', `results → ${key}`)),
    ...screens.map((s) => button(`devJumpTo('${s}')`, '#333', s)),
  ].join('');
  // The panel is fixed to the bottom: keep the end of the page readable above it.
  document.querySelector('.stage').style.paddingBottom = panel.offsetHeight + 'px';
}
function devJumpTo(targetScreen) {
  if (targetScreen === 'question') State.setQIndex(0);
  if (targetScreen === 'breather') State.setBreatherIndex(0);
  goTo(targetScreen);
}
function devFillFakeData() {
  State.devRandomAnswers();
  State.setSubmittedEmail('dev@example.com');
  render();
}
function devForcePattern(key) {
  State.devForcePrimaryPattern(key);
  goTo('instantResult');
}
function devForceType(key) {
  State.devForceType(key);
  saveQuizResult(State);
  State.setSubmittedEmail('dev@example.com');
  goTo('results');
}

// "Take the quiz again" on the thank-you screen — must clear the saved
// progress before reloading, or restore() below would just put the
// visitor right back on thankYou, making this button a no-op.
function restartQuiz() {
  State.clearSaved();
  location.reload();
}

// Called by the inline onclick="" handlers in the markup.
Object.assign(window, {
  selectGenderOption, advanceFromGender, skipGender, selectAge, selectDiagnosis, selectAnswer, goBack,
  continueFromSparkloop, submitEmail, restartQuiz,
  devJumpTo, devFillFakeData, devForcePattern, devForceType,
});

// Put back this tab's saved progress before the first render, so a refresh
// stays on the same screen. Must run before the SparkLoop check below, whose
// screen wins.
State.restore();
if (urlOpensResults()) State.openScreen('results');

// SparkLoop sends people back here with ?from=sparkloop. index.html covers the
// page (#sparkloopReturnMask) until the first render below is done.
const isSparkloopReturn = new URLSearchParams(location.search).get('from') === 'sparkloop';
if (isSparkloopReturn) State.setScreen('results');

render();
initDevPanel();

if (isSparkloopReturn) {
  const returnMask = document.getElementById('sparkloopReturnMask');
  if (returnMask) {
    returnMask.classList.add('fade-out');
    setTimeout(() => returnMask.remove(), 320);
  }
}
