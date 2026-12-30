/* Growth Check: statements, copy, sources. Same shape as data-executive.js, see its
   header. This quiz shows strength, not strain: the page displays
   100 minus the stored strain, so a taller plant means firmer ground.
   `called` is the story people tell themselves, shown on the cards.
   Figures checked against the papers' published abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  belief: [
    { area: 'work', text: "You don’t apply for jobs or courses because you assume you won’t get in.",
      called: "“I’d never get it anyway.”", insight: 'Not applying protects you from a no, but it also means nobody can say yes. Send it, and leave the choosing to them.' },
    { area: 'learning', text: 'You believe other people learn new skills more easily than you do.',
      called: '“Everyone else just gets it.”', insight: 'You see how well they do it now. You didn’t see the evening they gave up and started again. The way you were taught may not have suited you, either.' },
    { area: 'everyday', reverse: true, text: 'When you set yourself a goal, you trust that you can reach it.',
      called: '“I can’t trust myself.”', insight: 'You may have promised yourself too much at once. Pick something so small that you’ll do it even on a bad day, like one page or one phone call.' },
    { area: 'interests', text: 'You put your successes down to luck, or say that anyone could have done it.',
      called: '“I just got lucky.”', insight: 'If every failure is your fault and every success is luck, you can’t win. Next time something goes well, write down two things you did to get there.' },
  ],
  habits: [
    { area: 'health', text: 'You start new routines with a lot of energy, then drop them within a few weeks.',
      called: '“I never stick at anything.”', insight: 'The excitement of something new wears off for everyone. What may help is a smaller version, for the weeks when you have nothing left.' },
    { area: 'everyday', text: 'If you miss a day or two of a habit, you tend to give up on it.',
      called: '“I’ve ruined it now.”', insight: 'One missed day doesn’t undo a habit. When people were building one, missing a single chance made no real difference.' },
    { area: 'learning', reverse: true, text: 'You make steady progress on things you practise, even when it feels slow.',
      called: '“I’m not getting any better.”', insight: 'Slow progress is hard to notice while you’re in it. Put a date on your work, then compare it with last month’s.' },
    { area: 'interests', text: 'You have more abandoned hobbies than active ones.',
      called: '“What a waste of money.”', insight: 'Trying things is how you find out what you like. Some hobbies last one summer, and you still learned something.' },
  ],
  setbacks: [
    { area: 'work', text: 'After a mistake or a rejection, it takes you a long time to try again.',
      called: '“That proves it.”', insight: 'One no tells you how one attempt went. You’d need a lot more than that to prove anything about you.' },
    { area: 'learning', reverse: true, text: 'When something goes wrong, you can usually work out what to change next time.',
      called: '“I always mess it up.”', insight: 'Ask yourself, “What was different the time it worked?” There’s nearly always a time it worked, and something you did then that you can do again.' },
    { area: 'health', text: 'One bad week can make you feel that all your progress is lost.',
      called: '“I’m back to square one.”', insight: 'You know more now than when you started, including what tends to knock you off course. Use that when you plan the next go.' },
    { area: 'everyday', text: 'You compare yourself with people your age and feel behind.',
      called: '“I should be further along by now.”', insight: 'You’re comparing yourself with people who may have had an easier run. Look at where you were three years ago, and what you’ve had to deal with since.' },
  ],
  direction: [
    { area: 'work', text: "You’re not sure what you’re actually working towards.",
      called: '“I have no ambition.”', insight: 'You may be using all your energy to keep up, with none left for looking ahead. Ideas often come back after some rest.' },
    { area: 'interests', text: 'You have so many ideas that you struggle to choose one and stay with it.',
      called: '“I can’t commit to anything.”', insight: 'Choosing one can feel like losing all the others. Put the rest on a “later” list, with a date to look at it again.' },
    { area: 'learning', text: 'You spend hours researching a new goal instead of starting on it.',
      called: '“I’m not ready yet.”', insight: 'Research feels like progress, and nobody can judge it. After the first hour, you usually learn more from one clumsy try than from ten more videos.' },
    { area: 'health', reverse: true, text: 'You make time every week for something that really matters to you.',
      called: '“I don’t have time for that.”', insight: 'The things that matter to you rarely have a deadline, so the things that do push them out. Give yours a fixed hour, like a dentist appointment.' },
  ],
  support: [
    { area: 'work', reverse: true, text: 'You can ask for help before things become urgent.',
      called: '“I don’t want to bother anyone.”', insight: 'A small question on Monday is easier to answer than a crisis on Friday. Most people would rather be asked early.' },
    { area: 'everyday', text: 'You try to manage everything alone because you feel you should be able to.',
      called: '“I should manage on my own.”', insight: 'Very few people do. Many have a partner, a colleague or a parent helping in the background, and they don’t think to mention it.' },
    { area: 'learning', text: "You try methods that work for others, then blame yourself when they don’t work for you.",
      called: '“Even the easy system didn’t work.”', insight: 'It was easy for the person who came up with it. If it doesn’t suit you, change one part or try something else.' },
    { area: 'health', text: "Hardly anyone in your life knows what you’re trying to change.",
      called: '“I’ll tell them once it’s done.”', insight: 'Keeping it quiet means nobody finds out if you stop. It also means nobody asks how it’s going, and being asked can keep you at it.' },
  ],
  hidden: [
    { area: 'interests', text: "There’s something you used to love doing that you’ve quietly stopped.",
      called: '“I’ve grown out of it.”', insight: 'Maybe you have. Or maybe life got full and it slipped away without anyone noticing. Which part of it do you still miss?' },
    { area: 'work', text: "You’ve told yourself you don’t want something because you were afraid you couldn’t do it.",
      called: '“I never really wanted it.”', insight: 'Not wanting something hurts less than not getting it. Imagine you knew you’d succeed. Would you want it then?' },
    { area: 'learning', text: "You keep your ideas and goals to yourself in case you don’t follow through.",
      called: '“I don’t want to look silly.”', insight: 'You may have had to explain unfinished things too many times. Tell someone only the next step, and leave the big goal out for now.' },
    { area: 'health', text: "You tell yourself you’ll start properly once life calms down.",
      called: '“Now isn’t the right time.”', insight: 'Life may not calm down for a while. Is there a version you could do in a messy week, even if it’s ten minutes?' },
  ],
});

export const SKILL_ORDER = ['belief', 'habits', 'setbacks', 'direction', 'support'];
export const SKILLS = {
  belief: {
    heading: 'Believing You Can',
    visual: 'The more you trust yourself, the firmer the ground under you.',
    lines: { low: 'You trust yourself to get things done.', moderate: 'You trust yourself with some things and doubt yourself with others.', high: "You don’t trust yourself much right now, and it changes what you try." },
    levels: {
      low: 'You mostly expect that effort will get you somewhere. You still doubt yourself now and then, but you usually go ahead anyway.',
      moderate: "You trust yourself where you’ve already done well. With something new, you may wait until you feel sure, and that can take a long time.",
      high: 'You may rule yourself out before anyone else gets the chance. It can look like modesty, or like being realistic. But the fewer things you try, the fewer chances you get to find out that you can.',
    },
    body: "Low self-esteem is common with ADHD [pedersen], and it makes sense if you’ve been corrected for years. Adults with ADHD also tend to trust their own abilities less, although not all of their strengths are lower [newark].",
    unseen: 'Doubt can feel like a fact. Think of the last chance you let go. Did someone tell you no, or did you say it for them?',
    tips: [
      'Keep a “done” list next to your to-do list, and read it on Fridays.',
      "Pick something for this week that you’re almost sure you can do. Then do it.",
      'When something goes well, write one sentence about what you did to make it happen.',
      "Apply for one thing you’re only partly qualified for. All you have to do is send it.",
    ],
    plan: 'If I finish something, however small, then I write it on my “done” list before I start the next thing.',
  },
  habits: {
    heading: 'Keeping Habits Going',
    visual: 'Each stone is a stretch you kept going. The dotted ones are the gaps.',
    lines: { low: 'You can keep a habit going after the exciting part.', moderate: 'Your habits last a while, then slip.', high: 'Your habits tend to stop soon after they start.' },
    levels: {
      low: 'You can carry on with something after it stops being new. You still miss days, but you usually pick it up again without making a big thing of it.',
      moderate: "You’ve kept some habits for a long time and lost others in a fortnight. The ones that lasted probably had something in common, such as a fixed time, a person or a clear reward.",
      high: 'You may be great at beginnings. The first week goes well, the third gets patchy, and after a missed day or two it feels as if it no longer counts.',
    },
    body: "You may have heard that a habit takes 21 days. It usually takes about two to five months, and for some people far less or far more [singh]. Missing one chance along the way doesn’t make a real difference [lally].",
    unseen: "A missed day costs very little. Telling yourself “that’s it, I’ve failed again” can cost you the whole habit.",
    tips: [
      'Have a two-minute version for bad days, such as one stretch or one page.',
      'Do it right after something you already do, like making coffee or brushing your teeth.',
      'When you miss a day, aim for the next one. Forget about perfect streaks.',
      'When it gets boring, change the playlist, the place or the person you do it with.',
    ],
    plan: "If I miss a day, then I do the two-minute version the next day, and I don’t try to catch up.",
  },
  setbacks: {
    heading: 'Bouncing Back',
    visual: 'A setback, and the climb back out.',
    lines: { low: 'You usually recover and work out what to change.', moderate: 'You bounce back, but it takes a lot out of you.', high: 'A setback can stop you for a long time.' },
    levels: {
      low: "Things go wrong for you too, but you tend to look at what happened and adjust. That makes it easier to try things, because failing isn’t a disaster.",
      moderate: 'You shrug off some setbacks, and others keep you away for a while. It may depend on whether it hit something you already doubt about yourself.',
      high: 'When something goes wrong, you may lose the will to try as well. Weeks can pass before you go near it again, and by then it feels bigger.',
    },
    body: 'What you say to yourself after a mistake can make a difference. Bouncing back is also one of the strengths that successful adults with ADHD name when they’re asked [sedgwick].',
    unseen: 'Count how long you stay away. Avoiding something for a month can set you back more than the mistake did.',
    stat: { value: 'More time studying', text: 'People who failed a test studied longer for the next one when they were encouraged to go easy on themselves.', ref: 'breines' },
    tips: [
      "After a setback, write down what happened, one thing you’d keep and one you’d change.",
      "Pick a day to start again while it’s still fresh, even if that day is two weeks away.",
      'Start again at half the size, and build up the week after.',
      "Tell one person what happened. It often feels smaller once you’ve said it.",
    ],
    plan: 'If something goes wrong, then I write down one thing I would keep and one I would change, and pick a day to try again.',
  },
  direction: {
    heading: 'Choosing a Direction',
    visual: 'The ways you could go, and how clear they look from here.',
    lines: { low: 'You have a fairly clear idea of what matters to you.', moderate: 'You know some of what you want, but it keeps changing.', high: "It’s hard to see which way to go at the moment." },
    levels: {
      low: "You know what you’d like more of in your life, and you make at least some room for it. When you change course, it’s usually on purpose.",
      moderate: 'You have interests and ideas, but they compete. You might follow one closely for a month, then feel pulled towards the next before you see where the first was going.',
      high: "Everything may look possible, or nothing may look worth the effort. Either way you’re stuck, and urgent things end up deciding your week.",
    },
    body: "Setting a goal has a small but real effect on what people do [epton]. Knowing what you’re good at can help you choose one. People who know their strengths well also report feeling better in general, with or without ADHD [hargitai].",
    unseen: "If you don’t choose, other people’s priorities usually fill the space. You can be busy for a whole year without one hour for something you care about.",
    stat: { value: 'Tell someone', text: 'Setting a goal works better when you tell other people what it is.', ref: 'epton' },
    tips: [
      "Choose a theme for the next three months. It doesn’t have to be for life.",
      'Keep a “later” list for all your other ideas, and look at it once a month.',
      'Write down three times this year when you were completely absorbed. Look for what they share.',
      'Limit research to one hour, then make one clumsy attempt.',
    ],
    plan: 'If I get a new idea, then I put it on my “later” list and spend ten minutes on the one I already chose.',
  },
  support: {
    heading: 'Letting People Help',
    visual: 'Who’s helping you at the moment.',
    lines: { low: 'You let people and tools help you.', moderate: 'You accept some help, often later than you could.', high: "You’re doing most of this alone." },
    levels: {
      low: "You ask for help when you need it. You’ve probably found a few people, tools or routines that suit the way you work.",
      moderate: "You’ll take help when it’s offered, but asking is harder. You may wait until something is urgent, and by then you need a lot more of it.",
      high: "You may be doing everything alone because asking feels like admitting defeat. People think you’re fine, so nobody offers.",
    },
    body: "You don’t need a whole team. One person who asks how it’s going is a start. There are also courses: for college students with ADHD, a programme of group therapy and mentoring improved their symptoms and their everyday planning [anastopoulos].",
    unseen: 'You may be comparing yourself with people who get a lot of help you never see.',
    stat: { value: 'Write it down, share it', text: "Keeping track of your progress helps you reach a goal. It helps more when it’s written down or when other people can see it.", ref: 'harkin' },
    tips: [
      "Send one friend a weekly message: what you did, and what you’ll do next.",
      "Work next to someone, in person or on a call, even if you’re doing different things.",
      'Ask for something small and exact: “Could you read this for ten minutes on Tuesday?”',
      "When a method doesn’t work, change one part of it before you give up on it.",
    ],
    plan: "If it’s Sunday evening, then I send one friend a message with what I did this week and what comes next.",
  },
};

export const HIDDEN = {
  heading: 'Goals You Put Away',
  lines: { low: "You haven’t given up on much.", moderate: "You’ve put a few things away for later.", high: "You’ve put away more than you may realise." },
  levels: {
    low: 'What you want and what you admit to wanting seem fairly close. That makes it easier to go after.',
    moderate: 'There are probably one or two things you talk about in the past tense, or plan to do “when things calm down”. They may still matter to you.',
    high: "At some point you may have stopped saying what you want. It saves you from being disappointed. It also means nobody knows what you’d still like to do, and you may have lost sight of it yourself.",
  },
  body: 'Giving up on a goal can start with a thought. People with more ADHD symptoms have more of the thoughts that lead to putting a task off, and more trouble with avoiding tasks [knouse]. “Not now” sounds sensible each time, and then it has been six years.',
  unseen: 'If one came to mind just now, write it down before you scroll on.',
  tips: [
    "Finish this sentence ten times, as fast as you can: “If I knew I couldn’t fail, I would…”",
    "Pick one old interest and give it twenty minutes this week. You don’t have to carry on.",
    "Tell one person: “I’ve always wanted to…”",
  ],
};

export const AREAS = {
  work: { name: 'Work and career', text: 'Getting ahead at work often means asking, applying and being seen, and all of that is easy to put off.' },
  learning: { name: 'Learning new things', text: 'Learning means being bad at something for a while, which is harder if you already expect to fail.' },
  health: { name: 'Health and energy', text: 'Changes here take a while to pay off, and motivation often runs out first.' },
  interests: { name: 'Interests and creativity', text: "Nobody is waiting for these and they have no deadline, so they’re often the first to go." },
  everyday: { name: 'Everyday life', text: 'This is where you make and break small promises to yourself, and that affects how much you trust yourself.' },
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
