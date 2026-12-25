/* Executive Function Check: its result sections. The page itself (test,
   storage, sidebar, sources) is engine.js. */

import * as data from './data-executive.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  LEVEL_WORD, list, lowerFirst, cap, meterWith, chartKey, section, text, cards, skillSection, hiddenSection, areaText, chart, comparison, planBox, endButtons,
} from './ui.js';
import { LEVEL_COLOR } from './drawing.js';
import { heroScene, skillScene, towers, mountTowers, iceberg } from './visuals-executive.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const AREA_WORDS = { low: 'Your answers show little cost here.', signOf: (k) => (SKILLS[k] ? SKILLS[k].heading.toLowerCase() : 'hidden effort') };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[r.ranked.length - 1]; const T = SKILLS[top.key]; const n = r.skills.filter((s) => s.level === 'high').length;
  const even = top.pct - low.pct < 10;
  // Skills level with the top one share the headline.
  const tied = r.ranked.filter((s) => s.pct === top.pct);
  const names = list(tied.map((s, i) => (i ? lowerFirst(SKILLS[s.key].name) : SKILLS[s.key].name)));
  const head = top.level === 'low' ? 'Your everyday skills look mostly steady.'
    : even ? 'The strain is spread quite evenly across all five skills.' : `${names} ${tied.length > 1 ? 'take' : 'takes'} the most out of you.`;
  const first = top.level === 'low'
    ? "None of the five skills came out as more than a small challenge. That's good to know. If daily life still feels harder than it should, look at your hidden effort below, because coping well can cover a lot."
    : even ? 'No single skill stands out, so it may be hard to say what exactly is wrong, only that everything takes effort.'
      : `Of the five skills, ${tied.length > 1 ? 'these are' : `${T.short} is`} where your answers show the most strain. ${low.level !== 'high' ? `${SKILLS[low.key].name} came out as the lightest, so that's something you can lean on.` : 'The others came out as a big challenge too, which can make ordinary days feel like hard work.'}`;
  const second = n > 1 ? `${['', '', 'Two', 'Three', 'Four', 'All five'][n]} of your skills came out as a big challenge. They tend to pull on each other: a late start makes time tighter, and tight time leaves less room to plan or stay calm.` : '';
  return section('overview', 'Your Overview', head, `
      ${text(first, second)}
      ${chart('How much each skill is costing you', '0 is no strain and 100 is the most this test can show. Drag to turn it.',
    `${towers(r.skills)}
          <label class="ex-turn">Turn the chart<input type="range" id="exTurn" min="-55" max="55" value="-28"></label>`,
    chartKey(r.skills, SKILLS, LEVEL_COLOR, (s) => `${cap(LEVEL_WORD[s.level])} challenge`))}
      <h3>How this fits with ADHD</h3>
      ${text(
    c.text('Executive dysfunction is one of the key features of ADHD, and it is not the same as laziness or not caring [cleveland]. A review of 83 studies found that groups with ADHD did worse on every kind of executive function test it looked at, with medium-sized differences [willcutt].'),
    c.text('The same review found that not everyone with ADHD has these difficulties. Other conditions can also look very similar [ginapp], and so can stress or a run of bad sleep. This test can show you a pattern. It can\'t tell you the cause.'),
  )}`);
}
function lifeAreas(r, c) {
  const top = r.areas[0];
  const lead = top.level === 'low' ? 'No area of your life stands out as costly.'
    : top.pct - r.areas[r.areas.length - 1].pct < 5 ? 'It shows up about equally in every part of your life.' : `It shows up most in ${AREAS[top.key].name.toLowerCase()}.`;
  return section('areas', 'Where It Costs You', lead, `
      ${text('Each statement you answered belongs to a skill and also to a part of your life. These are the same answers, sorted by where the cost lands.')}
      <div class="ex-bars">${r.areas.map((a) => `
        <div class="ex-bar-row"><div class="ex-bar-head"><h4>${AREAS[a.key].name}</h4><strong>${a.pct}</strong></div>
          <div class="ex-bar3d" aria-hidden="true"><i style="--w:${a.pct}%;--c:${LEVEL_COLOR[a.level]}"></i></div>
          <p>${areaText(a, AREAS, AREA_WORDS)}</p></div>`).join('')}
      </div>
      ${text(
    c.text('This matches what studies see. In adults, everyday ratings of executive function predicted all 11 measures of difficulty at work that one study looked at, and did so better than laboratory tests [barkley10]. In another, 45 adults with ADHD reported debts and impulse buying more often than 51 adults without it [bangma].'),
  )}`);
}
function hidden(h, c) {
  return hiddenSection(h, HIDDEN, c, `${meter(h)}
      <figure class="ex-ice-box">${iceberg(h.pct)}<figcaption>The higher your score, the deeper the part nobody sees.</figcaption></figure>`);
}
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your First Step', 'Pick one thing, not five.', `
      ${text(c.text(`For you, that's “${k.heading}”. Try an if-then plan: you choose the moment in advance, so you don't have to decide when it comes. A review of 28 comparisons found that plans like this helped people with mental health problems reach their goals [toli].`))}
      ${planBox('Your if-then plan', k.plan)}
      <h3>These skills can be supported</h3>
      ${text(c.text('In a trial with 86 adults who still had ADHD symptoms while taking medication, cognitive behavioural therapy (CBT) helped about twice as many people as relaxation training with educational support did [safren].'))}${comparison('People whose ADHD symptoms clearly improved', [[67, 'with CBT'], [33, 'with relaxation and education']],
    'Improvement was measured with an ADHD rating scale by assessors who didn\'t know who had which treatment.')}
      ${text("If these results sound like your life, they're worth taking to a doctor or a psychologist. Bring two or three real examples from the last month. Concrete stories help more than a score.")}
      ${endButtons(backHref)}`);
}

runQuiz({
  meta: QUIZZES.executive, data,
  sub: 'See how much five everyday skills are costing you, and where in your life it shows.',
  intro: `<p>Do you know what to do, and still not do it?</p>
        <p>Executive functions are the mental skills that help you start, plan, keep track of time, hold things in mind and stay steady. When they don't work reliably, it's called executive dysfunction, and it's one of the key features of ADHD. It's easy to miss, because from the outside it can look like laziness, carelessness or a bad mood.</p>
        <p>This test looks at five of these skills, the areas of life they touch, and the effort you may be spending to cover for them. Think about how the last six months have usually been, not your best or worst day.</p>
        <p>Let's get started!</p>`,
  hero: heroScene,
  sections: (r, { c, backHref }) => [
    overview(r, c),
    lifeAreas(r, c),
    cards(r.signs, {
      heading: 'What You May Have Called It',
      lead: 'You may have been blaming your character for a skill.',
      intro: 'These cards come from your own answers. On the front is a label people often give themselves. Turn the card over to see what may be going on instead.',
      none: "This part turns over the labels people often give themselves. None of the signs sounded clearly like you, so there's nothing to turn over.",
      front: 'You may call it',
      back: (q) => (SKILLS[q.skill] ? SKILLS[q.skill].heading : 'Hidden effort'),
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: skillScene, line: `${SKILLS[s.key].name} is a ${LEVEL_WORD[s.level]} challenge for you.` })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
  mount: mountTowers,
});
