/* Growth Check: statements, copy, sources. Same shape as data-executive.js, see its
   header. This quiz shows strength, not strain: the page displays
   100 minus the stored strain, so a taller plant means firmer ground.
   `called` is the story people tell themselves, shown on the cards.
   Figures checked against the papers' published abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  belief: [
    { area: 'work', text: "You don't apply for jobs or courses because you assume you won't get in.",
      called: "“I'd never get it anyway.”", insight: 'This saves you from a possible no, and turns it into a certain one. Let other people do the choosing. Your part is only to send it.' },
    { area: 'learning', text: 'You believe other people learn new skills more easily than you do.',
      called: '“Everyone else just gets it.”', insight: "You see their results and your own effort. They probably struggled too, just not in front of you. And how you were taught may never have suited you." },
    { area: 'everyday', reverse: true, text: 'When you set yourself a goal, you trust that you can reach it.',
      called: '“I can’t trust myself.”', insight: 'Trust in yourself grows from promises you keep, and yours may have been too big to keep. Make one so small that you will.' },
    { area: 'interests', text: 'You put your successes down to luck, or say that anyone could have done it.',
      called: '“I just got lucky.”', insight: 'If the failures are your fault and the successes are luck, the score can never go up. Try writing down what you did to get there.' },
  ],
  habits: [
    { area: 'health', text: 'You start new routines with a lot of energy, then drop them within a few weeks.',
      called: '“I never stick at anything.”', insight: 'New things bring their own energy, and it runs out for everyone. What you may need is a smaller version for the weeks when it does.' },
    { area: 'everyday', text: 'If you miss a day or two of a habit, you tend to give up on it.',
      called: '“I’ve ruined it now.”', insight: "One missed day doesn't undo a habit. In a study of people building one, a single missed chance made no real difference." },
    { area: 'learning', reverse: true, text: 'You make steady progress on things you practise, even when it feels slow.',
      called: '“I’m not getting any better.”', insight: 'Slow progress is hard to feel from the inside. If you keep a dated record, you can compare yourself with last month instead of with an expert.' },
    { area: 'interests', text: 'You have more abandoned hobbies than active ones.',
      called: '“What a waste of money.”', insight: 'Trying things is how you learn what holds your interest. Some hobbies are meant to last a season, and what you learned stays with you.' },
  ],
  setbacks: [
    { area: 'work', text: 'After a mistake or a rejection, it takes you a long time to try again.',
      called: '“That proves it.”', insight: 'One rejection tells you about one attempt. It only becomes proof about you if you stop there and never collect any more evidence.' },
    { area: 'learning', reverse: true, text: 'When something goes wrong, you can usually work out what to change next time.',
      called: '“I always mess it up.”', insight: "“Always” closes the case. “What was different the time it worked?” opens it again, and there's nearly always a time it worked." },
    { area: 'health', text: 'One bad week can make you feel that all your progress is lost.',
      called: '“I’m back to square one.”', insight: "You aren't. You know more than when you began, including what tends to knock you off course. That makes it a restart, not a first try." },
    { area: 'everyday', text: 'You compare yourself with people your age and feel behind.',
      called: '“I should be further along by now.”', insight: 'You’re comparing your path with one that may have had fewer obstacles. A fairer question is how far you’ve come with what you had.' },
  ],
  direction: [
    { area: 'work', text: "You're not sure what you're actually working towards.",
      called: '“I have no ambition.”', insight: 'You may have spent so much energy keeping up that there was none left for looking ahead. Direction often comes after rest, not before.' },
    { area: 'interests', text: 'You have so many ideas that you struggle to choose one and stay with it.',
      called: '“I can’t commit to anything.”', insight: 'Choosing one can feel like losing all the others. Put them on a “later” list with a date to look again, and the choice gets lighter.' },
    { area: 'learning', text: 'You spend hours researching a new goal instead of starting on it.',
      called: '“I’m not ready yet.”', insight: 'Research feels like progress and carries no risk. After the first hour, you usually learn more from one clumsy attempt than from ten more videos.' },
    { area: 'health', reverse: true, text: 'You make time every week for something that really matters to you.',
      called: '“I don’t have time for that.”', insight: 'What matters most is rarely what shouts loudest. Without a fixed place in the week, it loses to everything that has a deadline.' },
  ],
  support: [
    { area: 'work', reverse: true, text: 'You can ask for help before things become urgent.',
      called: '“I don’t want to bother anyone.”', insight: 'Asking late usually costs everyone more than asking early. A small, clear question on Monday is easier to answer than a crisis on Friday.' },
    { area: 'everyday', text: 'You try to manage everything alone because you feel you should be able to.',
      called: '“I should manage on my own.”', insight: 'Very few people do. Many have a partner, an assistant or a parent quietly holding things up, and they simply don’t mention it.' },
    { area: 'learning', text: "You try methods that work for others, then blame yourself when they don't work for you.",
      called: '“Even the easy system didn’t work.”', insight: 'It was easy for the person who invented it. A method that doesn’t fit your brain tells you about the method, not about you.' },
    { area: 'health', text: "Hardly anyone in your life knows what you're trying to change.",
      called: '“I’ll tell them once it’s done.”', insight: 'Keeping it quiet protects you if you stop. It also means nobody can ask how it’s going, and that question is one of the things that helps.' },
  ],
  hidden: [
    { area: 'interests', text: "There's something you used to love doing that you've quietly stopped.",
      called: '“I’ve grown out of it.”', insight: 'Perhaps you have. Or perhaps it slipped away when life got full, and nobody noticed, including you. It may only need twenty minutes to find out.' },
    { area: 'work', text: "You've told yourself you don't want something because you were afraid you couldn't do it.",
      called: '“I never really wanted it.”', insight: 'Not wanting it hurts less than not getting it. Imagine you were sure to succeed. If the answer changes, you did want it.' },
    { area: 'learning', text: "You keep your ideas and goals to yourself in case you don't follow through.",
      called: '“I don’t want to look silly.”', insight: 'You may have had to explain unfinished things too many times. You could share the next step instead of the whole goal.' },
    { area: 'health', text: "You tell yourself you'll start properly once life calms down.",
      called: '“Now isn’t the right time.”', insight: 'Calm may not arrive on its own. A version that fits a messy week is worth more than a perfect one that is always waiting.' },
  ],
});

export const SKILL_ORDER = ['belief', 'habits', 'setbacks', 'direction', 'support'];
export const SKILLS = {
  belief: {
    heading: 'Believing You Can', name: 'Self-belief',
    visual: 'The ground you stand on. The higher your score, the more solid blocks are under you.',
    lines: { low: 'Your self-belief is solid ground to grow from.', moderate: 'Your self-belief holds in some places and wobbles in others.', high: 'Your self-belief is thin right now, and it affects what you try.' },
    levels: {
      low: "You generally expect that effort will get you somewhere. You'll still doubt yourself now and then, but doubt doesn't usually make the decision for you.",
      moderate: "You trust yourself in the areas where you've already proved something. In new ones, you may wait for a certainty that never quite comes.",
      high: "You may be ruling yourself out before anyone else gets the chance. That can look like modesty or being realistic, but the effect is the same: fewer attempts, so less proof that you can.",
    },
    body: "Low self-belief is common with ADHD, and it makes sense after years of being corrected. In a study of 43 adults with ADHD and 43 without, those with ADHD had lower self-esteem and less trust in their own ability, but not all of their personal strengths were lower [newark]. A review of 11 studies found the same link with self-esteem [pedersen].",
    unseen: "Doubt is easy to mistake for a fact. Think of the last opportunity you let go. Did someone tell you no, or did you?",
    stat: { value: '5 out of 6', text: 'studies that included a comparison group found lower self-esteem in adults with ADHD.', ref: 'pedersen' },
    lead: 'Here are four ways to build proof:',
    tips: [
      'Keep a “done” list next to your to-do list. Read it on Fridays.',
      'Pick a goal you are nine-tenths sure you can reach this week. Then keep the promise.',
      'When something goes well, write one sentence about what you did to make it happen.',
      'Apply for one thing you’re only partly qualified for. Your only job is to send it.',
    ],
    plan: 'If I finish something, however small, then I write it on my “done” list before I start the next thing.',
  },
  habits: {
    heading: 'Keeping Habits Going', name: 'Your habits',
    visual: 'Stepping stones across a month. The higher your score, the fewer are missing.',
    lines: { low: 'You can keep a habit going, even past the exciting part.', moderate: 'Your habits last a while, then slip.', high: 'Your habits tend to stop soon after they start.' },
    levels: {
      low: "You can carry on with something after it stops being new. You may still miss days, but you usually pick it up again without much drama.",
      moderate: "You've kept some habits for a long time and lost others in a fortnight. The ones that lasted probably had something in common, such as a fixed time, a person or a clear reward.",
      high: "You may be very good at beginnings. The first week goes brilliantly, the third gets patchy, and after a missed day or two it feels as if it no longer counts.",
    },
    body: "You may have heard that a habit takes 21 days. Research suggests it's usually much longer. A review of 20 studies found typical times of about two to five months, with people ranging from 4 to 335 days [singh]. In another study, missing one chance to do the habit didn't make a real difference [lally].",
    unseen: "The cost isn't the missed day. It's the story that follows it. Each restart you talk yourself out of was a habit that was still alive.",
    stat: { value: '59 to 66 days', text: 'was the middle time it took people to form a health habit, across the studies that measured it. Not 21.', ref: 'singh' },
    lead: 'Here are four ways to make a habit survive:',
    tips: [
      'Have a two-minute version for bad days: one stretch, one page, one glass of water.',
      'Tie it to something you already do, such as making coffee or brushing your teeth.',
      'Never aim for a perfect streak. Aim to come back the next day.',
      'Change the playlist, place or partner when it gets boring. Keep the habit, swap the wrapping.',
    ],
    plan: 'If I miss a day, then I do the two-minute version the next day, and I don’t try to catch up.',
  },
  setbacks: {
    heading: 'Bouncing Back', name: 'Bouncing back',
    visual: 'A setback, and the climb out of it. The higher your score, the shallower the dip.',
    lines: { low: 'You usually recover and learn something from it.', moderate: 'You bounce back, but it takes something out of you.', high: 'A setback can stop you for a long time.' },
    levels: {
      low: "Things go wrong for you too, but you tend to look at what happened and adjust. That makes it possible to try more things, because failing isn't a disaster.",
      moderate: "Some setbacks you shrug off, and others send you to ground for a while. It may depend on whether it touched something you already doubt about yourself.",
      high: "When something goes wrong, you may not only lose the thing. You may lose the will to try as well. Weeks can pass before you go near it again, and by then it feels bigger.",
    },
    body: "What you say to yourself after a mistake seems to matter. In four experiments, people who were encouraged to be kind to themselves about a failure were more motivated to improve than others, and spent longer studying for the next test [breines]. When researchers interviewed successful adults with ADHD about their strengths, resilience was one of the main themes [sedgwick].",
    unseen: "Look at how long you stay away, not how badly you fell. The gap before the next attempt is where most of the progress gets lost.",
    stat: { value: '6 themes', text: 'came up when successful adults with ADHD described its positive sides. Courage and resilience were two of them.', ref: 'sedgwick' },
    lead: 'Here are four ways to shorten the gap:',
    tips: [
      'Write three lines after a setback: what happened, what I’d keep, what I’d change.',
      'Decide the restart date on the same day, even if it’s two weeks away.',
      'Restart at half the size. You can grow it again next week.',
      'Tell one person what happened. It shrinks when it is said out loud.',
    ],
    plan: 'If something goes wrong, then I write down one thing I would keep and one I would change, and pick a day to try again.',
  },
  direction: {
    heading: 'Choosing a Direction', name: 'Your direction',
    visual: 'Paths across the same field. The higher your score, the clearer one of them becomes.',
    lines: { low: 'You have a fairly clear idea of what matters to you.', moderate: 'You know some of what you want, and it keeps moving.', high: 'It’s hard to see which way to go at the moment.' },
    levels: {
      low: "You know what you'd like more of in your life, and you make at least some room for it. You may change course, but usually on purpose.",
      moderate: "You have interests and ideas, but they compete. You might follow one closely for a month, then feel pulled towards the next before you see where the first was leading.",
      high: "Everything may look possible, or nothing may look worth the effort. Both feel like being stuck, and both make it easy for the urgent things to decide your week for you.",
    },
    body: "Having a goal does help. A review of 141 papers found that setting goals had a small but real effect on what people did, and more so when the goal was made public [epton]. Your interests are useful information here. In a study of 400 adults, those who knew their strengths well reported better wellbeing, and that was true with and without ADHD [hargitai].",
    unseen: "Not choosing is also a choice, and it's usually other people's priorities that fill the space. A year of being busy can pass without one hour spent on what you care about.",
    stat: { value: '10 strengths', text: 'were reported more strongly by adults with ADHD than by those without, including hyperfocus, humour and creativity.', ref: 'hargitai' },
    lead: 'Here are four ways to find a direction:',
    tips: [
      'Choose a theme for the next three months, not for your life.',
      'Keep a “later” list for all other ideas, and look at it once a month.',
      'Write down three moments this year when you felt absorbed. Look for what they share.',
      'Set a limit on research: one hour, then one clumsy attempt.',
    ],
    plan: 'If I get a new idea, then I put it on my “later” list and spend ten minutes on the one I already chose.',
  },
  support: {
    heading: 'Letting People Help', name: 'Your support',
    visual: 'The people in your corner. The higher your score, the more of them are there.',
    lines: { low: 'You let people and tools help you.', moderate: 'You accept some help, often later than you could.', high: 'You are doing most of this alone.' },
    levels: {
      low: "You know that needing help isn't a weakness, and you use it. You've probably found a few people, tools or routines that suit how you work.",
      moderate: "You'll take help when it's offered, but asking is harder. You may wait until something is urgent, and by then the help you need is much bigger.",
      high: "You may be carrying everything alone because asking feels like admitting defeat. So people think you're fine, and the support that would help you grow never arrives.",
    },
    body: "Being seen helps. A review of 138 studies found that keeping track of progress helped people reach their goals, and it worked better when the results were shared or made public, and when they were written down [harkin]. Support can also be formal. In a trial with 250 college students with ADHD, a programme of group therapy and mentoring improved ADHD symptoms and everyday planning skills [anastopoulos].",
    unseen: "You may be measuring yourself against people who have a lot of quiet support. The comparison was never level.",
    stat: { value: '138 studies', text: 'with almost 20,000 people found that tracking progress helps you reach a goal, more so if someone else can see it.', ref: 'harkin' },
    lead: 'Here are four ways to let help in:',
    tips: [
      'Send one friend a weekly message with a single line: what you did, what is next.',
      'Work next to someone, in person or on a call, even if you do different things.',
      'Ask for something small and exact: “Could you read this for ten minutes on Tuesday?”',
      'When a method fails, change one part of it before you give up on it.',
    ],
    plan: 'If it’s Sunday evening, then I send one friend a message with what I did this week and what comes next.',
  },
};

export const HIDDEN = {
  heading: 'Goals You Put Away',
  lines: { low: 'You have put very little of yourself away.', moderate: 'You have put a few things away for later.', high: 'You have put away more than you may realise.' },
  levels: {
    low: "You don't seem to be holding much back. What you want and what you admit to wanting are fairly close, and that's a good place to grow from.",
    moderate: "There are probably one or two things you talk about in the past tense, or that you'll do “when things calm down”. They may still be worth something to you.",
    high: "Somewhere along the way, you may have stopped wanting things out loud. It protects you from disappointment. It also means nobody, including you, can see what you'd still like to do.",
  },
  body: "This can be a habit of mind. In a study that followed 106 adults through their days, those with more ADHD symptoms had more thoughts that led them to put a task off, and more trouble with avoiding tasks [knouse]. A thought like “not now” sounds sensible each time. Repeated for years, it can quietly close a door.",
  unseen: "Nothing here has gone bad. A seed that was never planted can still be planted, and it doesn't ask why you waited.",
  lead: 'Here are three ways to open one packet:',
  tips: [
    'Finish this sentence quickly, ten times: “If I knew I couldn’t fail, I would…”',
    'Pick one old interest and give it twenty minutes this week, with no plan to continue.',
    'Say it out loud to one person: “I’ve always wanted to…”',
  ],
};

export const AREAS = {
  work: { name: 'Work and career', text: 'Growth here often depends on asking, applying and being seen, and those are easy to put off.' },
  learning: { name: 'Learning new things', text: 'Learning means being bad at something for a while. That is harder if you already expect to fail.' },
  health: { name: 'Health and energy', text: 'Changes here pay off slowly, so they need support from something other than motivation.' },
  interests: { name: 'Interests and creativity', text: 'These have no deadline and nobody waiting for them, so they are often the first to disappear.' },
  everyday: { name: 'Everyday life', text: 'Small promises to yourself are made and broken here, and they shape how much you trust yourself.' },
};

export const SOURCES = {
  newark: { cite: 'Newark PE, Elsässer M, Stieglitz RD (2016). Self-esteem, self-efficacy, and resources in adults with ADHD. Journal of Attention Disorders, 20(3), 279–290.', url: 'https://pubmed.ncbi.nlm.nih.gov/23074301/' },
  pedersen: { cite: 'Pedersen AB, et al. (2024). Self-esteem in adults with ADHD using the Rosenberg Self-Esteem Scale: a systematic review. Journal of Attention Disorders, 28(7), 1124–1138.', url: 'https://pubmed.ncbi.nlm.nih.gov/38491855/' },
  singh: { cite: 'Singh B, et al. (2024). Time to form a habit: a systematic review and meta-analysis of health behaviour habit formation and its determinants. Healthcare, 12(23), 2488.', url: 'https://pubmed.ncbi.nlm.nih.gov/39685110/' },
  lally: { cite: 'Lally P, et al. (2010). How are habits formed: modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.', url: 'https://doi.org/10.1002/ejsp.674' },
  breines: { cite: 'Breines JG, Chen S (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.', url: 'https://pubmed.ncbi.nlm.nih.gov/22645164/' },
  sedgwick: { cite: 'Sedgwick JA, Merwood A, Asherson P (2019). The positive aspects of attention deficit hyperactivity disorder: a qualitative investigation of successful adults with ADHD. Attention Deficit and Hyperactivity Disorders, 11(3), 241–253.', url: 'https://pubmed.ncbi.nlm.nih.gov/30374709/' },
  epton: { cite: 'Epton T, Currie S, Armitage CJ (2017). Unique effects of setting goals on behavior change: systematic review and meta-analysis. Journal of Consulting and Clinical Psychology, 85(12), 1182–1198.', url: 'https://pubmed.ncbi.nlm.nih.gov/29189034/' },
  hargitai: { cite: 'Hargitai LD, et al. (2025). The role of psychological strengths in positive life outcomes in adults with ADHD. Psychological Medicine, 55, e278.', url: 'https://pubmed.ncbi.nlm.nih.gov/41047141/' },
  harkin: { cite: 'Harkin B, et al. (2016). Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence. Psychological Bulletin, 142(2), 198–229.', url: 'https://pubmed.ncbi.nlm.nih.gov/26479070/' },
  anastopoulos: { cite: 'Anastopoulos AD, et al. (2021). A randomized controlled trial examining CBT for college students with ADHD. Journal of Consulting and Clinical Psychology, 89(1), 21–33.', url: 'https://pubmed.ncbi.nlm.nih.gov/33507774/' },
  knouse: { cite: 'Knouse LE, et al. (2025). Avoidant automatic thoughts are associated with task avoidance and inattention in the moment: replication in a community sample. Journal of Attention Disorders, 29(7), 529–540.', url: 'https://pubmed.ncbi.nlm.nih.gov/39878297/' },
  toli: { cite: 'Toli A, Webb TL, Hardy GE (2016). Does forming implementation intentions help people with mental health problems to achieve goals? A meta-analysis. British Journal of Clinical Psychology, 55(1), 69–90.', url: 'https://pubmed.ncbi.nlm.nih.gov/25965276/' },
};
