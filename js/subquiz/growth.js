/* Growth Check: its result sections. The page itself (test, storage,
   sidebar, sources) is engine.js. Unlike the other quizzes this one shows
   strength, so every number on the page goes through strength(). */

import * as data from './data-growth.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, meterWith, section, text, cards, skillSection, hiddenSection, areaText, overviewChart, planBox, endButtons,
} from './ui.js';
import { LEVEL_COLOR as COLOR, scene, hero } from './art.js';
import { roots, habitTime } from './charts.js';

const { SKILLS, HIDDEN, AREAS } = data;
const strength = (p) => 100 - p;
const meter = meterWith(COLOR, strength);
const AREA_WORDS = { low: 'This part of your life is going fairly well.', lead: 'The hardest part here is', signOf: (k) => (SKILLS[k] ? SKILLS[k].heading.toLowerCase() : 'going after what you want') };
const pic = scene('growth');
const AREA_AT = { work: 'at work', learning: 'when you’re learning something new', health: 'with your health and energy', interests: 'with your interests', everyday: 'in everyday life' };
const WEEK_KEY = 'adhdGrowthCheckWeek';

function overview(r, c) {
  const weak = r.ranked[0]; const best = r.ranked[4]; const even = weak.pct - best.pct < 10;
  const strong = r.ranked.filter((s) => s.pct === best.pct); const names = list(strong.map((s) => SKILLS[s.key].heading.toLowerCase()));
  const head = weak.level === 'low' ? 'All five parts are going well.' : even ? 'All five parts came out about the same.' : `Your strongest ${strong.length > 1 ? 'parts are' : 'part is'} ${names}.`;
  const first = weak.level === 'low' ? 'Nothing here seems to be holding you back much. You could use this page to think about where you’d like to go next.'
    : even ? `${weak.level === 'high' ? 'All of them could use some care. That often happens after a long, tiring time, and it can change. ' : ''}Begin with the one you care about most.`
      : `“${SKILLS[weak.key].heading}” is where you have the most room to grow, so a small change there may help you more than anywhere else.`;
  return section('overview', 'What Stands Out', head, `
      ${text(first)}
      ${overviewChart('Five things that help you grow', `Longer bars are better here${even ? '' : ', and the shortest come first'}.`,
    r.ranked.map((s, i) => ({ s, name: SKILLS[s.key].heading, href: `#${s.key}`, note: SKILLS[s.key].lines[s.level], tag: i === 0 && !even && weak.level !== 'low' ? 'Start here' : '' })), COLOR, strength)}
      <h3>What this has to do with ADHD</h3>
      ${text(
    c.text('ADHD doesn’t decide what you can become, but it can make getting there harder. Years of unfinished plans and critical comments can wear down your self-belief, and adults with ADHD tend to have lower self-esteem than other adults [pedersen].'),
    c.text('Adults with ADHD also rate themselves higher than other adults on some things, including humour, creativity and hyperfocus [hargitai]. And money, health, time and luck all play a part that this quiz can’t see, so go easy on yourself when you read your numbers.'),
  )}`);
}
function areasSection(r) {
  const weak = r.areas[0]; const best = r.areas[4]; const flat = weak.pct - best.pct < 5; const shown = [...r.areas].reverse(); const hard = shown.filter((a) => a.level !== 'low');
  const lead = flat ? 'Your answers are about the same in every part of your life.' : best.level === 'high' ? `It’s hard everywhere right now, and a little easier ${AREA_AT[best.key]}.` : `Right now, things come easiest ${AREA_AT[best.key]}.`;
  return section('areas', 'Where Things Come Easiest', lead, `
      ${text('These are the same answers, sorted by parts of your life.', flat ? '' : 'The plants look alike above the ground. Where the roots go deep, new things are easier to start and keep going.')}
      ${flat ? '' : roots(shown, AREAS, strength)}
      ${hard.length ? `<dl class="sub-list">${hard.map((a) => `<div><dt>${AREAS[a.key].name}</dt><dd>${areaText(a, AREAS, AREA_WORDS)}</dd></div>`).join('')}</dl>` : text('All five parts of your life are going fairly well.')}`);
}
const PACKETS = { low: 'Think of each seed as a goal. Most are in the ground, and a couple are still in their packets.', moderate: 'Think of each seed as a goal. About half are still in their packets.', high: 'Think of each seed as a goal. Most are still in their packets.' };
const hidden = (h, c) => hiddenSection(h, HIDDEN, c, `
      <figure class="ex-scene-box wide">${pic(h)}<figcaption>${PACKETS[h.level]}</figcaption></figure>`);
const habitChart = `<h3>How long does a habit take?</h3><figure class="ex-chart">${habitTime()}<figcaption>Days until a health habit felt automatic. This is a rough guide, because only four of the studies behind it measured the time and many had weak points.</figcaption></figure>
      `;
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key]; const even = r.ranked[0].pct - r.ranked[4].pct < 10;
  return section('next', 'Your Next Seven Days', 'Try one small thing.', `
      ${text(c.text(`${even ? `Your five parts came out about the same, so this plan is for the first one, “${k.heading}”. If you care more about another part, pick a tip from there.` : `This plan is for “${k.heading}”.`} You choose the moment now, so you don’t have to decide when it comes. Plans like this have helped people with mental health problems reach their goals [toli].`))}
      ${planBox('Your plan', k.plan)}
      <figure class="gr-week"><figcaption><strong>Seven days</strong><span>Tap a day when you’ve used your plan. Some days you won’t need it. It’s saved in this browser.</span></figcaption>
        <div class="gr-week-row">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<button type="button" aria-pressed="false" aria-label="Day ${d}"><i></i><span>${d}</span></button>`).join('')}</div><p id="grWeek" role="status"></p></figure>
      <h3>If you’d like some help</h3>
      ${text('If your plans keep falling apart at the same point, a therapist or an ADHD coach can help you find out why. Bring these results and one real example from the last month. If you feel low or worthless most days, please talk to a doctor, because that can be treated.')}
      ${endButtons(backHref)}`);
}
function mountWeek(root) {
  let days = []; try { const v = JSON.parse(localStorage.getItem(WEEK_KEY)); if (Array.isArray(v)) days = v.filter((d) => Number.isInteger(d) && d >= 1 && d <= 7); } catch (e) { /* storage unavailable */ }
  const buttons = [...root.querySelectorAll('.gr-week button')]; const out = root.querySelector('#grWeek');
  const show = () => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(days.includes(i + 1))));
    out.textContent = days.length === 0 ? 'Nothing ticked yet.' : days.length === 7 ? 'You did all seven.' : `${days.length} of 7 days done.`;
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
  sub: 'Find out what already helps you, what keeps stopping you and which goals you may have given up on.',
  intro: `<p>What would you try if you trusted yourself to keep going?</p>
        <p>It takes more than effort to change something in your life. It helps to believe you can, keep small habits going, get up after a setback, know what you want and let people help. ADHD can make each of those harder, and it’s easy to think, “I just don’t have what it takes.”</p>
        <p>This quiz looks at those five things, where in your life they come easiest, and the goals you may have put away. Answer for the last six months as they were, good weeks and bad ones.</p>`,
  hero: hero('growth'),
  sections: (r, { c, backHref }) => [
    overview(r, c),
    areasSection(r),
    cards(r.signs, {
      heading: 'What You May Tell Yourself', lead: 'Some of these may be less true than they feel.',
      intro: 'These come from your own answers. Each one starts with something you may say to yourself, followed by another way to look at it.',
      none: 'This part looks at the things people often say to themselves. None of them sounded clearly like you.',
      front: 'You may think',
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: pic, extra: s.key === 'habits' ? habitChart : '' })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
  mount: mountWeek,
});
