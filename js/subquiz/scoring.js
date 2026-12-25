/* Sub quizzes: scoring and storage. No markup here.
   answers[i] is the option picked, 0 (exactly like me) .. 6 (not like me at all).
   Everything stays in this browser: nothing here is sent anywhere. */

import { traitLevel } from '../screens/results/data/traitReadings.js';

// Turns { skill: [4 statements] } into four rounds through the skills, so
// neighbouring statements are never about the same one.
export const rounds = (groups) => [0, 1, 2, 3].flatMap((n) => Object.entries(groups).map(([skill, items]) => ({ skill, ...items[n] })));

const isAnswer = (a) => Number.isInteger(a) && a >= 0 && a <= 6;

// `meta` is the quiz's entry in registry.js.
export function quizStore(meta) {
  const read = (key) => {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      const ok = v && v.version === meta.version && Array.isArray(v.answers) && v.answers.length === meta.count;
      return ok ? v : null;
    } catch (e) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  };
  const emptyAnswers = () => Array(meta.count).fill(null);
  return {
    emptyAnswers,
    loadDraft: () => { const d = read(meta.draftKey); return d ? d.answers.map((a) => (isAnswer(a) ? a : null)) : emptyAnswers(); },
    saveDraft: (answers) => write(meta.draftKey, { version: meta.version, answers }),
    clearDraft: () => { try { localStorage.removeItem(meta.draftKey); } catch (e) { /* storage unavailable */ } },
    loadResult: () => { const r = read(meta.resultKey); return r && r.answers.every(isAnswer) ? r : null; },
    saveResult: (answers) => write(meta.resultKey, { version: meta.version, answers, savedAt: Date.now() }),
  };
}

// 0-6 per statement and 0-100 per group, higher = more strain.
// `data` is a quiz's data file.
export function scoreQuiz({ QUESTIONS, SKILL_ORDER, AREAS }, answers) {
  const items = QUESTIONS.map((q, i) => ({ ...q, i, strain: q.reverse ? answers[i] : 6 - answers[i] }));
  const pct = (list) => Math.round((list.reduce((s, q) => s + q.strain, 0) / (list.length * 6)) * 100);
  const summary = (key, list) => { const p = pct(list); return { key, pct: p, level: traitLevel(p) }; };
  const byStrain = (a, b) => b.pct - a.pct; // stable: ties keep the listed order
  const skills = SKILL_ORDER.map((k) => summary(k, items.filter((q) => q.skill === k)));
  const byArea = Object.keys(AREAS).map((k) => ({
    ...summary(k, items.filter((q) => q.area === k)),
    // The statement that costs the most in this area, if any clearly does.
    top: items.filter((q) => q.area === k && q.strain >= 4).sort((a, b) => b.strain - a.strain)[0] || null,
  }));
  return {
    skills,
    ranked: [...skills].sort(byStrain),
    areas: byArea.sort(byStrain),
    hidden: summary('hidden', items.filter((q) => q.skill === 'hidden')),
    // Statements the answers clearly pointed to, strongest first, at most
    // two per skill so one skill can't fill every card.
    signs: items.filter((q) => q.strain >= 4).sort((a, b) => b.strain - a.strain)
      .filter((q, n, all) => all.slice(0, n).filter((o) => o.skill === q.skill).length < 2).slice(0, 6),
  };
}
