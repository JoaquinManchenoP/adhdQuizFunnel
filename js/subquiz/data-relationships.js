/* Relationship Check: statements, copy, sources. Same shape as data-executive.js,
   see its header. `area` here is who feels it. On the cards `called` is
   what the other person may see and `insight` is what may be going on.
   `message` is a ready-to-send text for the last section.
   Figures checked against the papers' PubMed abstracts on 2026-12-23. */

import { rounds } from './scoring.js';

export const QUESTIONS = rounds({
  listen: [
    { area: 'partner', text: 'Your partner, or someone close to you, has told you that you don’t listen.',
      called: '“You never listen to me.”', insight: 'You may have been listening hard and still lost the middle. Saying “I drifted, can you go back a bit?” shows more care than nodding does.' },
    { area: 'colleagues', text: 'In meetings or group chats at work, you lose track and hope nobody asks you anything.',
      called: '“They seem bored by this.”', insight: 'Several voices at once are hard to follow. Looking away or doodling may be how you keep up, though from outside it can look like the opposite.' },
    { area: 'new', reverse: true, text: 'When you meet someone new, you can usually remember what they told you about themselves.',
      called: '“They forgot everything I said.”', insight: 'Meeting someone means reading a face, finding words and storing facts, all at once. The facts are often what falls out. A note afterwards helps.' },
    { area: 'family', text: 'You pick up your phone or start something else while a family member is talking to you.',
      called: '“The phone matters more than me.”', insight: 'Your hand often moves before you decide anything. Having the phone in another room says “you have my attention” without a word.' },
  ],
  contact: [
    { area: 'friends', text: 'You read a message, plan to answer later, and then forget for days.',
      called: '“I’ve been ignored.”', insight: 'You probably answered in your head, and your mind ticked it off. The longer it waits, the more it feels as if it needs an apology, so it waits longer.' },
    { area: 'friends', text: 'Good friendships have faded because you didn’t get back in touch.',
      called: '“I guess we’re not close any more.”', insight: 'For you the friendship may feel just as warm after a year of silence. The other person can’t see that unless you tell them.' },
    { area: 'family', reverse: true, text: 'You keep in touch with your family without needing reminders.',
      called: '“You only call when you need something.”', insight: 'People you don’t see can slip out of mind, even people you love. A reminder doesn’t make the call less sincere.' },
    { area: 'new', text: 'You meet people you like, then never follow up.',
      called: '“They weren’t that interested.”', insight: 'You were interested on the day. The follow-up needed a second start later, without the energy of being in the same room.' },
  ],
  promises: [
    { area: 'partner', text: 'You agree to do something for someone at home, then forget until they ask again.',
      called: '“I have to ask for everything twice.”', insight: 'You meant the yes. It just never landed anywhere outside your head. Writing it down while they’re still talking changes that.' },
    { area: 'friends', text: 'You’ve cancelled on friends at the last minute, or turned up late, more often than you’d like.',
      called: '“I’m not a priority.”', insight: 'You may have said yes with next week’s energy in mind, and met the day with today’s. Fewer promises, kept, feel better on both sides.' },
    { area: 'family', text: 'You forget birthdays or important dates, even of people you love.',
      called: '“You forgot about me.”', insight: 'You forgot a date, and not a person. Still, they felt it. A reminder one week before, and not on the day, leaves time to do something about it.' },
    { area: 'colleagues', reverse: true, text: 'When you tell a colleague you’ll do something, it usually gets done on time.',
      called: '“I can’t rely on them.”', insight: 'Trust at work is built from small things that arrive when expected. An early “this will be Thursday, not Tuesday” protects it better than a late apology.' },
  ],
  load: [
    { area: 'partner', text: 'Someone else usually notices what needs doing at home before you do.',
      called: '“Am I the only one who sees this?”', insight: 'You may honestly not see it. Noticing is a job of its own, and it’s often invisible until someone gets tired of doing it alone.' },
    { area: 'partner', text: 'The person you live with has to remind you of so many things that they can feel like your parent.',
      called: '“I feel like their parent.”', insight: 'Neither of you chose those roles. Reminders from a phone or a shared list can take that job away from the person who loves you.' },
    { area: 'family', reverse: true, text: 'You do your share of the planning for family events, trips or visits.',
      called: '“It’s always left to me.”', insight: 'Planning has many small steps and no clear start. Taking one whole piece, such as the food or the tickets, is easier than “helping”.' },
    { area: 'colleagues', text: 'Other people at work quietly pick up small tasks that you miss.',
      called: '“I’m covering for them again.”', insight: 'The small, dull tasks are the ones that slip, and people may not mention it. Asking “what have you been picking up for me?” is brave and useful.' },
  ],
  conflict: [
    { area: 'partner', text: 'You put off difficult conversations until they turn into bigger problems.',
      called: '“Nothing I say gets through.”', insight: 'Putting it off may be your way of protecting the peace. For the other person, the silence can feel like an answer.' },
    { area: 'friends', text: 'When someone points out a problem, you defend yourself before they have finished.',
      called: '“You always have an excuse.”', insight: 'If you’ve been blamed often, explaining yourself can be automatic. “Tell me more” first, and the explanation after, changes the whole conversation.' },
    { area: 'colleagues', text: 'You say yes to people at work, then feel resentful or overwhelmed.',
      called: '“They said it was fine.”', insight: 'They can’t see the cost, because the yes came out so easily. “Let me check and tell you this afternoon” gives you time to find the honest answer.' },
    { area: 'new', reverse: true, text: 'When you’re not sure what someone means, you feel able to just ask.',
      called: '“They went a bit cold.”', insight: 'You may have been busy guessing what they meant, and pulled back just in case. Most people find a direct question easier than sudden distance.' },
  ],
  hidden: [
    { area: 'friends', text: 'You say sorry so often that it has become a habit.',
      called: '“Why are you apologising?”', insight: 'Each sorry may be paying off an old debt that nobody else remembers. “Thank you for waiting” often does more than “sorry I’m late”.' },
    { area: 'partner', text: 'You make up for forgotten things with big gestures, gifts or extra favours.',
      called: '“I only wanted the small thing.”', insight: 'The big gesture is real love, and it costs you a lot. People often feel safest with small things that happen every time.' },
    { area: 'new', text: 'You act like a more organised or easy-going version of yourself around new people.',
      called: '“You were different when we met.”', insight: 'Keeping up a version of you takes energy, and it can’t last for ever. Letting a little of the real one show early saves both of you a surprise.' },
    { area: 'family', text: 'You hide your struggles from your family because you don’t want advice or worry.',
      called: '“You never tell us anything.”', insight: 'You may be protecting them, or yourself. You could set the terms: “I want to tell you something, and I don’t need you to fix it.”' },
  ],
});

export const SKILL_ORDER = ['listen', 'contact', 'promises', 'load', 'conflict'];
export const SKILLS = {
  listen: {
    heading: 'Being Present', name: 'being present',
    visual: 'A conversation, one block for each part of it. The higher your score, the more parts go missing on the way.',
    lines: { low: 'People usually get your full attention.', moderate: 'Your attention comes and goes while people talk.', high: 'Your mind often leaves the conversation before you do.' },
    levels: {
      low: "You can usually stay with someone while they talk. When you do drift, you tend to notice and find your way back before much is lost.",
      moderate: "It may depend on the subject, the room and how tired you are. One evening you hear every word, and the next you're nodding with no idea what you've just agreed to.",
      high: "You may care deeply about someone and still miss half of what they say. Then you have to choose between pretending and asking again, and both can feel bad.",
    },
    body: "Drifting off is closely linked to ADHD. In a study of 105 adults that also followed them through daily life, those with more ADHD symptoms had more mind-wandering of the kind that got in the way. Part of the reason was that they noticed it less while it was happening [franklin]. That's encouraging, because noticing can be practised.",
    unseen: "Pretending has a price. If you nod through something important, the other person believes you know it, and it comes back later as “but I told you”.",
    stat: { value: '105 adults', text: 'took part in a study which found that noticing when your mind has wandered may soften some of the effects.', ref: 'franklin' },
    lead: 'Here are four ways to stay in the room:',
    tips: [
      'Talk while walking, cooking or folding laundry. It’s easier to listen when your body is busy.',
      'Put the phone in another room, and not only face down.',
      'Say it as soon as you notice: “I lost you for a second. Can you say that last bit again?”',
      'For important talks, ask for a time: “I want to hear this properly. Can we talk at eight?”',
    ],
    message: 'I know I sometimes drift off when you’re talking. It isn’t because I don’t care. If you see it happen, just touch my arm and I’ll come back.',
  },
  contact: {
    heading: 'Staying in Touch', name: 'staying in touch',
    visual: 'Letters you meant to send. The higher your score, the higher the pile.',
    lines: { low: 'You keep your connections alive without much trouble.', moderate: 'You stay in touch with some people and lose track of others.', high: 'People you care about may not know that you still think of them.' },
    levels: {
      low: "Messages get answered and people hear from you. You may still have a slow week, but it rarely turns into a slow year.",
      moderate: "The people you see often are fine. It's the others, the old friend or the cousin abroad, who slip from “I'll write tomorrow” to “it's been too long to write now”.",
      high: "You may think of people often, with real warmth, and tell them almost never. The silence then grows its own weight, until a simple hello seems to need a long explanation.",
    },
    body: "In everyday life, adults with ADHD carried out fewer of the things they had meant to do than adults without it, in a study that included real-life tasks [altgassen]. A reply you planned is exactly that kind of intention. And the message you think is too late is probably more welcome than you expect: in a series of experiments, people clearly underestimated how much others liked hearing from them [liu].",
    unseen: "Loneliness can build up without a single argument. No one leaves. The invitations just get fewer, because people assume that you're busy or not interested.",
    stat: { value: 'More welcome', text: 'than you think. People valued a message more when it came as a surprise, and those who sent one didn’t see that coming.', ref: 'liu' },
    lead: 'Here are four ways to close the gap:',
    tips: [
      'Reply straight away with one line, even if it’s only: “Saw this, proper answer tomorrow!”',
      'Skip the apology for being late. Begin with something you remembered about them.',
      'Send a voice note while you walk. It needs no perfect wording.',
      'Link people to a routine: call your brother when you hang up the washing.',
    ],
    message: 'I just thought of you and wanted to say hello. No need for a long reply. How are you?',
  },
  promises: {
    heading: 'Keeping Your Word', name: 'keeping your word',
    visual: 'Thirty days of small promises. The higher your score, the more of them slip.',
    lines: { low: 'People can usually count on what you say.', moderate: 'Most of your promises hold, and some slip through.', high: 'You mean your promises, and too many of them slip.' },
    levels: {
      low: "When you say you'll do something, it tends to happen. That builds trust quietly, and people have probably noticed even if they've never said so.",
      moderate: "The big promises are usually safe. It's the small ones, such as the parcel, the call or the “I'll be there at six”, that fall through, and people remember those more than you'd think.",
      high: "You may be known as generous and unreliable at the same time. You say yes because you want to, and forget because nothing reminded you. Then you carry the guilt, and they carry the doubt.",
    },
    body: "This is about memory for the future: remembering to do something at the right moment. In one study, 29 adults with ADHD showed clear problems with it in daily life compared with 24 adults without ADHD, and it was also linked to putting things off [altgassen]. It's a gap between meaning to and doing, not between caring and not caring.",
    unseen: "People may have stopped asking you. That feels like peace, but it can mean that they've started to manage without you.",
    stat: { value: '28 couples', text: 'in which one partner had ADHD reported more conflict and lower marital adjustment than 28 couples without ADHD.', ref: 'oncu' },
    lead: 'Here are four ways to make a yes hold:',
    tips: [
      'Don’t say yes on the spot. Try: “I’d like to. I’ll tell you tonight.”',
      'Write it down in front of the person. It helps you, and it shows them that it counts.',
      'Set birthday reminders for a week before, with a note about what they like.',
      'If it’s going to slip, say so before the deadline and give a new date.',
    ],
    message: 'I said I’d do this and I haven’t yet. It’s in my calendar for Thursday at six. If that’s too late for you, tell me and we’ll find another way.',
  },
  load: {
    heading: 'Sharing the Load', name: 'sharing the load',
    visual: 'Everything that has to be remembered, on two sides of a scale. The higher your score, the more lands on the other side.',
    lines: { low: 'The invisible work seems to be shared.', moderate: 'Someone else may be carrying a bit more than you.', high: 'Someone close to you may be carrying a lot of the remembering.' },
    levels: {
      low: "You notice what needs doing and you do your part, or you've found a split that works. It's worth asking now and then whether the other person sees it the same way.",
      moderate: "You help willingly when asked. The part that may go unseen is the asking itself: noticing, planning and reminding is work, and it may fall to the same person each time.",
      high: "You may be doing plenty and still leave someone else in charge of remembering it all. Over time that can turn a partner into a manager, and neither of you wants that.",
    },
    body: "It helps to know how this feels from the other side. In interviews, 13 women living with a partner with ADHD described the strain of carrying much of the responsibility, and also how they learned to work as a team [zeides]. It isn't always as bleak as you may fear. In a study of 33 married adults with ADHD, they saw their marriage and family life more negatively than their husbands and wives did [eakin].",
    unseen: "If reminders make you feel like a child, you may start to avoid the person who gives them. The problem was the system, and it's the closeness that suffers.",
    stat: { value: '33 couples', text: 'took part in a study in which the partner with ADHD judged the relationship more harshly than the other partner did.', ref: 'eakin' },
    lead: 'Here are four ways to even it out:',
    tips: [
      'Take over whole jobs, from noticing to finishing, instead of “helping” with parts.',
      'Hold a 15-minute check-in once a week with one question: “What’s been on your mind that I haven’t seen?”',
      'Let a shared app or a list on the fridge do the reminding.',
      'Pay for, simplify or drop one chore that always causes trouble.',
    ],
    message: 'I think you’ve been remembering a lot of things for both of us. I’d like to take one of them over completely. Which one would help you most?',
  },
  conflict: {
    heading: 'Handling Hard Talks', name: 'handling hard talks',
    visual: 'Two people after a disagreement. The higher your score, the wider the gap between them.',
    lines: { low: 'You can usually talk things through.', moderate: 'Some hard talks go well, and others you avoid.', high: 'Hard talks often end in silence, defence or a bigger argument.' },
    levels: {
      low: "You can hear something uncomfortable and stay in the conversation. That doesn't make it pleasant, but problems tend to stay the size they are.",
      moderate: "You can do this with some people and on some days. When you feel accused or caught out, you may explain, joke or go quiet before you've heard the whole thing.",
      high: "You may see a difficult talk coming and do everything to avoid it. When it does come, it can feel like an attack, so you defend, shut down or explode, and the real problem stays where it was.",
    },
    body: "The type of ADHD seems to matter here. When researchers watched young couples try to solve a disagreement, couples with a partner with combined-type ADHD were more negative with each other. Couples with a partner with inattentive ADHD behaved much like couples without ADHD [canu]. In a study of 189 students, difficulty with emotions and hostile arguments helped to explain the link between ADHD symptoms and less happy relationships [bruner].",
    unseen: "Peace and quiet aren't always the same. If nobody has raised anything for months, one of you may have stopped expecting an answer.",
    stat: { value: '189 students', text: 'took part in a survey: how they handled emotions and arguments helped explain why ADHD symptoms went with lower relationship quality.', ref: 'bruner' },
    lead: 'Here are four ways to make it safer:',
    tips: [
      'Agree on a pause word and a time to come back, such as “break, back at nine”.',
      'Say back what you heard before you explain your side.',
      'Write your main point on paper first. It stays put when your thoughts don’t.',
      'Talk about one thing only. Put the others on a list for another day.',
    ],
    message: 'There’s something I’ve been putting off talking about, because it matters to me. Can we take 20 minutes for it on Saturday morning?',
  },
};

export const HIDDEN = {
  heading: 'The Extra Work You Do',
  lines: { low: 'You do little extra work to be liked.', moderate: 'You do some extra work that people may not see.', high: 'You do a lot of extra work to make up for things.' },
  levels: {
    low: "You seem to feel mostly fine as you are with the people around you. You don't often buy your place with favours, apologies or a brighter version of yourself.",
    moderate: "With some people you relax, and with others you perform a little. You may apologise more than you need to, or go out of your way so that nobody has a reason to complain.",
    high: "You may believe you have to earn the patience of others. So you apologise, over-give and hide what's hard. It keeps things running, but people get to know the effort instead of you.",
  },
  body: "You wouldn't be alone in this. In focus groups with 43 young adults with ADHD, many talked about feeling different from others and hiding their symptoms around people without ADHD [ginapp23].",
  unseen: "Being loved for a version of you that takes all your energy can still feel lonely.",
  lead: 'Here are three ways to do less of it:',
  tips: [
    'Swap one “sorry” a day for a “thank you”: “Thanks for waiting for me.”',
    'Choose one small thing you do reliably, and let it replace the big gesture.',
    'Tell one safe person: “This is something I find harder than it looks.”',
  ],
};

export const AREAS = {
  partner: { name: 'Partner or home', text: 'The people you live with see the most of you, so this is where forgotten and half-done things add up.' },
  friends: { name: 'Friends', text: 'Friendships have few fixed dates, so they depend on somebody remembering to reach out.' },
  family: { name: 'Family', text: 'Old roles stick. One forgotten date can bring back a story your family has told about you for years.' },
  colleagues: { name: 'People at work', text: 'Colleagues rarely say that something bothers them. They may just stop relying on you.' },
  new: { name: 'New people', text: 'First impressions go well, and then the follow-up is what gets lost.' },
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
