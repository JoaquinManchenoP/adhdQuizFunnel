/* Emotional Regulation Check: statements, copy, sources. Same shape as
   data-executive.js, see its header. `area` here is what sets a feeling off.
   `called` is something people often hear, shown as a quote on the cards.
   Figures checked against the papers' PubMed abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  spark: [
    { area: 'change', text: 'A sudden change of plan can annoy you before you have had time to think.',
      called: 'You could be more flexible.', insight: 'You may be perfectly able to adapt. But you’d already pictured the day one way, and the irritation comes before you can picture it another.' },
    { area: 'pressure', text: "When someone interrupts you while you’re busy, you snap before you can stop yourself.",
      called: 'You have such a short fuse.', insight: 'Getting back into a task can cost you a lot. You snap because you lost your place, and the person who spoke gets the blame.' },
    { area: 'people', reverse: true, text: 'In a disagreement, you can usually pause before you answer.',
      called: 'You always have to react.', insight: 'You may only get a very short pause. Keep a sentence ready to make it longer, such as “let me think for a second”.' },
    { area: 'mistakes', text: 'When something small goes wrong, such as a website that freezes, you lose patience within minutes.',
      called: "It’s only a website.", insight: 'The website was probably the tenth annoying thing today, and the other nine had used up your patience.' },
  ],
  volume: [
    { area: 'people', text: 'Small things people say or do can upset you far more than you would expect.',
      called: "You’re overreacting.", insight: 'A small remark can really hurt, even if the person didn’t mean much by it.' },
    { area: 'pressure', text: 'When too much happens at once, you go from coping to overwhelmed very quickly.',
      called: "You can’t handle pressure.", insight: 'You may handle a great deal, right up to the moment you can’t. It helps to learn your early signs, such as going quiet or getting short with people.' },
    { area: 'change', text: 'Waiting for news or a reply can take over your whole mind.',
      called: 'Just stop thinking about it.', insight: 'An open question is hard to put down. Giving it a time, such as “I’ll check at four”, often works better than trying not to think about it.' },
    { area: 'feedback', reverse: true, text: 'You can hear that your work needs changes without feeling awful about it.',
      called: "You can’t take criticism.", insight: 'You may take it very well a day later. In the first minute you hear “this is bad”, even if they said “change this part”.' },
  ],
  settle: [
    { area: 'people', text: 'After an argument, it takes you hours or longer to feel like yourself again.',
      called: 'Are you still upset about that?', insight: 'The argument may be over while your heart is still racing. Some people take longer to settle. It doesn’t mean you’re holding a grudge.' },
    { area: 'feedback', text: 'One negative comment can stay with you for days.',
      called: 'You need thicker skin.', insight: 'You can’t grow thicker skin on demand. You can notice when you’re replaying the comment, and what you add to it each time.' },
    { area: 'mistakes', reverse: true, text: 'When a morning goes badly, you can usually still have a good afternoon.',
      called: 'You let things ruin your day.', insight: 'A bad start colours what comes after when there’s no clear break. A walk, a shower or a change of room can be one.' },
    { area: 'change', text: "When something you looked forward to is cancelled, the rest of the day feels ruined.",
      called: "It’s not the end of the world.", insight: 'You’d been looking forward to it, and that was where your energy came from. Now you’re disappointed, and the afternoon is empty.' },
  ],
  personal: [
    { area: 'people', text: 'If someone sends you a very short reply, you wonder what you did wrong.',
      called: 'You read too much into things.', insight: 'When there isn’t much to go on, your mind may pick the most painful reason. “They’re busy” fits a short reply just as well.' },
    { area: 'feedback', text: 'You replay conversations, looking for signs that someone was annoyed with you.',
      called: 'Nobody else is thinking about it.', insight: 'They probably aren’t. But if you’ve been corrected a lot, checking for trouble can become a habit.' },
    { area: 'feedback', text: "You avoid asking for feedback because you’re afraid of what you’ll hear.",
      called: "You don’t seem to care what we think.", insight: 'You may care so much that you stay away. That’s easier today, but it leaves you guessing for weeks.' },
    { area: 'people', reverse: true, text: 'When a friend is quiet, you usually assume it has nothing to do with you.',
      called: "Not everything is about you.", insight: 'That can sting, because you weren’t being self-centred. You were worried. Asking “are you all right?” will tell you more than guessing.' },
  ],
  critic: [
    { area: 'mistakes', text: "After a small mistake, you say things to yourself that you’d never say to a friend.",
      called: "You’re too hard on yourself.", insight: 'It can feel as if being harsh keeps you on track. In fact, people tend to try harder after a kind response to a mistake.' },
    { area: 'pressure', text: 'An unfinished to-do list makes you feel like a failure, not just busy.',
      called: 'Just do what you can.', insight: 'Your list may have turned into a score of how well you’re doing as a person. It was probably too long to begin with.' },
    { area: 'mistakes', text: 'You still cringe about mistakes you made years ago.',
      called: 'That was ages ago.', insight: 'Old mistakes tend to come back when something today feels the same. Remembering one doesn’t make it true about you now.' },
    { area: 'feedback', text: "When someone praises you, you think of reasons why it isn’t true.",
      called: 'Why can’t you take a compliment?', insight: 'Praise is easy to wave away when it doesn’t match what you believe about yourself. Try saying “thank you” and stopping there.' },
  ],
  hidden: [
    { area: 'people', text: "You say “I’m fine” when you aren’t, because explaining feels harder.",
      called: "You should have said something.", insight: 'Explaining a feeling while you’re having it takes energy you may not have. “I’m not fine, and I can’t talk about it yet” is enough.' },
    { area: 'pressure', text: 'You hold it together all day, then fall apart when you get home.',
      called: "But you seemed fine at work.", insight: 'You were working hard to seem fine. Then you get home, and the people you trust most see what’s left.' },
    { area: 'change', text: 'You turn down plans because you worry about how you might feel or react.',
      called: 'You never want to come out.', insight: 'You may want to come very much. When you stay away you miss the bad evenings, and the good ones too.' },
    { area: 'pressure', text: 'You use food, shopping, your phone or a drink to get away from a feeling.',
      called: 'You have no self-control.', insight: 'Food, shopping or your phone can take a feeling away for a few minutes, so it makes sense that you reach for them. Next time, try to name the feeling first.' },
  ],
});

export const SKILL_ORDER = ['spark', 'volume', 'settle', 'personal', 'critic'];
export const SKILLS = {
  spark: {
    heading: 'How Fast It Starts', name: 'How fast your feelings start',
    visual: 'How many steps it takes to get from calm to upset.',
    lines: { low: 'You usually have time to choose your reaction.', moderate: "You sometimes react before you’ve had time to think.", high: 'You often react before you can choose to.' },
    levels: {
      low: "There’s usually a gap between what happens and what you do about it. You still get irritated, but you can often feel it coming.",
      moderate: "On a good day you notice the feeling and catch it. When you’re tired, rushed or interrupted, it’s out before you’ve noticed it at all.",
      high: "You can go from calm to angry, hurt or excited in a moment. By the time you notice, you’ve already said it, sent it or walked out.",
    },
    body: 'If you have ADHD, quick reactions may be part of it. Trouble regulating emotions may be a core symptom in adults [soler].',
    unseen: 'The reaction takes seconds. The apology, the awkward silence and wondering what they think of you now can take the rest of the day.',
    tips: [
      "Choose a sentence now, while you’re calm: “Give me a minute, I want to answer that properly.”",
      "Find out what happens in your body first, such as a hot face, a tight jaw or talking fast. That’s your cue to pause.",
      "Write the angry message in your notes app, where there’s no send button.",
      "If you did snap, say so soon: “That came out sharper than I meant. It wasn’t about you.”",
    ],
    plan: 'If I feel my face get hot, then I say “give me a minute” and breathe out slowly before I answer.',
  },
  volume: {
    heading: 'How Big It Gets', name: 'How big your feelings get',
    visual: 'The more bars are filled, the bigger your feelings tend to get.',
    lines: { low: 'Your feelings mostly match the size of what happened.', moderate: 'Your feelings sometimes get bigger than you expect.', high: 'Your feelings often hit at full volume.' },
    levels: {
      low: 'You can usually handle the size of your feelings. Big events still hit hard, as they do for everyone, but small ones tend to stay small.',
      moderate: 'Some feelings turn out bigger than the moment seems to deserve. It may depend on how full your day already was. The same comment can bounce off you on Monday and floor you on Thursday.',
      high: 'You may not have many small feelings. Joy, worry, anger and hurt can all hit at full strength, and other people see how upset you are without knowing why.',
    },
    body: 'Adults with ADHD report much more difficulty with regulating their emotions than other adults. The clearest difference is in how much their feelings go up and down [beheshti].',
    unseen: "Strong feelings can also make you enthusiastic, warm and quick to stand up for people. If you’ve learned to turn everything down, you may have turned that down too.",
    stat: { value: 'Check your sleep', text: 'Losing sleep dulls good moods and makes anxiety worse, even in healthy people.', ref: 'palmer' },
    tips: [
      "Give the feeling a number from 1 to 10, then give what happened a number. If they’re far apart, wait before you act.",
      'Find the exact word. “Disappointed” or “embarrassed” tells you more than “bad”.',
      'Check the basics first. Are you hungry, tired, in pain or somewhere too loud?',
      "Leave the room while you still can, and tell people you’ll be back in ten minutes.",
    ],
    plan: 'If a feeling goes above 7 out of 10, then I leave the room for ten minutes before I decide anything.',
  },
  settle: {
    heading: 'How Long It Stays', name: 'How long your feelings stay',
    visual: 'How long it takes to get back to level ground.',
    lines: { low: 'You usually get over things fairly quickly.', moderate: 'Some feelings stay longer than you would like.', high: "Feelings often stay with you long after it’s over." },
    levels: {
      low: "You get upset and then, most of the time, you get over it. One bad moment doesn’t tend to take the whole day with it.",
      moderate: 'Often you recover well, but some things stick. You might be back at work and still half in the argument, or fall asleep fine and wake up thinking about it.',
      high: "Something can be over in a minute and stay with you all day. Other people have moved on and may wonder why you haven’t, and you may feel ashamed on top of it.",
    },
    body: "Some ways of handling a feeling help more than others [webb]. Adults with ADHD tend to use the less helpful ways more often [soler]. You’ll find what helps further down.",
    unseen: "Add up the hours. If a difficult call at ten is still in your head at four, you’ve lost most of a working day, and nobody else knows.",
    tips: [
      'Move for ten minutes before you try to think it through.',
      'Ask yourself, “How would someone who likes us both describe what happened?”',
      'Write it down once, from start to finish, then close the notebook.',
      'Do something that marks the end, such as washing your face or changing your clothes.',
    ],
    plan: 'If I am still thinking about it an hour later, then I walk for ten minutes and describe it as a kind friend would.',
  },
  personal: {
    heading: 'Taking Things Personally', name: 'Taking things personally',
    visual: 'What they said, and what you heard.',
    lines: { low: 'You rarely take neutral things as rejection.', moderate: 'You sometimes hear rejection that nobody meant.', high: 'You often hear rejection, even in small things.' },
    levels: {
      low: "To you, a short reply is usually just a short reply. Real criticism can still hurt, but you don’t go looking for it.",
      moderate: "With people you trust, you’re mostly at ease. With a new manager, a new friend or an unclear message, you may start reading between the lines.",
      high: 'You may be watching for signs that someone is annoyed, bored or about to leave. A pause, a full stop or a different tone can set it off, and at that moment you feel completely sure.',
    },
    body: "People who are on guard often have good reasons. Many people with ADHD or strong ADHD traits describe being criticised for things linked to inattention, and say it hurt their sense of worth [beatoncrit]. Some people call the intense version “rejection sensitive dysphoria”. It isn’t an official diagnosis, and research on it is only just beginning [rowney].",
    unseen: "Think about what you’ve stopped doing, such as the job you didn’t apply for or the idea you kept to yourself. Holding back feels safer, but you miss out on those things.",
    stat: { value: 'Feeling understood', text: 'made a difference to whether people with ADHD felt criticised at all. Tell someone you trust which comments hurt.', ref: 'beatoncrit' },
    tips: [
      'Write down exactly what they said. Underneath, write what you heard.',
      'Think of two other explanations before you act on the first one.',
      "Ask someone you trust, “Are we okay?” It’s a fair question.",
      'When you ask for feedback, say what you need: “Tell me one thing to keep and one to change.”',
    ],
    plan: 'If a short message makes my stomach drop, then I think of two harmless reasons for it before I reply.',
  },
  critic: {
    heading: 'Your Inner Critic', name: 'Your inner critic',
    visual: "What you’re carrying on top of the day itself.",
    lines: { low: "You’re mostly fair to yourself.", moderate: "You’re harder on yourself than on other people.", high: 'Your inner critic is loud and hard to argue with.' },
    levels: {
      low: 'You can make a mistake and still think of yourself as a decent, capable person. Not everyone can.',
      moderate: "You can be kind to yourself about some things and ruthless about others. It’s often the things you’ve struggled with for years, such as being late or untidy.",
      high: "One small slip can feel like proof of everything that’s wrong with you. You may believe that voice keeps you going. It may also be why you’re exhausted.",
    },
    body: 'Adults with ADHD tend to be less kind to themselves, and that helps to explain why their mental health is often poorer [beaton]. Being kinder to yourself doesn’t have to mean trying less.',
    unseen: 'If opening an email also means facing your own insults, it makes sense that you keep putting it off.',
    stat: { value: 'They tried harder', text: 'People who were encouraged to be kind to themselves about a mistake were more motivated to improve, and studied longer after failing a test.', ref: 'breines' },
    tips: [
      'Say what you did, and leave it there. “I forgot the form” is enough. You can skip “I’m useless”.',
      "Talk to yourself by name, in the tone you’d use with a friend.",
      'Each evening, write down one thing you did even though it was hard.',
      'When someone praises you, say “thank you” and stop there.',
    ],
    plan: 'If I call myself lazy or useless, then I say what happened in one plain sentence, as I would to a friend.',
  },
};

export const HIDDEN = {
  heading: 'What You Hold In',
  lines: { low: 'You only hold in a little.', moderate: 'You hold in more than most people notice.', high: 'You hold in a lot, and few people see it.' },
  levels: {
    low: 'What you show and what you feel seem fairly close. You can probably tell people when something is wrong, at least the ones you trust.',
    moderate: "In some places you keep a calm face and deal with the rest later. That can be useful at work. It gets hard when there’s nowhere left to let it out.",
    high: 'People may call you calm, easy-going or strong, and have no idea what a normal day takes. If you collapse at home, go quiet for days or numb yourself in the evening, this may be why.',
  },
  body: "Hiding your feelings in a difficult conversation makes it harder to communicate, and it raises blood pressure in both of you [butler]. In one small group of students with ADHD, hiding the pain of rejection often ended in withdrawing and feeling lonely [rowney].",
  unseen: "You don’t have to show everything to everyone. Start with one person.",
  tips: [
    "Agree on a code with someone close, such as a number from 1 to 10, for when you can’t explain.",
    "Plan twenty minutes alone between work and home, even if it’s only in the car or on a bench.",
    'Notice what you reach for when you want a feeling to stop. Say the feeling out loud first, then decide.',
  ],
};

export const AREAS = {
  feedback: { name: 'Feedback and criticism', text: 'A comment on something you did can quickly feel like a comment on you.' },
  people: { name: 'People close to you', text: 'The more someone matters to you, the more a look or a silence can hurt.' },
  mistakes: { name: 'Your own mistakes', text: 'When something goes wrong, you may be upset about the problem first and then about yourself.' },
  pressure: { name: 'Pressure and overload', text: 'Interruptions, noise and long lists fill you up, and then the next small thing is too much.' },
  change: { name: 'Waiting and changed plans', text: "When a plan moves or an answer doesn’t come, you may not be able to think about anything else." },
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
