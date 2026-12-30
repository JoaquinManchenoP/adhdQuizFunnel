/* Executive Function Check: its result sections. The page itself (test,
   storage, sidebar, sources) is engine.js. */

import * as data from './data-executive.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, lowerFirst, meterWith, section, text, cards, skillSection, hiddenSection, areaText, bars, overviewChart, splitPicture, planBox, endButtons,
} from './ui.js';
import { LEVEL_COLOR, scene, hero } from './art.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const pic = scene('executive');
const AREA_AT = { work: 'at work or in your studies', home: 'at home', money: 'when it comes to money', relationships: 'in your relationships', health: 'in your health and rest' };
const AREA_WORDS = { low: 'This doesn’t seem to cost you much.', signOf: (k) => (SKILLS[k] ? SKILLS[k].heading.toLowerCase() : 'hidden effort') };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[r.ranked.length - 1]; const n = r.skills.filter((s) => s.level === 'high').length;
  const even = top.pct - low.pct < 10;
  // Skills level with the top one share the headline.
  const tied = r.ranked.filter((s) => s.pct === top.pct);
  const names = list(tied.map((s, i) => (i ? lowerFirst(SKILLS[s.key].name) : SKILLS[s.key].name)));
  const head = top.level === 'low' ? 'Your everyday skills look mostly steady.'
    : even ? 'The strain is spread over all five skills.' : `${names} ${tied.length > 1 ? 'take' : 'takes'} the most out of you.`;
  const first = top.level === 'low'
    ? `None of the five skills came out as a big strain.${r.hidden.level === 'low' ? '' : ' If daily life still feels harder than it should, look at “Your Hidden Effort” further down, because coping well can cover a lot.'}`
    : even ? 'No single skill stands out, which can make it hard to explain why ordinary days take so much effort.'
      : low.level === 'low' ? `${SKILLS[low.key].name} came out lowest, so that may be something you can lean on.` : low.level === 'moderate' ? `${SKILLS[low.key].name} came out lowest, but it still takes some effort.` : 'The other skills came out high too, which can make ordinary days feel like hard work.';
  const second = n > 1 ? 'More than one of your skills came out high, and they affect each other. If you start late, there’s less time, and then it’s harder to plan or stay calm.' : '';
  return section('overview', 'What Stands Out', head, `
      ${text(first, second)}
      ${overviewChart('Five everyday skills', `Each score is out of 100. A longer bar means more strain.${even ? '' : ' The hardest skill is at the top.'}`,
    r.ranked.map((s, i) => ({ s, name: SKILLS[s.key].heading, href: `#${s.key}`, note: SKILLS[s.key].lines[s.level], tag: i === 0 && !even && top.level !== 'low' ? 'Start here' : '' })), LEVEL_COLOR)}
      <h3>What this has to do with ADHD</h3>
      ${text(
    c.text('Trouble with these skills is called executive dysfunction. It’s one of the key features of ADHD, and it isn’t the same as being lazy or not caring [cleveland]. On average, people with ADHD do worse on the main kinds of executive function test, by a medium amount [willcutt].'),
    c.text('Some people with ADHD don’t have these difficulties at all [willcutt]. Other conditions can also look very similar [ginapp], and so can stress or a run of bad sleep. This quiz can show you a pattern, but it can’t tell you the cause.'),
  )}`);
}
function lifeAreas(r, c) {
  const top = r.areas[0];
  const lead = top.level === 'low' ? 'No part of your life stands out.'
    : top.pct - r.areas[r.areas.length - 1].pct < 5 ? 'It shows up about equally in every part of your life.' : `It costs you most ${list(r.areas.filter((a) => a.pct === top.pct).map((a) => AREA_AT[a.key]))}.`;
  return section('areas', 'Where It Costs You', lead, `
      ${text('These are the same answers, sorted by the part of your life they affect.')}
      <figure class="ex-chart">${bars(r.areas.map((a) => ({ s: a, name: AREAS[a.key].name, text: r.areas[0].level === 'low' ? '' : areaText(a, AREAS, AREA_WORDS) })), LEVEL_COLOR)}</figure>
      ${text(
    c.text('How adults rate their own everyday skills says a lot about how much trouble they have at work, more than laboratory tests do [barkley10]. Adults with ADHD also report debts and impulse buying more often than other adults [bangma].'),
  )}`);
}
const hidden = (h, c) => hiddenSection(h, HIDDEN, c, `${meter(h)}${splitPicture(pic(h), 'What people see', 'What it takes', 'How much of your effort is out of sight.')}`);
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your First Step', 'Try one thing this week.', `
      ${text(c.text(`This plan is for “${k.heading}”. You choose the moment now, so you don’t have to decide when it comes. Plans like this have helped people with mental health problems reach their goals [toli].`))}
      ${planBox('Your plan', k.plan)}
      <h3>If you’d like some help</h3>
      ${text(
    c.text('Therapy can make a difference. Among adults who still had ADHD symptoms while taking medication, symptoms clearly improved in 67% of those who had cognitive behavioural therapy (CBT), compared with 33% of those who learned to relax and got information about ADHD [safren].'),
    'If a lot of this sounds like you, take it to a doctor or a psychologist. Bring two or three real examples from the last month. They’ll tell the doctor more than a score will.',
  )}
      ${endButtons(backHref)}`);
}

runQuiz({
  meta: QUIZZES.executive, data,
  sub: 'Find out how much five everyday skills cost you, and where in your life it shows.',
  intro: `<p>Do you know what to do, and still not do it?</p>
        <p>Executive functions are the mental skills that help you start, plan, keep track of time, remember what you’re doing and stay calm. When they don’t work reliably, it’s called executive dysfunction. It’s one of the key features of ADHD, and it’s easy to miss, because from the outside it can look like laziness or not caring.</p>
        <p>This quiz looks at five of these skills, the parts of your life they affect, and the effort you may be spending to keep up. Think about how the last six months have usually been. Leave out your best and your worst day.</p>`,
  hero: hero('executive'),
  sections: (r, { c, backHref }) => [
    overview(r, c),
    lifeAreas(r, c),
    cards(r.signs, {
      heading: 'What You May Have Called It',
      lead: 'You may have been blaming yourself for the wrong thing.',
      intro: 'These come from your own answers. Each one starts with a label people often give themselves, followed by what may be going on.',
      none: 'This part looks at the labels people often give themselves. None of them sounded clearly like you.',
      front: 'You may call it',
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: pic })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
});
