/* Emotional Regulation Check: its result sections. The page itself (test,
   storage, sidebar, sources) is engine.js. */

import * as data from './data-emotions.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, lowerFirst, meterWith, section, text, cards, skillSection, hiddenSection, areaText, overviewChart, splitPicture, planBox, endButtons,
} from './ui.js';
import { LEVEL_COLOR, scene, hero, twenty } from './art.js';
import { wave, thermometers, whatWorks } from './charts.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const AREA_WORDS = { low: 'This doesn’t seem to set you off much.', signOf: (k) => (SKILLS[k] ? lowerFirst(SKILLS[k].name) : 'holding things in') };
const pic = scene('emotions');
const HARDEST = { spark: 'Of these three, the sudden start is hardest for you.', volume: 'Of these three, the size of the feeling is hardest for you.', settle: 'Of these three, coming back down is hardest for you.' };
const SET_OFF = { feedback: 'feedback and criticism', people: 'the people close to you', mistakes: 'your own mistakes', pressure: 'pressure and overload', change: 'waiting and changed plans' };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[4]; const tied = r.ranked.filter((s) => s.pct === top.pct); const even = top.pct - low.pct < 10;
  const names = list(tied.map((s) => lowerFirst(SKILLS[s.key].name)));
  const head = top.level === 'low' ? 'Your feelings don’t seem to take over much.' : even ? 'All five parts came out about the same.' : `The hardest ${tied.length > 1 ? 'parts for you are' : 'part for you is'} ${names}.`;
  const first = top.level === 'low' ? 'None of the five parts came out high. You still have strong feelings at times, as everyone does, but they seem to pass.'
    : even ? 'That can make it hard to say what’s going on, because everything seems to happen at once.'
      : low.level === 'high' ? 'The other parts came out high as well, so it makes sense if emotions take up a lot of your day.' : low.level === 'low' ? `“${SKILLS[low.key].heading}” came out lowest, so that part may already be fine.` : `“${SKILLS[low.key].heading}” came out lowest, though it still takes something out of you.`;
  return section('overview', 'What Stands Out', head, `
      ${text(first)}
      ${overviewChart('Five parts of how you feel things', `A longer bar means more strain.${even ? '' : ' The hardest part is at the top.'}`,
    r.ranked.map((s, i) => ({ s, name: SKILLS[s.key].heading, href: `#${s.key}`, note: SKILLS[s.key].lines[s.level], tag: i === 0 && !even && top.level !== 'low' ? 'Start here' : '' })), LEVEL_COLOR)}
      <h3>What this has to do with ADHD</h3>
      ${text(c.text('Emotions aren’t on the official list of ADHD symptoms, so many people never hear about the link. About 11 in 20 adults with ADHD have extreme trouble with their emotions. Without ADHD, it’s about 1 in 30 [surman].'))}
      <figure class="ex-chart ex-faces"><figcaption><strong>Adults who have extreme trouble with their emotions</strong></figcaption>
        <div>${twenty(11)}<div><p><strong>11 in 20</strong> with ADHD</p><p><strong>About 1 in 30</strong> without ADHD</p></div></div></figure>
      ${text(c.text('Strong emotions can have other causes too, such as anxiety, depression, past experiences, hormones or lack of sleep [palmer]. This quiz can show you a pattern, but it can’t tell you the cause.'))}`);
}
function shape(r) {
  const s = Object.fromEntries(r.skills.map((k) => [k.key, k.pct]));
  const peak = Math.max(s.spark, s.volume, s.settle); const at = ['spark', 'volume', 'settle'].filter((k) => s[k] === peak);
  const lead = peak <= 60 ? 'None of these three stands out strongly.' : at.length > 1 ? 'More than one of these is hard for you.' : HARDEST[at[0]];
  return section('shape', 'What One Feeling Looks Like', lead, `
      ${text('This puts three of your scores into one picture: how fast a feeling starts, how big it gets and how long it stays.')}
      <figure class="ex-chart"><div class="em-wave-key" aria-hidden="true"><span><i class="you"></i>You</span><span><i class="low"></i>Someone with low scores</span></div>${wave(s)}
        <figcaption>This is drawn from your answers. It doesn’t measure a real moment.</figcaption></figure>
      ${text('The picture can tell you when to step in. If yours goes up fast, have a sentence ready. If it goes high, leave the room early. If it comes down slowly, plan something that marks the end, such as a shower or a walk.')}`);
}
function triggers(r) {
  const top = r.areas[0]; const flat = top.pct - r.areas[4].pct < 5;
  const lead = top.level === 'low' ? 'Nothing sets you off strongly.' : flat ? 'Different things set you off about equally.' : `You get set off most by ${r.areas.filter((a) => a.pct === top.pct).map((a) => SET_OFF[a.key]).join(', and by ')}.`;
  return section('areas', 'What Sets You Off', lead, `
      ${text('These are the same answers, sorted by situation. If you know what sets you off, you can often see it coming.')}
      ${thermometers(r.areas, AREAS)}
      <dl class="sub-list">${r.areas.filter((a) => a.level !== 'low').map((a) => `<div><dt>${AREAS[a.key].name}</dt><dd>${areaText(a, AREAS, AREA_WORDS)}</dd></div>`).join('')}</dl>`);
}
const hidden = (h, c) => hiddenSection(h, HIDDEN, c, `${meter(h)}${splitPicture(pic(h), 'What people see', 'What you hold in', 'It looks calm from outside, whatever is going on underneath.')}`);
function works(c) {
  return section('works', 'What Helps, and What Doesn’t', 'Pushing a feeling away rarely makes it go.', `
      ${text(c.text('These are five common ways of dealing with a feeling, and how much each one helped people on average [webb].'))}
      <figure class="ex-chart">${whatWorks()}<figcaption>Average effects in people in general, with and without ADHD. Even the best one had a small to medium effect.</figcaption></figure>
      ${text(c.text('It can also help to name the feeling. Putting it into words calms the amygdala, a part of the brain that reacts to threat [lieberman].'))}`);
}
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your First Step', 'Practise while you’re calm.', `
      ${text(c.text('It’s hard to learn something new when you’re already upset, so try this now, for one minute. Breathe in for four seconds and out for six. Breathing exercises lower stress by a small to medium amount, although the research varies in quality [fincham].'))}
      <div class="em-breathe" id="emBreathe"><div class="em-orb" aria-hidden="true"><i></i><i></i><i></i><b id="emCount"></b></div><p id="emText" role="status">One minute, six slow breaths.</p><button type="button" class="ex-btn" id="emStart">Start breathing</button></div>
      ${planBox(`Your plan for “${k.heading}”`, k.plan)}
      <h3>If you’d like some help</h3>
      ${text(
    c.text('There are skills groups based on dialectical behaviour therapy (DBT). After 14 weeks in one, adults with ADHD coped better with everyday life and rated their quality of life higher than people who had the usual care. Their emotional regulation didn’t clearly improve more [halmoy], so if emotions are your main worry, say so when you look for support.'),
    'If your feelings often frighten you, damage your relationships or make it hard to work, please talk to a doctor or a psychologist.',
  )}
      <p class="sub-note"><strong>If you’re thinking about hurting yourself,</strong> you don’t have to handle it alone. Call your local emergency number or a crisis line now, or tell someone who can stay with you.</p>
      ${endButtons(backHref)}`);
}
// Six breaths of ten seconds. Counts down in the middle of the circle.
function mountBreathing(root) {
  const box = root.querySelector('#emBreathe'); const btn = root.querySelector('#emStart'); const text = root.querySelector('#emText'); const count = root.querySelector('#emCount'); let timer = 0;
  const stop = (msg) => { clearInterval(timer); timer = 0; box.classList.remove('in', 'out'); count.textContent = ''; text.textContent = msg; btn.textContent = 'Start breathing'; };
  btn.addEventListener('click', () => {
    if (timer) { stop('Stopped. Start again whenever you like.'); return; }
    let t = 0; btn.textContent = 'Stop';
    const tick = () => {
      if (!box.isConnected) { clearInterval(timer); return; }
      if (t >= 60) { stop('That was one minute. Has anything changed, even a little?'); return; }
      const s = t % 10; const inn = s < 4;
      if (s === 0 || s === 4) { box.classList.toggle('in', inn); box.classList.toggle('out', !inn); text.textContent = inn ? 'Breathe in' : 'Breathe out slowly'; }
      count.textContent = String(inn ? 4 - s : 10 - s); t += 1;
    };
    timer = setInterval(tick, 1000); tick();
  });
}

runQuiz({
  meta: QUIZZES.emotions, data,
  sub: 'Find out how fast your feelings start, how big they get, how long they stay and what sets them off.',
  intro: `<p>Do you sometimes react first and think later?</p>
        <p>Emotional regulation means noticing a feeling and still being able to choose what you do next. With ADHD, there may be very little time between the two. Many people don’t know this has anything to do with ADHD, so they decide they’re too sensitive, or just bad at being an adult.</p>
        <p>This quiz looks at five parts of how you feel things, the situations that set you off, and how much you may be holding in. Think about how the last six months have usually been. Leave out your best and your worst day.</p>
        <p>Take your time, and answer for how it is, even if you wish it were different.</p>`,
  hero: hero('emotions'),
  sections: (r, { c, backHref }) => [
    overview(r, c),
    shape(r),
    triggers(r),
    cards(r.signs.map((q) => ({ ...q, called: `“${q.called}”` })), {
      heading: 'What You May Have Heard', lead: 'There’s more to it than people can see.',
      intro: 'These come from your own answers. Each one starts with something people may have said to you, followed by a fairer version.',
      none: 'This part answers the comments that people with strong feelings often hear. None of them sounded clearly like you.',
      front: 'Someone may have said',
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: pic })),
    hidden(r.hidden, c),
    works(c),
    firstStep(r, c, backHref),
  ],
  mount: mountBreathing,
});
