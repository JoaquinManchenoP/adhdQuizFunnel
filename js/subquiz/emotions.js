/* Emotional Regulation Check: its result sections. The page itself (test,
   storage, sidebar, sources) is engine.js. */

import * as data from './data-emotions.js';
import { QUIZZES } from './registry.js';
import { runQuiz } from './engine.js';
import {
  list, lowerFirst, meterWith, chartKey, section, text, cards, skillSection, hiddenSection, areaText, chart, comparison, planBox, endButtons,
} from './ui.js';
import { LEVEL_COLOR } from './drawing.js';
import { stage3d, mount3d } from './scene3d.js';
import { heroScene, skillScene, landscape, LANDSCAPE, wave, thermometers, whatWorks, volcano } from './visuals-emotions.js';

const { SKILLS, HIDDEN, AREAS } = data;
const meter = meterWith(LEVEL_COLOR);
const AREA_WORDS = { low: 'Your answers show little heat here.', signOf: (k) => (SKILLS[k] ? lowerFirst(SKILLS[k].name) : 'holding things in') };
const NOTE = { low: 'Low peak', moderate: 'Medium peak', high: 'High peak' };

function overview(r, c) {
  const top = r.ranked[0]; const low = r.ranked[4]; const tied = r.ranked.filter((s) => s.pct === top.pct); const even = top.pct - low.pct < 10;
  const names = list(tied.map((s, i) => (i ? lowerFirst(SKILLS[s.key].name) : SKILLS[s.key].name)));
  const head = top.level === 'low' ? 'Your emotional landscape looks fairly gentle.' : even ? 'Your landscape is even, with no single peak standing out.' : `Your highest ${tied.length > 1 ? 'peaks' : 'peak'}: ${lowerFirst(names)}.`;
  const first = top.level === 'low' ? 'None of the five parts came out high. You still have strong feelings at times, as everyone does, but they seem to move through without taking over.'
    : even ? 'All five parts came out close together. That can make it hard to say what is going on, because everything seems to happen at once.'
      : `This is where your answers show the most strain. ${low.level === 'high' ? 'The other parts came out high as well, so it makes sense if emotions take up a lot of your day.' : low.level === 'low' ? `${SKILLS[low.key].name} came out lowest, so that part may already be working for you.` : `${SKILLS[low.key].name} came out lowest, though it still takes something out of you.`}`;
  return section('overview', 'Your Emotional Landscape', head, `
      ${text(first)}
      ${chart('Five parts of how you feel things', 'Each peak is one part. Its height is your score, from 0 to 100. Drag to turn it.',
    stage3d(-28),
    chartKey(r.skills, SKILLS, LEVEL_COLOR, (s) => NOTE[s.level]))}
      <h3>How this fits with ADHD</h3>
      ${text(c.text('Emotions aren’t in the official list of ADHD symptoms, so many people never hear about the link. But in one study, more than half of the adults with ADHD reported emotional reactions more severe than those of 95 in 100 adults without it [surman].'))}${comparison('Adults with very strong emotional reactions', [[55, 'of adults with ADHD'], [5, 'of adults without ADHD']],
    'The line for “very strong” was set at the level that 95% of the group without ADHD stayed below. The study had 206 adults with ADHD and 123 without.')}
      ${text(c.text('Strong emotions have other causes too, such as anxiety, depression, past experiences, hormones or lack of sleep [palmer]. This test can show you a pattern, but it can’t tell you the cause.'))}`);
}
function shape(r) {
  const s = Object.fromEntries(r.skills.map((k) => [k.key, k.pct]));
  const lead = s.settle > 60 ? 'For you, the way down may be the long part.' : s.spark > 60 ? 'For you, the way up may be the short part.' : s.volume > 60 ? 'For you, the peak may be the hard part.' : 'Your curve stays fairly moderate.';
  return section('shape', 'The Shape of a Feeling', lead, `
      ${text('A feeling has a beginning, a peak and an end. This drawing puts three of your scores together: how fast it starts, how big it gets and how long it stays.')}
      <figure class="ex-chart em-wave-box"><div class="em-wave-key" aria-hidden="true"><span><i class="you"></i>Your answers</span><span><i class="low"></i>Someone with low scores</span></div>${wave(s)}
        <figcaption>How quickly it rises comes from your score of ${s.spark}, its height from ${s.volume} and its length from ${s.settle}. It’s an illustration of your answers, not a measurement of a real moment.</figcaption></figure>
      ${text('The shape shows you where to step in. If it rises fast, prepare your words in advance. If it peaks high, leave the room early. If it falls slowly, plan something that marks the end.')}`);
}
function triggers(r) {
  const top = r.areas[0]; const flat = top.pct - r.areas[4].pct < 5;
  const lead = top.level === 'low' ? 'Nothing sets you off strongly.' : flat ? 'Different triggers affect you about equally.' : `Your strongest trigger: ${lowerFirst(AREAS[top.key].name)}.`;
  return section('areas', 'What Sets It Off', lead, `
      ${text('These are the same answers, sorted by the situation. Knowing your trigger gives you a head start, because you can often see it coming.')}
      ${thermometers(r.areas, AREAS)}
      <dl class="sub-list">${r.areas.map((a) => `<div><dt>${AREAS[a.key].name} <strong>${a.pct}</strong></dt><dd>${areaText(a, AREAS, AREA_WORDS)}</dd></div>`).join('')}</dl>`);
}
function hidden(h, c) {
  return hiddenSection(h, HIDDEN, c, `${meter(h)}
      <figure class="ex-ice-box">${volcano(h.pct)}<figcaption>From outside it looks calm. The higher your score, the more is building up underneath.</figcaption></figure>`);
}
function works(c) {
  return section('works', 'What Helps, and What Doesn’t', 'Pushing a feeling away rarely makes it go.', `
      ${text(c.text('Researchers combined 306 comparisons of ways to handle a feeling [webb]. Bars to the right of the line helped on average. Bars to the left didn’t.'))}
      <figure class="ex-chart">${whatWorks()}<figcaption>Average effect on how people felt or reacted. Around 0.2 is a small effect and 0.5 a medium one. At or just below zero means no real benefit. The studies were with people in general, not only people with ADHD.</figcaption></figure>
      ${text(c.text('Naming a feeling can help as well. In a brain imaging study, putting a feeling into words calmed activity in the amygdala, a part of the brain that reacts to threat [lieberman].'))}`);
}
function firstStep(r, c, backHref) {
  const k = SKILLS[r.ranked[0].key];
  return section('next', 'Your First Step', 'Practise the pause while you’re calm.', `
      ${text(c.text('It’s hard to learn something new in the middle of a storm. Try this now, for one minute: breathe in for four seconds and out for six. A review of 12 trials with 785 adults found that breathing exercises lowered stress by a small to medium amount, although the studies varied in quality [fincham].'))}
      <div class="em-breathe" id="emBreathe"><div class="em-orb" aria-hidden="true"><i></i><i></i><i></i><b id="emCount"></b></div><p id="emText" role="status">One minute, six slow breaths.</p><button type="button" class="ex-btn" id="emStart">Start the pause</button></div>
      ${planBox(`Your pause plan, for “${k.heading}”`, k.plan)}
      <h3>These skills can be learned</h3>
      ${text(
    c.text('In a trial with 121 adults with ADHD, a 14-week skills group based on dialectical behaviour therapy (DBT) improved everyday functioning and quality of life more than usual care did. Emotional regulation on its own didn’t improve clearly more by the end of the group [halmoy]. So if emotions are your main concern, say so when you look for support.'),
    'If your feelings often frighten you, damage your relationships or make it hard to work, please talk to a doctor or a psychologist.',
  )}
      <p class="sub-note"><strong>If you’re thinking about hurting yourself,</strong> you don’t have to handle it alone. Call your local emergency number or a crisis line now, or tell someone who can stay with you.</p>
      ${endButtons(backHref)}`);
}
// Six breaths of ten seconds. Counts down in the middle of the circle.
function mountBreathing(root) {
  const box = root.querySelector('#emBreathe'); const btn = root.querySelector('#emStart'); const text = root.querySelector('#emText'); const count = root.querySelector('#emCount'); let timer = 0;
  const stop = (msg) => { clearInterval(timer); timer = 0; box.classList.remove('in', 'out'); count.textContent = ''; text.textContent = msg; btn.textContent = 'Start the pause'; };
  btn.addEventListener('click', () => {
    if (timer) { stop('Stopped. Start again whenever you like.'); return; }
    let t = 0; btn.textContent = 'Stop';
    const tick = () => {
      if (!box.isConnected) { clearInterval(timer); return; }
      if (t >= 60) { stop('Done. Notice what has changed, even if it’s only a little.'); return; }
      const s = t % 10; const inn = s < 4;
      if (s === 0 || s === 4) { box.classList.toggle('in', inn); box.classList.toggle('out', !inn); text.textContent = inn ? 'Breathe in' : 'Breathe out slowly'; }
      count.textContent = String(inn ? 4 - s : 10 - s); t += 1;
    };
    timer = setInterval(tick, 1000); tick();
  });
}

runQuiz({
  meta: QUIZZES.emotions, data,
  sub: 'See how fast your feelings start, how big they get, how long they stay and what sets them off.',
  intro: `<p>Do your feelings sometimes arrive before you do?</p>
        <p>Emotional regulation is the ability to notice a feeling, let it be there and still choose what you do next. With ADHD, that gap can be very short. Many people don’t know the two are connected, so they think they’re too sensitive, too dramatic or simply bad at being an adult.</p>
        <p>This test looks at five parts of how you feel things, the situations that set them off, and how much you may be holding in. Think about how the last six months have usually been, not your best or worst day.</p>
        <p>Take your time, and answer for how it is and not how you’d like it to be.</p>`,
  hero: heroScene,
  sections: (r, { c, backHref }) => [
    overview(r, c),
    shape(r),
    triggers(r),
    cards(r.signs, {
      heading: 'What You May Have Heard', lead: 'They saw the reaction, not what was behind it.',
      intro: 'These cards come from your own answers. On the front is something people may have said to you. Turn the card over for a fairer version.',
      none: 'This part answers back to the comments that people with strong feelings often hear. None of the signs sounded clearly like you, so there’s nothing to turn over.',
      front: 'You may have heard', back: (q) => (SKILLS[q.skill] ? SKILLS[q.skill].heading : HIDDEN.heading),
    }),
    ...r.ranked.map((s) => skillSection(s, SKILLS[s.key], { c, meter, scene: skillScene })),
    hidden(r.hidden, c),
    works(c),
    firstStep(r, c, backHref),
  ],
  observe: '.em-wave-box,.em-thermos,.em-works',
  mount: (root, r) => { mountBreathing(root); return mount3d(root, { ...LANDSCAPE, build: landscape(r.skills) }); },
});
