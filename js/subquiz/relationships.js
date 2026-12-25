/* Relationship Check: its result sections. The page itself (test, storage,
   sidebar, sources) is engine.js. */

import * as data from './data-relationships.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, lowerFirst, cap, meterWith, chartKey, section, text, cards, skillSection, hiddenSection, areaText, chart, comparison, copyButton, endButtons,
} from './ui.js';
import { LEVEL_COLOR } from './drawing.js';
import { stage3d, mount3d } from './scene3d.js';
import { heroScene, skillScene, bridges, BRIDGES, orbit, facade } from './visuals-relationships.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const AREA_WORDS = { low: 'Your answers show little strain here.', signOf: (k) => (SKILLS[k] ? SKILLS[k].name : 'extra work to make up for things') };
const planks = (s) => { const n = Math.round(s.pct / 10); return n === 0 ? 'No planks missing' : n === 1 ? '1 plank missing' : `${n} of 10 planks missing`; };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[4]; const tied = r.ranked.filter((s) => s.pct === top.pct); const even = top.pct - low.pct < 10;
  const names = list(tied.map((s) => SKILLS[s.key].name));
  const head = top.level === 'low' ? 'Your bridges to other people look solid.' : even ? 'The gaps are spread evenly across all five bridges.' : `The ${tied.length > 1 ? 'bridges' : 'bridge'} with the most gaps: ${names}.`;
  const first = top.level === 'low' ? 'None of the five parts came out as a big strain. If your relationships still feel tiring, look at the extra work you do, further down.'
    : even ? 'No single part stands out. It may feel as if you’re always a little behind with everyone, without knowing exactly why.'
      : `This is where your care may get lost on its way to other people. ${low.level === 'high' ? 'The other bridges have a lot of gaps too, so begin with only one.' : `Your most solid bridge is ${SKILLS[low.key].name}. People probably feel that, even if they don’t say so.`}`;
  return section('overview', 'Your Bridges to Others', head, `
      ${text(first, 'A missing plank doesn’t mean a lack of love. It means that something you feel isn’t reaching the other side.')}
      ${chart('You, in the middle of five bridges', 'Each bridge has ten planks. The higher your score, the more are missing. Drag to turn it.',
    stage3d(-20),
    chartKey(r.skills, SKILLS, LEVEL_COLOR, planks))}
      <h3>How this fits with ADHD</h3>
      ${text(c.text('ADHD can affect relationships, and not only romantic ones. In a US survey, adults who had been diagnosed with ADHD were less satisfied with their family, social and working lives than other adults, and more of them were divorced [biederman].'))}${comparison('Adults who were divorced', [[28, 'with diagnosed ADHD'], [15, 'without ADHD']],
    'The survey asked 500 US adults who said they had an ADHD diagnosis and 501 without one, in 2003. It shows a difference between groups, not what will happen to you.')}
      ${text('Relationships also depend on two people, on luck and on what else is going on in your lives. This test only sees your side, and it can’t tell you the cause.')}`);
}
function closeness(r) {
  const top = r.areas[0]; const flat = top.pct - r.areas[4].pct < 5;
  const lead = top.level === 'low' ? 'Everyone seems to be within easy reach.' : flat ? 'The people in your life feel it about equally.' : `The strain shows most with: ${lowerFirst(AREAS[top.key].name)}.`;
  return section('areas', 'Who Feels It Most', lead, `
      ${text('These are the same answers, sorted by the people they affect. You’re in the middle. The further away someone stands, the more strain your answers show there.')}
      <figure class="rl-orbit-box">${orbit(r.areas)}</figure>
      <ol class="sub-list numbered">${r.areas.map((a, i) => `<li><h4><i>${i + 1}</i>${AREAS[a.key].name} <strong>${a.pct}</strong></h4><p>${areaText(a, AREAS, AREA_WORDS)}</p></li>`).join('')}</ol>`);
}
function hidden(h, c) {
  return hiddenSection(h, HIDDEN, c, `${meter(h)}
      <figure class="ex-scene-box rl-facade-box">${facade(h.pct)}<figcaption>From the street, people see a tidy front. The higher your score, the more beams it takes to hold it up.</figcaption></figure>`);
}
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your First Message', 'One honest message can lay one plank.', `
      ${text(`You don’t need a long talk to begin. This message is for “${k.heading}”, the part with the most strain. Change the words until they sound like you, then send it to one person.`)}
      <div class="rl-chat"><small>To someone who matters to you</small><p id="exPlan">${k.message}</p>${copyButton('Copy the message')}</div>
      <h3>It helps when both of you understand ADHD</h3>
      ${text(
    c.text('In a trial with 179 people, adults with ADHD and the people close to them learned about ADHD together in eight group sessions. Afterwards they knew clearly more about it than those who had usual care, and over 90% of participants completed the course [hirvikoski]. You can start smaller: share one section of these results and ask, “Does this sound like us?”'),
    'If the same argument keeps coming back, a couples or family therapist who knows ADHD can help you change the pattern and not only the topic.',
  )}
      <p class="sub-note"><strong>One thing is different.</strong> If someone threatens you, controls you or hurts you, that isn’t caused by your ADHD and it isn’t yours to fix. Please talk to someone you trust, a local support service or, in danger, the emergency number.</p>
      ${endButtons(backHref)}`);
}

runQuiz({
  meta: QUIZZES.relationships, data,
  sub: 'See where your care gets lost on its way to other people, and how to help it arrive.',
  intro: `<p>Do people know how much you care about them?</p>
        <p>With ADHD, there can be a gap between what you feel for someone and what they see. You think of them and don’t write. You listen and lose the thread. You promise and then forget. You know what you meant, but they only know what happened.</p>
        <p>This test looks at five bridges between you and other people, who may be feeling the gaps, and the extra work you may be doing to make up for them. If you live alone or don’t have a partner, think of the last person you shared a home or were close with.</p>
        <p>Pick what is usually true, even if it isn’t what you’d hope.</p>`,
  hero: heroScene,
  sections: (r, { c, backHref }) => [
    overview(r, c),
    closeness(r),
    cards(r.signs, {
      heading: 'The View From the Other Side', lead: 'They see what happened. You know what you meant.',
      intro: 'These cards come from your own answers. On the front is what the other person may be thinking. Turn the card over for what may really be going on.',
      none: 'This part shows how small moments can look from the other side. None of the signs sounded clearly like you, so there’s nothing to turn over.',
      front: 'They may think', back: (q) => (SKILLS[q.skill] ? cap(SKILLS[q.skill].name) : 'Extra work'),
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: skillScene })),
    hidden(r.hidden, c),
    firstStep(r, c, backHref),
  ],
  observe: '.rl-orbit-box',
  mount: (root, r) => mount3d(root, { ...BRIDGES, build: bridges(r.skills) }),
});
