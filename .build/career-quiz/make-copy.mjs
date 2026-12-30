/* Writes copy.md from draft.mjs and draft-jobs.mjs. Usage: node make-copy.mjs ratings.jsonl */
import { readFileSync, writeFileSync } from 'node:fs';
import { GROUPS, SKILLS, SKILL_ORDER, HIDDEN, PAGE } from './draft.mjs';
import { JOBS } from './draft-jobs.mjs';
const rate = Object.fromEntries(readFileSync(process.argv[2], 'utf8').trim().split('\n').map((l) => JSON.parse(l)).map((o) => [o.onet, o.rate]));
const o = ['# Career Check: copy for approval', '', 'Made from `draft.mjs` and `draft-jobs.mjs`. Edit those, not this file. [key] points to a source in `research.md`.', ''];
const p = (...x) => o.push(...x, '');
p('## Start screen', `**${PAGE.sub}**`, ...PAGE.intro.flatMap((x) => ['', x]));
p('## Statements');
for (const [k, g] of Object.entries(GROUPS)) p(`### ${k === 'hidden' ? HIDDEN.heading : SKILLS[k].heading}`, ...g.map((s, i) => `${i + 1}. ${s.text}${s.reverse ? ' *(points to the low end)*' : ''}\n   - Heard: “${s.called}”\n   - Turned over: ${s.insight}`));
const walk = (v, d = 0) => typeof v === 'function' ? [`${'  '.repeat(d)}- ${v('A', 'B')}`] : typeof v === 'string' ? [`${'  '.repeat(d)}- ${v}`] : Array.isArray(v) ? v.flatMap((x) => walk(x, d)) : Object.entries(v).flatMap(([k, x]) => typeof x === 'string' ? [`${'  '.repeat(d)}- ${k}: ${x}`] : [`${'  '.repeat(d)}- ${k}:`, ...walk(x, d + 1)]);
p('## 1. Your Work Mix', ...walk(PAGE.overview));
p('## 2. Work You May Not Have Thought Of', ...walk(PAGE.matches));
for (const j of JOBS) { const r = rate[j.onet]; p(`### ${j.title}`, `${j.family} · new ${r.new}, hands ${r.hands}, pace ${r.pace}, quiet ${r.quiet}, own ${r.own}${j.broad ? ' · wider group' : ''}${j.degree ? ' · degree' : ''}${j.seated ? ' · seated' : ''}${j.risk ? ' · risk' : ''}`, `- Day: ${j.day}`, `- Way in: ${j.start}`, `- Search: ${j.search.join(', ')}`, `- Try it: ${j.tryIt}`, `- Plan: ${j.plan}`, `- Source: ${j.ref.startsWith('n:') ? 'https://nationalcareers.service.gov.uk/job-profiles/' : 'https://www.onetonline.org/link/summary/'}${j.ref.slice(2)}`); }
p('## 3. How to Find Them', ...walk(PAGE.search));
p('## 4. What You May Have Been Told', ...walk(PAGE.signs));
p('## 5 to 9. The five needs');
for (const k of SKILL_ORDER) { const s = SKILLS[k]; p(`### ${s.heading}`, ...walk(s)); }
p('## 10. Doors You Closed Early', ...walk(HIDDEN));
p('## 11. Your One-Hour Test', ...walk(PAGE.next));
p('## Card on the results page', ...walk(PAGE.entry));
writeFileSync(new URL('./copy.md', import.meta.url), o.join('\n'));
console.log('National Careers', JOBS.filter((j) => j.ref.startsWith('n:')).length, 'O*NET', JOBS.filter((j) => j.ref.startsWith('o:')).length);
for (const j of JOBS) { const r = rate[j.onet]; console.log(`${j.title} | ${r.new} | ${r.hands} | ${r.pace} | ${r.quiet} | ${r.own}`); }
const text = o.join('\n'), keys = new Set([...text.matchAll(/\[([a-z]+)\]/g)].map((m) => m[1]));
console.log('keys used', [...keys].join(' '));
