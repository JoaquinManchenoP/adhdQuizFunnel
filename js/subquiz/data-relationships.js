/* Relationship Check: statements, copy, sources. Same shape as data-executive.js,
   see its header. `area` here is who feels it. On the cards `called` is
   what the other person may see and `insight` is what may be going on.
   `message` is a ready-to-send text for the last section.
   Figures checked against the papers' PubMed abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  listen: [
    { area: 'partner', text: 'Your partner, or someone close to you, has told you that you don’t listen.',
      called: '“You never listen to me.”', insight: 'You may have been trying hard and still lost the middle. Saying “sorry, I lost you, can you go back a bit?” goes down better than nodding.' },
    { area: 'colleagues', text: 'In meetings or group chats at work, you lose track and hope nobody asks you anything.',
      called: '“They seem bored by this.”', insight: 'It’s hard to follow several voices at once. You may look away or doodle because it helps you keep up, but to others it can look like boredom.' },
    { area: 'new', reverse: true, text: 'When you meet someone new, you can usually remember what they told you about themselves.',
      called: '“They forgot everything I said.”', insight: 'Meeting someone means reading a face, finding words and remembering facts all at once. The facts often get lost. Write two of them in your phone afterwards.' },
    { area: 'family', text: 'You pick up your phone or start something else while a family member is talking to you.',
      called: '“The phone matters more than me.”', insight: 'You may pick it up before you’ve decided anything. If the phone is in another room, you can’t.' },
  ],
  contact: [
    { area: 'friends', text: 'You read a message, plan to answer later, and then forget for days.',
      called: '“I’ve been ignored.”', insight: 'You probably answered in your head and ticked it off. After a week it feels as if it needs an apology, so it waits even longer.' },
    { area: 'friends', text: 'Good friendships have faded because you didn’t get back in touch.',
      called: '“I guess we’re not close any more.”', insight: 'You may feel just as close after a year of silence. They can’t know that unless you tell them.' },
    { area: 'family', reverse: true, text: 'You keep in touch with your family without needing reminders.',
      called: '“You only call when you need something.”', insight: 'People you don’t see can slip out of your mind, even people you love. Set a reminder. It’s still you who’s calling.' },
    { area: 'new', text: 'You meet people you like, then never follow up.',
      called: '“They weren’t that interested.”', insight: 'You were interested on the day. Writing later means getting started all over again, without the buzz of being in the same room.' },
  ],
  promises: [
    { area: 'partner', text: 'You agree to do something for someone at home, then forget until they ask again.',
      called: '“I have to ask for everything twice.”', insight: 'You meant the yes, but it stayed in your head. Write it down while they’re still talking.' },
    { area: 'friends', text: 'You’ve cancelled on friends at the last minute, or turned up late, more often than you’d like.',
      called: '“I’m not a priority.”', insight: 'When you said yes, you expected to have more energy than you did on the day. If you say yes less often, it’s easier to turn up.' },
    { area: 'family', text: 'You forget birthdays or important dates, even of people you love.',
      called: '“You forgot about me.”', insight: 'The date slipped, and it still hurt them. Set the reminder a week early, so there’s time to get a card.' },
    { area: 'colleagues', reverse: true, text: 'When you tell a colleague you’ll do something, it usually gets done on time.',
      called: '“I can’t rely on them.”', insight: 'If something is going to be late, say so early. “This will be Thursday instead of Tuesday” goes down better than an apology afterwards.' },
  ],
  load: [
    { area: 'partner', text: 'Someone else usually notices what needs doing at home before you do.',
      called: '“Am I the only one who sees this?”', insight: 'You may honestly not see it. Noticing is a job too, and the person who does it often gets tired of doing it alone.' },
    { area: 'partner', text: 'The person you live with has to remind you of so many things that they can feel like your parent.',
      called: '“I feel like their parent.”', insight: 'Neither of you chose this. A phone alarm or a shared list can do the reminding, so they don’t have to.' },
    { area: 'family', reverse: true, text: 'You do your share of the planning for family events, trips or visits.',
      called: '“It’s always left to me.”', insight: 'Planning has a lot of small steps and no clear start. Take one whole piece, such as the food or the tickets, and see it through.' },
    { area: 'colleagues', text: 'Other people at work quietly pick up small tasks that you miss.',
      called: '“I’m covering for them again.”', insight: 'Small, dull tasks are the ones that slip, and people may not mention it. You could ask, “What have you been picking up for me?”' },
  ],
  conflict: [
    { area: 'partner', text: 'You put off difficult conversations until they turn into bigger problems.',
      called: '“Nothing I say gets through.”', insight: 'You may put off difficult talks to keep the peace. To them, the silence can feel like an answer.' },
    { area: 'friends', text: 'When someone points out a problem, you defend yourself before they have finished.',
      called: '“You always have an excuse.”', insight: 'If you’ve been blamed a lot, you may start explaining yourself without meaning to. Try “tell me more” first. You can explain afterwards.' },
    { area: 'colleagues', text: 'You say yes to people at work, then feel resentful or overwhelmed.',
      called: '“They said it was fine.”', insight: 'You said yes so easily that they couldn’t tell what it would cost you. “Let me check and tell you this afternoon” gives you time to find out.' },
    { area: 'new', reverse: true, text: 'When you’re not sure what someone means, you feel able to just ask.',
      called: '“They went a bit cold.”', insight: 'You may have been guessing what they meant, and stepped back just in case. Most people would rather be asked.' },
  ],
  hidden: [
    { area: 'friends', text: 'You say sorry so often that it has become a habit.',
      called: '“Why are you apologising?”', insight: 'You may be saying sorry for things nobody else remembers. Where you can, say “thank you for waiting” in place of “sorry I’m late”.' },
    { area: 'partner', text: 'You make up for forgotten things with big gestures, gifts or extra favours.',
      called: '“I only wanted the small thing.”', insight: 'You mean the big gesture, and it costs you a lot. People often feel safer with something small that happens every time.' },
    { area: 'new', text: 'You act like a more organised or easy-going version of yourself around new people.',
      called: '“You were different when we met.”', insight: 'It takes a lot of energy to be that version of you, and you can’t do it for ever. If you show a bit of the real one early, nobody gets a surprise later.' },
    { area: 'family', text: 'You hide your struggles from your family because you don’t want advice or worry.',
      called: '“You never tell us anything.”', insight: 'You may be protecting them, or yourself. You can set the terms: “I want to tell you something, and I don’t need you to fix it.”' },
  ],
});

export const SKILL_ORDER = ['listen', 'contact', 'promises', 'load', 'conflict'];
export const SKILLS = {
  listen: {
    heading: 'Listening', name: 'listening',
    visual: 'What they said, and how much of it reached you.',
    lines: { low: 'People usually get your full attention.', moderate: 'Your attention comes and goes while people talk.', high: 'You often lose track while people are talking.' },
    levels: {
      low: "You can usually stay with someone while they talk. When your mind wanders, you tend to notice and come back before you’ve missed much.",
      moderate: "It may depend on the subject, the room and how tired you are. One evening you hear every word. The next, you’re nodding with no idea what you’ve just agreed to.",
      high: 'Someone you care about is talking, and halfway through you realise you’ve stopped following. Then you have to pretend or ask again, and both feel bad.',
    },
    body: "This is closely linked to ADHD. People with more ADHD symptoms have more of the kind of mind-wandering that gets in the way, partly because they notice it less while it’s happening [franklin].",
    unseen: "If you nod through something important, they’ll believe you know it. Weeks later it comes back as “but I told you”.",
    stat: { value: 'Noticing helps', text: 'Catching the moment your mind wanders may soften some of the effects. You can practise that.', ref: 'franklin' },
    tips: [
      'Talk while you walk, cook or fold the washing, if keeping your body busy helps you listen.',
      'Leave your phone in another room.',
      'Say it as soon as you notice: “I lost you for a second. Can you say that last bit again?”',
      'When it matters, ask for a better time: “I want to hear this properly. Can we do it at eight?”',
    ],
    message: "My mind sometimes wanders when you’re talking, and I know how that looks. I do want to hear it. If you see it happen, touch my arm and I’ll come back.",
  },
  contact: {
    heading: 'Staying in Touch', name: 'staying in touch',
    visual: 'Letters you meant to send.',
    lines: { low: 'You stay in touch without much trouble.', moderate: 'You stay in touch with some people and lose track of others.', high: 'People you care about may not know you still think of them.' },
    levels: {
      low: 'You answer messages, and people hear from you. You may have a slow week, but it rarely turns into a slow year.',
      moderate: "You’re fine with the people you see often. With an old friend or a cousin abroad, “I’ll write tomorrow” can turn into “it’s been too long to write now”.",
      high: 'You may think of people often and hardly ever tell them. The longer it goes on, the more a simple hello seems to need an explanation.',
    },
    body: 'In everyday life, adults with ADHD get round to fewer of the things they had planned than other adults do [altgassen]. A reply you meant to send is one of those things. If you think a message is too late now, send it anyway.',
    unseen: "You can end up lonely without ever having an argument. The invitations get fewer, because people assume you’re busy or not interested.",
    stat: { value: "More welcome than you think", text: "People underestimate how much others like hearing from them. A surprise message means even more.", ref: 'liu' },
    tips: [
      'Answer straight away with one line: “Saw this, will write properly tomorrow.”',
      'Skip the apology for being late. Start with something you remember about them.',
      "Send a voice note while you walk, so you don’t have to find the perfect words.",
      'Tie it to something you do anyway, such as calling your brother while you hang up the washing.',
    ],
    message: 'I was thinking about you and wanted to say hello. How are you? No rush to answer.',
  },
  promises: {
    heading: 'Keeping Your Word', name: 'keeping your word',
    visual: 'A month of small promises. The empty circles are the ones that slipped.',
    lines: { low: 'People can usually count on what you say.', moderate: 'You keep most of your promises, and some slip.', high: 'You mean your promises, but too many of them slip.' },
    levels: {
      low: "When you say you’ll do something, it usually happens. People have probably noticed, even if they’ve never said so.",
      moderate: "The big promises are usually safe. It’s the small ones that slip, such as the parcel or “I’ll be there at six”, and people remember those.",
      high: 'You may be known as generous and unreliable at the same time. You say yes because you want to, and forget because nothing reminded you. You feel guilty, and they stop believing the next yes.',
    },
    body: 'Remembering to do something at the right moment is a kind of memory, and adults with ADHD have more trouble with it in daily life than other adults [altgassen]. Couples where one partner has ADHD also report more conflict than other couples [oncu]. Forgetting says very little about how much you care, but the other person may not know that.',
    unseen: 'People may have stopped asking you. That can feel peaceful, but they may have started to manage without you.',
    tips: [
      "Buy time before you say yes: “I’d like to. I’ll tell you tonight.”",
      "Write it down in front of them. You won’t lose it, and they can see that you’re taking it seriously.",
      'Set birthday reminders a week early, with a note about what they like.',
      "If you can’t make it, say so before the deadline and give a new date.",
    ],
    message: "I said I’d do this and I haven’t yet. It’s in my calendar for Thursday at six. If that’s too late, tell me and we’ll find another way.",
  },
  load: {
    heading: 'Sharing the Work', name: 'sharing the work',
    visual: 'Everything that has to be remembered, and who remembers it.',
    lines: { low: 'You seem to share the work fairly evenly.', moderate: 'Someone else may be doing a bit more than you.', high: 'Someone close to you may be doing most of the remembering.' },
    levels: {
      low: "You notice what needs doing and do your part, or you’ve found a split that works. Ask the other person now and then whether they see it the same way.",
      moderate: "You help when you’re asked. But somebody has to notice, plan and remind you first, and that may be the same person every time.",
      high: 'You may do plenty and still leave someone else in charge of remembering it all. Over time that can turn a partner into a manager, and neither of you wants that.',
    },
    body: 'Women who live with a partner with ADHD describe how hard it is to be responsible for so much, and also how they learned to work as a team [zeides].',
    unseen: 'If reminders make you feel like a child, you may start to avoid the person who gives them. Then you see less of each other, when a list could have done the reminding.',
    stat: { value: 'You may judge it harder', text: 'Married adults with ADHD saw their marriage and family life more negatively than their husbands and wives did.', ref: 'eakin' },
    tips: [
      'Take over one whole job, such as the bins or the school emails, so nobody has to remind you.',
      "Sit down for 15 minutes once a week and ask, “What’s been on your mind that I haven’t seen?”",
      'Let a shared app or a list on the fridge do the reminding.',
      'If one chore always causes trouble, pay for it, make it simpler or stop doing it.',
    ],
    message: "I think you’ve been remembering a lot for both of us. I’d like to take one thing over completely. Which one would help you most?",
  },
  conflict: {
    heading: 'Difficult Conversations', name: 'difficult conversations',
    visual: 'Two people after a disagreement.',
    lines: { low: 'You can usually talk things through.', moderate: 'Some difficult conversations go well, and you avoid others.', high: 'Difficult conversations often end in silence or a bigger argument.' },
    levels: {
      low: "You can hear something uncomfortable and stay in the conversation. It isn’t pleasant, but problems don’t tend to grow.",
      moderate: "You can do this with some people and on some days. When you feel accused or caught out, you may explain, joke or go quiet before you’ve heard everything.",
      high: 'You may see a difficult talk coming and do everything to avoid it. When it does happen, it can feel like an attack, so you defend yourself, shut down or explode, and the problem is still there the next day.',
    },
    body: 'Your type of ADHD may make a difference. When young couples tried to solve a disagreement, the ones where a partner had combined-type ADHD were more negative with each other. Couples where a partner had inattentive ADHD behaved much like other couples [canu]. In students, trouble with strong feelings and hostile arguments helps to explain why more ADHD symptoms go with less happy relationships [bruner].',
    unseen: 'If nobody has brought anything up for months, one of you may have given up on getting an answer.',
    tips: [
      'Agree on a word for taking a break, and a time to come back: “Break. Back at nine.”',
      'Say back what you heard before you give your side.',
      "Write down your main point first, so you don’t lose it halfway.",
      'Stick to one topic, and write the others down for another day.',
    ],
    message: "I’ve been putting off talking about how we share things at home, because I want to get it right. Could we take 20 minutes for it on Saturday morning?",
    note: 'Name your own topic, so they don’t have to guess.',
  },
};

export const HIDDEN = {
  heading: 'The Extra Work You Do',
  lines: { low: "You don’t do much extra work to be liked.", moderate: 'You do some extra work that people may not see.', high: 'You do a lot of extra work to make up for things.' },
  levels: {
    low: "You seem to feel mostly fine as you are with the people around you. You don’t often use favours or apologies to keep them happy.",
    moderate: 'You relax with some people and put on a bit of a show for others. You may say sorry more than you need to, or go out of your way so that nobody has a reason to complain.',
    high: "You may believe you have to earn people’s patience. So you apologise, do too much and hide what’s hard. You may be worn out after a visit that looked easy to everyone else.",
  },
  body: "In group discussions, many young adults with ADHD described feeling different, and hiding their symptoms around people who don’t have it [ginapp23].",
  unseen: "It can feel lonely when the version of you that people love is the one that wears you out.",
  tips: [
    "Once a day, say “thank you” where you’d normally say “sorry”: “Thanks for waiting for me.”",
    'Pick one small thing you can do every time, such as a goodnight text, and skip the big gesture.',
    'Tell one person you trust: “This is harder for me than it looks.”',
  ],
};

export const AREAS = {
  partner: { name: 'Partner or home', text: 'The people you live with see the most of you, so forgotten and half-done things add up here.' },
  friends: { name: 'Friends', text: 'Friendships rarely have fixed dates, so someone has to remember to get in touch.' },
  family: { name: 'Family', text: 'One forgotten birthday can bring back a story your family has told about you for years.' },
  colleagues: { name: 'People at work', text: 'Colleagues rarely say when something bothers them. They may just stop relying on you.' },
  new: { name: 'New people', text: 'First meetings can go well, and then the message afterwards gets forgotten.' },
};

export const SOURCES = {
  franklin: { cite: 'Franklin MS, et al. (2017). Tracking distraction: the relationship between mind-wandering, meta-awareness, and ADHD symptomatology. Journal of Attention Disorders, 21(6), 475–486.', url: 'https://pubmed.ncbi.nlm.nih.gov/25085650/' },
  altgassen: { cite: 'Altgassen M, Scheres A, Edel MA (2019). Prospective memory (partially) mediates the link between ADHD symptoms and procrastination. Attention Deficit and Hyperactivity Disorders, 11(1), 59–71.', url: 'https://pubmed.ncbi.nlm.nih.gov/30927231/' },
  liu: { cite: 'Liu PJ, et al. (2023). The surprise of reaching out: appreciated more than we think. Journal of Personality and Social Psychology, 124(4), 754–771.', url: 'https://pubmed.ncbi.nlm.nih.gov/35816566/' },
  oncu: { cite: 'Kahveci Öncü B, Tutarel Kişlak Ş (2022). Marital adjustment and marital conflict in individuals diagnosed with ADHD and their spouses. Noro Psikiyatri Arsivi, 59(2), 127–132.', url: 'https://pubmed.ncbi.nlm.nih.gov/35685044/' },
  zeides: { cite: 'Zeides Taubin D, Maeir A (2024). “I wish it wasn’t all on me”: women’s experiences living with a partner with ADHD. Disability and Rehabilitation, 46(14), 3017–3025.', url: 'https://pubmed.ncbi.nlm.nih.gov/37496495/' },
  eakin: { cite: 'Eakin L, et al. (2004). The marital and family functioning of adults with ADHD and their spouses. Journal of Attention Disorders, 8(1), 1–10.', url: 'https://pubmed.ncbi.nlm.nih.gov/15669597/' },
  canu: { cite: 'Canu WH, et al. (2014). Young adult romantic couples’ conflict resolution and satisfaction varies with partner’s attention-deficit/hyperactivity disorder type. Journal of Marital and Family Therapy, 40(4), 509–524.', url: 'https://pubmed.ncbi.nlm.nih.gov/24749971/' },
  bruner: { cite: 'Bruner MR, Kuryluk AD, Whitton SW (2015). Attention-deficit/hyperactivity disorder symptom levels and romantic relationship quality in college students. Journal of American College Health, 63(2), 98–108.', url: 'https://pubmed.ncbi.nlm.nih.gov/25350392/' },
  ginapp23: { cite: 'Ginapp CM, et al. (2023). The experiences of adults with ADHD in interpersonal relationships and online communities: a qualitative study. SSM – Qualitative Research in Health, 3, 100223.', url: 'https://pubmed.ncbi.nlm.nih.gov/37539360/' },
  biederman: { cite: 'Biederman J, et al. (2006). Functional impairments in adults with self-reports of diagnosed ADHD: a controlled study of 1001 adults in the community. Journal of Clinical Psychiatry, 67(4), 524–540.', url: 'https://pubmed.ncbi.nlm.nih.gov/16669717/' },
  hirvikoski: { cite: 'Hirvikoski T, et al. (2017). Psychoeducational groups for adults with ADHD and their significant others (PEGASUS): a pragmatic multicenter and randomized controlled trial. European Psychiatry, 44, 141–152.', url: 'https://pubmed.ncbi.nlm.nih.gov/28641216/' },
};
