/* ============================================================
   Results page: saved results and their links. Each result gets an id and is
   saved in this browser's localStorage. `?r=<id>` opens it again, and
   `&shared=1` shows the public version. The link only works in this browser:
   opening it elsewhere would need a backend.
   ============================================================ */

import { track } from '../../analytics.js';

const STORAGE_PREFIX = 'adhdQuizResult_';
const SESSION_ID_KEY = 'adhdQuizResultId';
const URL_ID_PARAM = 'r';
const URL_SHARED_PARAM = 'shared';

function randomId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// One id per browser session (sessionStorage), reused across re-renders
// of the same results view so repeat saves/shares don't mint a new id
// every time.
export function getOrCreateResultId() {
  try {
    let id = sessionStorage.getItem(SESSION_ID_KEY);
    if (!id) {
      id = randomId();
      sessionStorage.setItem(SESSION_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return randomId(); // storage unavailable — still usable for this render, just not persisted
  }
}

export function saveResultSnapshot(id, snapshot) {
  try { localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(snapshot)); } catch (e) { /* private mode/quota — skip persisting */ }
}
export function loadResultSnapshot(id) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + id);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

export function currentUrlResultId() {
  return new URLSearchParams(location.search).get(URL_ID_PARAM);
}
export function isSharedModeUrl() {
  return new URLSearchParams(location.search).get(URL_SHARED_PARAM) === '1';
}
// Unlock taps and similar events: sent to analytics and logged to the console.
export function logResultEvent(event, data) {
  try { track(event, data); } catch (e) { /* analytics must never break the page */ }
  console.info(`[results] ${event}`, data);
}

// Any `?r=<id>` link has to open on the results screen. Called when results.js
// loads, which is before js/main.js restores its saved state and renders, so
// main.js reads this screen back. (`&shared=1` only picks the variant.)
export function installSharedModeRouting(State) {
  if (currentUrlResultId()) State.setScreen('results');
}
