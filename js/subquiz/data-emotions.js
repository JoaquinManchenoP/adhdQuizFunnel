/* Emotional Regulation Check: statements, copy, sources. Same shape as
   data-executive.js, see its header. `area` here is what sets a feeling off.
   `called` is something people often hear, shown as a quote on the cards.
   Figures checked against the papers' PubMed abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  spark: [
    { area: 'change', text: 'A sudden change of plan can annoy you before you have had time to think.',
      called: 'You could be more flexible.', insight: 'You may be perfectly able to adapt. The irritation just gets there first, because the old plan was already loaded in your head.' },
    { area: 'pressure', text: "When someone interrupts you while you're busy, you snap before you can stop yourself.",
      called: 'You have such a short fuse.', insight: 'Getting back into a task can cost you a lot. Snapping is often a reaction to losing your place, not to the person who spoke.' },
    { area: 'people', reverse: true, text: 'In a disagreement, you can usually pause before you answer.',
      called: 'You always have to react.', insight: 'The pause is a skill, and for you it may be a short one. A sentence such as “let me think for a second” can hold the space open.' },
    { area: 'mistakes', text: 'When something small goes wrong, such as a website that freezes, you lose patience within minutes.',
      called: "It's only a website.", insight: "It's rarely only the website. It's the tenth small obstacle of the day, and there was no patience left over from the other nine." },
  ],
  volume: [
    { area: 'people', text: 'Small things people say or do can upset you far more than you would expect.',
      called: "You're overreacting.", insight: "The size of the feeling is real, even when the cause is small. Both can be true: it hurt this much, and they didn't mean much by it." },
    { area: 'pressure', text: 'When too much happens at once, you go from coping to overwhelmed very quickly.',
      called: "You can't handle pressure.", insight: 'You may handle a great deal, right up to the edge. What is missing is the warning light before it, not the strength.' },
    { area: 'change', text: 'Waiting for news or a reply can take over your whole mind.',
      called: 'Just stop thinking about it.', insight: "An open question can be hard to put down. Giving it a time, such as “I'll check at four”, often works better than trying not to think." },
    { area: 'feedback', reverse: true, text: 'You can hear that your work needs changes without feeling awful about it.',
      called: "You can't take criticism.", insight: 'You may take it very well a day later. The first wave is loud, so you hear “this is bad” when the words were “change this part”.' },
  ],
  settle: [
    { area: 'people', text: 'After an argument, it takes you hours or longer to feel like yourself again.',
      called: 'Are you still upset about that?', insight: "The argument may be over while your body is still in it. Slow to settle isn't the same as holding a grudge." },
    { area: 'feedback', text: 'One negative comment can stay with you for days.',
      called: 'You need thicker skin.', insight: "Thicker skin isn't really on offer. What can change is how often you replay the comment, and what you add to it each time." },
    { area: 'mistakes', reverse: true, text: 'When a morning goes badly, you can usually still have a good afternoon.',
      called: 'You let things ruin your day.', insight: 'A bad start colours what follows when there is no clear break. A walk, a shower or a change of room can act as one.' },
    { area: 'change', text: "When something you looked forward to is cancelled, the rest of the day feels ruined.",
      called: "It's not the end of the world.", insight: "The plan was carrying your energy for the day. When it goes, so does the energy, and you're left with disappointment and nothing to do." },
  ],
  personal: [
    { area: 'people', text: 'If someone sends you a very short reply, you wonder what you did wrong.',
      called: 'You read too much into things.', insight: "Your mind fills a gap with the most painful explanation. “They're busy” fits a short reply just as well, and is usually more likely." },
    { area: 'feedback', text: 'You replay conversations, looking for signs that someone was annoyed with you.',
      called: 'Nobody else is thinking about it.', insight: 'They probably aren’t. But if you’ve been corrected a lot in your life, checking for trouble can become a habit that feels like being careful.' },
    { area: 'feedback', text: "You avoid asking for feedback because you're afraid of what you'll hear.",
      called: "You don't seem to care what we think.", insight: 'You may care so much that you stay away. Avoiding it protects you today, and leaves you guessing for much longer.' },
    { area: 'people', reverse: true, text: 'When a friend is quiet, you usually assume it has nothing to do with you.',
      called: "Not everything is about you.", insight: "That can sting, because you weren't being self-centred. You were worried. Asking “are you all right?” tells you more than guessing does." },
  ],
  critic: [
    { area: 'mistakes', text: "After a small mistake, you say things to yourself that you'd never say to a friend.",
      called: "You're too hard on yourself.", insight: 'It can feel like the harshness keeps you on track. Research on self-compassion suggests the opposite: people try harder after a kind response.' },
    { area: 'pressure', text: 'An unfinished to-do list makes you feel like a failure, not just busy.',
      called: 'Just do what you can.', insight: 'For you the list may have stopped being a list. It has become a daily score of your worth, and it was too long to begin with.' },
    { area: 'mistakes', text: 'You still cringe about mistakes you made years ago.',
      called: 'That was ages ago.', insight: "Old mistakes come back when today's feeling matches them. The memory isn't proof about who you are. It's the same feeling, looking for company." },
    { area: 'feedback', text: "When someone praises you, you think of reasons why it isn't true.",
      called: 'Why can’t you take a compliment?', insight: 'Praise that clashes with your own story is easy to dismiss. You could try only “thank you”, and leave the argument out.' },
  ],
  hidden: [
    { area: 'people', text: "You say “I'm fine” when you aren't, because explaining feels harder.",
      called: "You should have said something.", insight: "Explaining a feeling while you're having it takes effort you may not have. “I'm not fine, and I can't talk about it yet” is short and true." },
    { area: 'pressure', text: 'You hold it together all day, then fall apart when you get home.',
      called: "But you seemed fine at work.", insight: 'You were working to seem fine. The people you trust most then see what is left, and it can look as if home is the problem.' },
    { area: 'change', text: 'You turn down plans because you worry about how you might feel or react.',
      called: 'You never want to come out.', insight: 'You may want to come very much. Staying away avoids the bad evening, and also the good one you never find out about.' },
    { area: 'pressure', text: 'You use food, shopping, your phone or a drink to get away from a feeling.',
      called: 'You have no self-control.', insight: 'It worked, for a few minutes, which is why you do it. The feeling is the thing to look after. The habit is only how you got away from it.' },
  ],
});

export const SKILL_ORDER = ['spark', 'volume', 'settle', 'personal', 'critic'];
export const SKILLS = {
  spark: {
    heading: 'How Fast It Starts', name: 'Quick reactions',
    visual: 'Each step is a moment. The higher your score, the fewer steps it takes to reach the top.',
    lines: { low: 'You usually have time to choose your reaction.', moderate: 'Your reactions sometimes get there before you do.', high: 'Your reactions often arrive before you can choose them.' },
    levels: {
      low: "There's usually a gap between what happens and what you do about it. You still get irritated, but you can often feel it coming and decide what to do with it.",
      moderate: "On a good day you notice the feeling rise and catch it. When you're tired, rushed or interrupted, it can be out before you've noticed it at all.",
      high: "You may go from calm to angry, hurt or excited in a moment. By the time you notice, you've already said it, sent it or walked out, and the thinking starts afterwards.",
    },
    body: "This isn't a side issue in ADHD. In one study of adults, more than half of those with ADHD reported emotional reactions stronger than almost everyone in the comparison group [surman]. A review of 22 studies suggests that trouble regulating emotions may be a core symptom of ADHD in adults [soler].",
    unseen: "Count the repairs. After a quick reaction come the apology, the awkward silence and the worry about what they think now. That part can take far longer than the reaction did.",
    stat: { value: '55%', text: 'of the 206 adults with ADHD in one study reported more severe emotional reactions than 95% of adults without it.', ref: 'surman' },
    lead: 'Here are four ways to win a few seconds:',
    tips: [
      'Choose one sentence now for later: “Give me a minute, I want to answer that properly.”',
      'Notice your own first sign, such as a hot face, a tight jaw or fast speech. Treat it as a signal to pause.',
      'Write the angry message in your notes app, where there is no send button.',
      'If you did snap, repair it early: “That came out sharper than I meant. It wasn’t about you.”',
    ],
    plan: 'If I feel my face get hot, then I say “give me a minute” and breathe out slowly before I answer.',
  },
  volume: {
    heading: 'How Big It Gets', name: 'Strong feelings',
    visual: 'A volume dial with ten levels. The higher your score, the further up it goes.',
    lines: { low: 'Your feelings mostly match the size of what happened.', moderate: 'Your feelings sometimes get bigger than you expect.', high: 'Your feelings often arrive at full volume.' },
    levels: {
      low: "Feelings come and go at a size you can usually work with. Big events still hit hard, as they do for everyone, but small ones tend to stay small.",
      moderate: "Some feelings turn out bigger than the moment seems to deserve. It may depend on how full your day already was, so the same comment can bounce off on Monday and floor you on Thursday.",
      high: "You may not have many small feelings. Joy, worry, anger and hurt can all arrive at full strength, and other people may only see the size, not the cause.",
    },
    body: "A review of 13 studies found that adults with ADHD reported much more difficulty regulating emotions than adults without it. Of all the parts it looked at, emotional ups and downs showed the clearest difference [beheshti]. Lack of sleep can add to this: across 154 studies, losing sleep reduced good moods and increased anxiety, even in healthy people [palmer].",
    unseen: "Strong feelings also give you enthusiasm, warmth and a sense of justice. If you've learned to turn everything down, you may have turned those down too.",
    stat: { value: '13 studies', text: 'with 2,535 people found that adults with ADHD had much more difficulty regulating emotions than those without.', ref: 'beheshti' },
    lead: 'Here are four ways to turn it down:',
    tips: [
      'Give the feeling a number from 1 to 10, then give the event a number. Notice the gap without judging it.',
      'Name it exactly: “disappointed” or “embarrassed” tells you more than “bad”.',
      'Check the basics first. Are you hungry, tired, in pain, or somewhere too loud?',
      'Leave the room before the peak, not after it. Tell people you’ll be back in ten minutes.',
    ],
    plan: 'If a feeling goes above 7 out of 10, then I leave the room for ten minutes before I decide anything.',
  },
  settle: {
    heading: 'How Long It Stays', name: 'Slow recovery',
    visual: 'The way back down after a peak. The higher your score, the longer it takes to reach the ground.',
    lines: { low: 'You usually find your way back fairly quickly.', moderate: 'Some feelings stay longer than you would like.', high: 'Feelings often stay long after the moment has passed.' },
    levels: {
      low: "You get upset and then, most of the time, you get over it. A bad moment tends to stay a moment and doesn't take the whole day with it.",
      moderate: "Often you recover well, but some things stick. You might be back at work and still half in the argument, or fall asleep fine and wake up thinking about it.",
      high: "The event may take a minute and the feeling a whole day. Others have moved on and may wonder why you haven't, which can add shame to what you already feel.",
    },
    body: "Letting go is something people do, and some ways work better than others. A review of 306 experimental comparisons found that seeing the situation differently, or from someone else's view, helped with difficult emotions. Trying not to feel or not to think about it didn't help [webb]. Adults with ADHD tend to use the less helpful strategies more often [soler].",
    unseen: "Add up the hours. If a difficult call at ten still fills your head at four, it has cost you a working day, and nobody else knows that.",
    stat: { value: '306 comparisons', text: 'show that how you handle a feeling matters: looking at the situation differently helped, and pushing the feeling away did not.', ref: 'webb' },
    lead: 'Here are four ways to come back sooner:',
    tips: [
      'Move your body for ten minutes, before you try to think it through.',
      'Ask: “How would someone who likes both of us describe what happened?”',
      'Write it down once, from start to end. Then close the page.',
      'Mark the end of it: wash your face, change your clothes, go outside.',
    ],
    plan: 'If I am still thinking about it an hour later, then I walk for ten minutes and describe it as a kind friend would.',
  },
  personal: {
    heading: 'Taking Things Personally', name: 'Fear of rejection',
    visual: 'The small block is the comment. The large one is how big it can feel. The higher your score, the larger it gets.',
    lines: { low: 'You rarely take neutral things as rejection.', moderate: 'You sometimes hear rejection where none was meant.', high: 'You often hear rejection, even in small signs.' },
    levels: {
      low: "A short reply is usually just a short reply to you. Real criticism can still hurt, but you don't spend much time looking for it.",
      moderate: "With people you trust, you're mostly at ease. With a new manager, a new friend or an unclear message, you may start to read between the lines.",
      high: "You may be watching for signs that someone is annoyed, bored or about to leave. A pause, a full stop or a changed tone can be enough to set it off, and it can feel completely certain.",
    },
    body: "You may have good reasons to be on guard. In a study of 162 people with ADHD or strong ADHD traits, many described being criticised for things linked to inattention, and said it had hurt their sense of worth [beatoncrit]. Some people call the intense version “rejection sensitive dysphoria”. It isn't an official diagnosis, and research on it is still at an early stage [rowney].",
    unseen: "Look at what you no longer do: the job you didn't apply for, the message you didn't send, the idea you kept to yourself. Protecting yourself from rejection can quietly make your life smaller.",
    stat: { value: '162 people', text: 'with ADHD or strong traits wrote about criticism. Feeling understood by others made a difference to whether they felt criticised at all.', ref: 'beatoncrit' },
    lead: 'Here are four ways to check the story:',
    tips: [
      'Write down what was actually said, word for word. Then write what you heard.',
      'Find two other explanations before you act on the first one.',
      'Ask people you trust to be plain with you: “Are we okay?” is a fair question.',
      'Before you ask for feedback, say what you need: “Tell me one thing to keep and one to change.”',
    ],
    plan: 'If a short message makes my stomach drop, then I think of two harmless reasons for it before I reply.',
  },
  critic: {
    heading: 'Your Inner Critic', name: 'Harsh self-talk',
    visual: 'What you carry on top of the day itself. The higher your score, the higher the pile.',
    lines: { low: 'You are mostly fair to yourself.', moderate: 'You are harder on yourself than on other people.', high: 'Your inner critic is loud and hard to argue with.' },
    levels: {
      low: "You can make a mistake and still think of yourself as a decent, capable person. That's a real protection, and not everyone has it.",
      moderate: "You can be kind to yourself about some things and ruthless about others. Often it's the things you've struggled with for years, such as being late or untidy, that get the harsh voice.",
      high: "A small slip can turn into a verdict on your whole character. You may believe that voice keeps you going. It may also be the reason you're exhausted.",
    },
    body: "In a study of 543 adults with ADHD and 313 without, lower self-compassion helped explain why those with ADHD had poorer mental health [beaton]. Being kinder to yourself doesn't mean caring less. In four experiments, people who were encouraged to treat a mistake with compassion were more motivated to improve, and studied longer after failing a test [breines].",
    unseen: "Harsh self-talk makes tasks heavier. If opening an email also means facing your own insults, it makes sense that you put off opening it.",
    stat: { value: '4 experiments', text: 'found that self-compassion after a mistake made people more motivated to improve, not less.', ref: 'breines' },
    lead: 'Here are four ways to answer back:',
    tips: [
      'Swap “I am” for “I did”: “I forgot the form”, not “I’m useless”.',
      'Use your own name and the tone you’d use with a friend.',
      'At the end of the day, write down one thing you did even though it was hard.',
      'When someone praises you, say “thank you” and nothing else.',
    ],
    plan: 'If I call myself lazy or useless, then I say what happened in one plain sentence, as I would to a friend.',
  },
};

export const HIDDEN = {
  heading: 'What You Hold In',
  lines: { low: 'You hold in only a little.', moderate: 'You hold in more than most people notice.', high: 'You hold in a great deal, and few people see it.' },
  levels: {
    low: "What you show and what you feel seem to be fairly close together. You can probably let people know when something is wrong, at least with those you trust.",
    moderate: "In some places you keep a calm face and deal with the rest later. That can be useful at work. It gets costly when there's no place left where you can put it down.",
    high: "People may describe you as calm, easy-going or strong, and have no idea what a normal day takes. If you collapse at home, go quiet for days or numb yourself in the evening, this may be where it comes from.",
  },
  body: "In an experiment, hiding emotions during a difficult conversation made communication worse and raised blood pressure, both in the people hiding them and in the people they were talking to [butler]. A small study of students with ADHD found that masking the pain of rejection often ended in withdrawal and loneliness [rowney].",
  unseen: "You don't have to show everything to everyone. One person who knows the real version is already a big change.",
  lead: 'Here are three ways to let some of it out safely:',
  tips: [
    'Agree on a code with someone close, such as a number from 1 to 10, for when you can’t explain.',
    'Plan twenty minutes alone between work and home, even if it’s only in the car or on a bench.',
    'Notice what you reach for when you want a feeling to stop. Say the feeling out loud first, then decide.',
  ],
};

export const AREAS = {
  feedback: { name: 'Feedback and criticism', text: 'Comments on what you did can quickly feel like comments on who you are.' },
  people: { name: 'People close to you', text: 'The more someone matters to you, the more a look, a silence or a sharp word can weigh.' },
  mistakes: { name: 'Your own mistakes', text: 'Things going wrong may set off two feelings: one about the problem, and one about yourself.' },
  pressure: { name: 'Pressure and overload', text: 'Interruptions, noise and long lists fill you up, so the next small thing is the one that spills over.' },
  change: { name: 'Waiting and changed plans', text: "When a plan moves or an answer doesn't come, your mind stays with the thing that's missing." },
};

export const SOURCES = {
  surman: { cite: 'Surman CB, et al. (2013). Understanding deficient emotional self-regulation in adults with attention deficit hyperactivity disorder: a controlled study. Attention Deficit and Hyperactivity Disorders, 5(3), 273–281.', url: 'https://pubmed.ncbi.nlm.nih.gov/23413201/' },
  soler: { cite: 'Soler-Gutiérrez AM, Pérez-González JC, Mayas J (2023). Evidence of emotion dysregulation as a core symptom of adult ADHD: a systematic review. PLoS One, 18(1), e0280131.', url: 'https://pubmed.ncbi.nlm.nih.gov/36608036/' },
  beheshti: { cite: 'Beheshti A, Chavanon ML, Christiansen H (2020). Emotion dysregulation in adults with attention deficit hyperactivity disorder: a meta-analysis. BMC Psychiatry, 20, 120.', url: 'https://pubmed.ncbi.nlm.nih.gov/32164655/' },
  palmer: { cite: 'Palmer CA, et al. (2024). Sleep loss and emotion: a systematic review and meta-analysis of over 50 years of experimental research. Psychological Bulletin, 150(4), 440–463.', url: 'https://pubmed.ncbi.nlm.nih.gov/38127505/' },
  webb: { cite: 'Webb TL, Miles E, Sheeran P (2012). Dealing with feeling: a meta-analysis of the effectiveness of strategies derived from the process model of emotion regulation. Psychological Bulletin, 138(4), 775–808.', url: 'https://pubmed.ncbi.nlm.nih.gov/22582737/' },
  beatoncrit: { cite: 'Beaton DM, Sirois F, Milne E (2022). Experiences of criticism in adults with ADHD: a qualitative study. PLoS One, 17(2), e0263366.', url: 'https://pubmed.ncbi.nlm.nih.gov/35180241/' },
  rowney: { cite: 'Rowney-Smith A, et al. (2026). The lived experience of rejection sensitivity in ADHD: a qualitative exploration. PLoS One, 21(1), e0314669.', url: 'https://pubmed.ncbi.nlm.nih.gov/41564005/' },
  beaton: { cite: 'Beaton DM, Sirois F, Milne E (2022). The role of self-compassion in the mental health of adults with ADHD. Journal of Clinical Psychology, 78(12), 2497–2512.', url: 'https://pubmed.ncbi.nlm.nih.gov/35334113/' },
  breines: { cite: 'Breines JG, Chen S (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.', url: 'https://pubmed.ncbi.nlm.nih.gov/22645164/' },
  butler: { cite: 'Butler EA, et al. (2003). The social consequences of expressive suppression. Emotion, 3(1), 48–67.', url: 'https://pubmed.ncbi.nlm.nih.gov/12899316/' },
  lieberman: { cite: 'Lieberman MD, et al. (2007). Putting feelings into words: affect labeling disrupts amygdala activity in response to affective stimuli. Psychological Science, 18(5), 421–428.', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
  fincham: { cite: 'Fincham GW, et al. (2023). Effect of breathwork on stress and mental health: a meta-analysis of randomised-controlled trials. Scientific Reports, 13, 432.', url: 'https://pubmed.ncbi.nlm.nih.gov/36624160/' },
  halmoy: { cite: 'Halmøy A, et al. (2022). Dialectical behavioral therapy-based group treatment versus treatment as usual for adults with attention-deficit hyperactivity disorder: a multicenter randomized controlled trial. BMC Psychiatry, 22, 738.', url: 'https://pubmed.ncbi.nlm.nih.gov/36443712/' },
};
