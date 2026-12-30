/* Relationship Check: its result sections. The page itself (test, storage,
   sidebar, sources) is engine.js. */

import * as data from './data-relationships.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, meterWith, section, text, cards, skillSection, hiddenSection, areaText, bars, overviewChart, copyButton, endButtons,
} from './ui.js';
import { LEVEL_COLOR, scene, hero, faceOf } from './art.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const AREA_WORDS = { low: 'Your answers show little strain here.', signOf: (k) => (SKILLS[k] ? SKILLS[k].name : 'extra work to make up for things') };
const pic = scene('relationships');
const WITH = { partner: 'your partner or the people at home', friends: 'your friends', family: 'your family', colleagues: 'people at work', new: 'new people' };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[4]; const tied = r.ranked.filter((s) => s.pct === top.pct); const even = top.pct - low.pct < 10;
  const names = list(tied.map((s) => SKILLS[s.key].name));
  const head = top.level === 'low' ? 'Your answers show little strain.' : even ? 'The strain is spread over all five parts.' : `The hardest ${tied.length > 1 ? 'parts for you are' : 'part for you is'} ${names}.`;
  const first = top.level === 'low' ? 'None of the five parts came out as a big strain. If your relationships still tire you out, look at “The Extra Work You Do” further down.'
    : even ? 'No single part stands out. You may feel you’re always a little behind with everyone, without knowing exactly why.'
      : `This is where people are most likely to miss how much you care. ${low.level === 'high' ? 'The other parts came out high as well, so begin with only one.' : `You’re doing best with ${SKILLS[low.key].name}, and people probably notice that.`}`;
  return section('overview', 'What Stands Out', head, `
      ${text(first)}
      ${overviewChart('Five parts of your relationships', `A longer bar means more strain.${even ? '' : ' The hardest part is at the top.'}`,
    r.ranked.map((s, i) => ({ s, name: SKILLS[s.key].heading, href: `#${s.key}`, note: SKILLS[s.key].lines[s.level], tag: i === 0 && !even && top.level !== 'low' ? 'Start here' : '' })), LEVEL_COLOR)}
      <h3>What this has to do with ADHD</h3>
      ${text(
    c.text('ADHD can affect every kind of relationship. In a 2003 US survey, adults who said they had an ADHD diagnosis were less satisfied with their family, social and working lives than other adults. More of them were divorced, too: 28% compared with 15% [biederman]. That’s a difference between two groups, and it can’t tell you what will happen to you.'),
    'Relationships also depend on the other person, on luck and on what else is going on in your lives. This quiz only sees your side.',
  )}`);
}
function closeness(r) {
  const top = r.areas[0]; const flat = top.pct - r.areas[4].pct < 5;
  const lead = top.level === 'low' ? 'Nobody seems to be feeling it much.' : flat ? 'The people in your life feel it about equally.' : `The most strain is with ${list(r.areas.filter((a) => a.pct === top.pct).map((a) => WITH[a.key]))}.`;
  return section('areas', 'Who Feels It Most', lead, `
      ${text('These are the same answers, sorted by the people they affect. A longer bar means more strain.')}
      <figure class="ex-chart">${bars(r.areas.map((a) => ({ s: a, name: AREAS[a.key].name, text: r.areas[0].level === 'low' ? '' : areaText(a, AREAS, AREA_WORDS), face: faceOf(a.key) })), LEVEL_COLOR)}</figure>`);
}
const hidden = (h, c) => hiddenSection(h, HIDDEN, c, `${meter(h)}
      <figure class="ex-scene-box wide">${pic(h)}<figcaption>What people see from the front, and what’s holding it up.</figcaption></figure>`);
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key]; const clear = r.ranked[0].pct - r.ranked[4].pct >= 10 && r.ranked[0].level !== 'low';
  return section('next', 'Your First Message', 'Send this to one person.', `
      ${text(`You don’t need a long talk to begin. This message is about “${k.heading.toLowerCase()}”, ${clear ? 'the part with the most strain' : 'which is a good place to start'}. Change the words until they sound like you.${k.note ? ` ${k.note}` : ''}`)}
      <div class="rl-chat"><small>To someone who matters to you</small><p id="exPlan">${k.message}</p>${copyButton('Copy the message')}</div>
      <h3>It helps when you both understand ADHD</h3>
      ${text(
    c.text('Some clinics run courses where adults with ADHD learn about it together with the people close to them. After eight sessions they knew clearly more than people who had the usual care, and more than 90% finished the course [hirvikoski]. You can start smaller. Show someone one section of these results and ask, “Does this sound like us?”'),
    'If the same argument keeps coming back, a couples or family therapist who knows ADHD can help you find out why.',
  )}
      <p class="sub-note"><strong>If someone threatens you, controls you or hurts you,</strong> that isn’t caused by your ADHD and it isn’t yours to fix. Please talk to someone you trust, a local support service or, in danger, the emergency number.</p>
      ${endButtons(backHref)}`);
}

runQuiz({
  meta: QUIZZES.relationships, data,
  sub: 'Find out where people may miss how much you care, and what you can do about it.',
  intro: `<p>Do people know how much you care about them?</p>
        <p>With ADHD, there can be a gap between what you feel for someone and what they see. You think of them and don’t write. You promise, and then you forget. You know what you meant, but they only know what happened.</p>
        <p>This quiz looks at five parts of your relationships, who may be feeling the strain, and the extra work you may be doing to make up for it. If you live alone or don’t have a partner, think of the last person you shared a home with or were close to.</p>
        <p>Pick what is usually true, even if you wish it were different.</p>`,
  hero: hero('relationships'),
  sections: (r, { c, backHref }) => [
    overview(r, c),
    closeness(r),
    cards(r.signs, {
      heading: 'How It Can Look to Them', lead: 'They can only see what happened.',
      intro: 'These come from your own answers. Each one starts with what the other person may be thinking, followed by what may really be going on.',
      none: 'This part shows how small moments can look to other people. None of them sounded clearly like you.',
      front: 'They may think',
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: pic })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
});
