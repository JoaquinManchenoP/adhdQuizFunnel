/* Growth Check: its result sections. The page itself (test, storage,
   sidebar, sources) is engine.js. Unlike the other quizzes this one shows
   strength, so every number on the page goes through strength(). */

import * as data from './data-growth.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, lowerFirst, meterWith, chartKey, section, text, cards, skillSection, hiddenSection, areaText, chart, planBox, endButtons,
} from './ui.js';
import { stage3d, mount3d } from './scene3d.js';
import { heroScene, skillScene, garden, GARDEN_R, gardenHeight, roots, seeds, habitTime, strength, COLOR } from './visuals-growth.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(COLOR, strength);
const AREA_WORDS = { low: 'You have good ground to grow from here.', lead: 'What may be in the way', signOf: (k) => (SKILLS[k] ? SKILLS[k].heading.toLowerCase() : 'goals you put away') };
const NOTE = { low: 'Growing well', moderate: 'Growing slowly', high: 'Needs some care' };
const WEEK_KEY = 'adhdGrowthCheckWeek';

function overview(r, c) {
  const weak = r.ranked[0]; const best = r.ranked[4]; const even = weak.pct - best.pct < 10;
  const strong = r.ranked.filter((s) => s.pct === best.pct); const names = list(strong.map((s) => SKILLS[s.key].heading.toLowerCase()));
  const head = weak.level === 'low' ? 'All five plants are growing well.' : even ? 'Your garden is growing evenly.' : `Your strongest ${strong.length > 1 ? 'plants' : 'plant'}: ${names}.`;
  const first = weak.level === 'low' ? 'Your answers show solid ground in all five parts. The question for you may not be what holds you back, but where you’d like to go next.'
    : even ? `All five parts came out close together${weak.level === 'high' ? ', and all of them could use some care. That often happens after a long, tiring time. It isn’t a verdict on what you can become' : ''}. Begin with the one you care about most.`
      : `Start from there, because growth is easier from something that already works. The part with the most room to grow is “${SKILLS[weak.key].heading}”, and that’s where a small change may give you the most back.`;
  return section('overview', 'Your Garden', head, `
      ${text(first)}
      ${chart('Five things that help you grow', 'Here a higher number is better: 100 is the most this test can show. Drag to turn it.',
    stage3d(0),
    chartKey(r.skills, SKILLS, COLOR, (s) => NOTE[s.level], strength))}
      <h3>How this fits with ADHD</h3>
      ${text(
    c.text('ADHD doesn’t limit what you can become. It can change what growing takes. Years of unfinished plans and critical comments can wear down your self-belief, and lower self-esteem is one of the more consistent findings in adults with ADHD [pedersen].'),
    c.text('There’s another side to it. In a study of 200 adults with ADHD and 200 without, those with ADHD saw themselves as stronger in 10 areas, including humour, creativity and hyperfocus [hargitai]. Money, health, time and luck shape growth too. This test can’t see those, so be fair to yourself when you read your numbers.'),
  )}`);
}
function areasSection(r) {
  const weak = r.areas[0]; const best = r.areas[4]; const flat = weak.pct - best.pct < 5; const shown = [...r.areas].reverse();
  const lead = flat ? 'Your roots go about equally deep everywhere.' : `Your deepest roots: ${lowerFirst(AREAS[best.key].name)}.`;
  return section('areas', 'Where Your Roots Are', lead, `
      ${text('These are the same answers, sorted by parts of your life. Above ground everything can look the same. The difference is in the roots: the deeper they go, the easier it is to grow there.')}
      <figure class="gr-roots-box">${roots(shown)}</figure>
      <ol class="sub-list numbered">${shown.map((a, i) => `<li><h4><i>${i + 1}</i>${AREAS[a.key].name} <strong>${strength(a.pct)}</strong></h4><p>${areaText(a, AREAS, AREA_WORDS)}</p></li>`).join('')}</ol>`);
}
function hidden(h, c) {
  const n = Math.round(h.pct / 10);
  return hiddenSection(h, HIDDEN, c, `
      <figure class="ex-scene-box gr-seeds-box">${seeds(h.pct)}<figcaption>${n === 0 ? 'All ten seeds are planted.' : `${n} of 10 seeds ${n === 1 ? 'is' : 'are'} still in the packet.`} This comes from a score of ${h.pct} out of 100, and here a higher score means more is put away.</figcaption></figure>`);
}
const habitChart = `<h3>How long does a habit take?</h3><figure class="ex-chart">${habitTime()}<figcaption>Days until a health habit formed, from a review of 20 studies. Four of them measured the time. Eleven of the 20 had a high risk of bias, so read this as a rough guide.</figcaption></figure>
      `;
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your Next Seven Days', 'Plant one thing, and keep it small.', `
      ${text(c.text(`Your part with the most room is “${k.heading}”. Here’s an if-then plan for it. You choose the moment in advance, so you don’t have to decide when it comes. A review of 28 comparisons found that plans like this helped people with mental health problems reach their goals [toli].`))}
      ${planBox('Your if-then plan', k.plan)}
      <figure class="gr-week"><figcaption><strong>Seven steps</strong><span>Tap a step on each day you do it. It’s saved in this browser. A missed day is fine, just take the next step.</span></figcaption>
        <div class="gr-week-row">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<button type="button" aria-pressed="false" aria-label="Day ${d}" style="--n:${d}"><i></i><span>${d}</span></button>`).join('')}</div><p id="grWeek" role="status"></p></figure>
      <h3>You don’t have to do it alone</h3>
      ${text('If your plans keep collapsing in the same place, a therapist or an ADHD coach can help you find out why. Bring these results and one real example from the last month. If low mood or worthlessness fills most of your days, please talk to a doctor, because that can be treated.')}
      ${endButtons(backHref)}`);
}
function mountWeek(root) {
  let days = []; try { const v = JSON.parse(localStorage.getItem(WEEK_KEY)); if (Array.isArray(v)) days = v.filter((d) => Number.isInteger(d) && d >= 1 && d <= 7); } catch (e) { /* storage unavailable */ }
  const buttons = [...root.querySelectorAll('.gr-week button')]; const out = root.querySelector('#grWeek');
  const show = () => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(days.includes(i + 1))));
    out.textContent = days.length === 0 ? 'Ready when you are.' : days.length === 7 ? 'All seven. That’s a promise you kept to yourself.' : `${days.length} of 7 steps taken.`;
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    const d = i + 1; days = days.includes(d) ? days.filter((x) => x !== d) : [...days, d];
    try { localStorage.setItem(WEEK_KEY, JSON.stringify(days)); } catch (e) { /* storage unavailable */ }
    show();
  }));
  show();
}

runQuiz({
  meta: QUIZZES.growth, data,
  sub: 'See what already helps you grow, what holds you back and which goals you may have put away.',
  intro: `<p>What would you try if you trusted yourself to keep going?</p>
        <p>Growing isn’t only about effort. It depends on believing you can, keeping small habits alive, getting up after a setback, knowing where you’re going and letting people help. ADHD can make each of these harder, and it’s easy to read that as “I don’t have what it takes”.</p>
        <p>This test looks at these five things, the parts of your life where they show, and the goals you may have quietly put away. Think about the last six months as they were, with the good weeks and the bad ones.</p>
        <p>There are no right answers here, only useful ones.</p>`,
  hero: heroScene,
  sections: (r, { c, backHref }) => [
    overview(r, c),
    areasSection(r),
    cards(r.signs, {
      heading: 'The Story You Tell Yourself', lead: 'Some of these stories may be out of date.',
      intro: 'These cards come from your own answers. On the front is a sentence you may say to yourself. Turn the card over for another way to tell it.',
      none: 'This part rewrites the sentences that people often use against themselves. None of the signs sounded clearly like you, so there’s nothing to turn over.',
      front: 'The old story', back: () => 'Another way to tell it',
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: skillScene, extra: s.key === 'habits' ? habitChart : '' })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
  observe: '.gr-roots-box',
  mount: (root, r) => { mountWeek(root); return mount3d(root, { R: GARDEN_R, H: gardenHeight(r.skills), build: garden(r.skills) }); },
});
