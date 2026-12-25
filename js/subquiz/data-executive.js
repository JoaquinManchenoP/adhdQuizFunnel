/* ============================================================
   Executive Function Check (sub quiz): questions, copy, sources.
   Copy only, no logic. Scoring is in scoring.js.

   24 statements, answered "Not like me".."Exactly like me" on 7 points. Each belongs to
   ONE skill (what is being strained) and ONE life area (where it costs).
   `reverse: true` = "like me" means the skill is working well; there are a
   few so that picking "like me" for everything doesn't produce a high score.
   `called` / `insight` feed the "What you may have called it" cards, shown
   only for statements the person's own answers pointed to.

   This is a self-reflection tool written for this site. It is not a
   validated clinical scale and the page says so. Research claims carry
   [source] tags that render as numbered links to SOURCES; every figure was
   checked against the paper's PubMed abstract on 2026-12-23.
   ============================================================ */

export const QUESTIONS = [
  // ---- Getting started ----
  { skill: 'start', area: 'work', text: "You often know exactly what you need to do, but can't make yourself start.",
    called: 'Being lazy', insight: "Laziness is not wanting to do it. You wanted to, and you were stuck. That points to trouble with starting, not with caring." },
  { skill: 'time', area: 'work', text: 'Things regularly take much longer than you thought they would.',
    called: 'Being a bad planner', insight: "If every estimate is too short, every plan built on it falls over. The plan was fine. The time estimate was the weak part." },
  { skill: 'memory', area: 'home', text: 'You walk into a room or open a new tab, then forget why.',
    called: 'Being scatterbrained', insight: "The intention was held in working memory, and something newer took its place on the way. It happens to everyone, and more often when that space is easily filled." },
  { skill: 'plan', area: 'money', reverse: true, text: 'You have a reliable system for bills, paperwork and important documents.',
    called: 'Hating admin', insight: "Without a system, every letter is a fresh decision about where it goes and what to do next. That's a lot of planning for one envelope." },
  { skill: 'emotion', area: 'work', text: 'A small setback can throw off the rest of your day.',
    called: 'Being too sensitive', insight: "Setting a feeling aside so you can carry on is an executive skill too. When it's strained, one awkward email can cost a whole afternoon." },

  { skill: 'hidden', area: 'work', text: 'You rely on last-minute panic to get important things done.',
    called: 'Working well under pressure', insight: "Panic may be doing the job that starting on your own can't. It works, but you pay for it in stress and in having no time to fix mistakes." },
  { skill: 'start', area: 'home', text: 'A small job, like a phone call or a form, can sit undone for weeks.',
    called: 'Putting things off', insight: "A five-minute job has the same starting cost as a big one. The longer it waits, the more guilt gets added to that cost." },
  { skill: 'time', area: 'relationships', text: 'People close to you have been annoyed or hurt because you were late.',
    called: 'Being inconsiderate', insight: "Others may read lateness as not caring. Often it's a journey or a shower that felt like ten minutes and took thirty." },
  { skill: 'memory', area: 'money', text: "You've paid a late fee because a bill slipped your mind.",
    called: 'Being bad with money', insight: "You had the money and you meant to pay. The bill dropped out of mind once it was out of sight, and that's a memory cost, not a money one." },
  { skill: 'plan', area: 'home', text: 'You have several projects that are nearly finished but never quite done.',
    called: 'Never finishing anything', insight: "Once the interesting part is over, only small, dull steps are left. Those lean hardest on planning and follow-through." },

  { skill: 'emotion', area: 'relationships', text: "You've often said something in the heat of the moment and regretted it soon after.",
    called: 'Having a temper', insight: "The gap between feeling and speaking is where self-control works. A shorter gap means the words arrive before the second thought does." },
  { skill: 'hidden', area: 'relationships', text: 'You hide how hard you have to work to keep up with everyday things.',
    called: 'Having it all together', insight: "When you cover the effort well, nobody knows to offer help. It can also make you feel like the only one who finds this hard." },
  { skill: 'start', area: 'work', reverse: true, text: 'You can usually begin a boring task without waiting for a deadline.',
    called: 'Having no discipline', insight: "Dull tasks give you nothing back until they're finished. If you need interest or urgency to begin, willpower was probably never the missing part." },
  { skill: 'time', area: 'home', reverse: true, text: 'You usually leave the house on time without rushing.',
    called: 'Always running behind', insight: "Leaving on time means estimating several small jobs and working backwards. Miss one of them, such as finding your keys, and the rest slides." },
  { skill: 'memory', area: 'relationships', text: 'You lose the thread of a conversation, even with someone you care about.',
    called: 'Not listening', insight: "Following a story means holding the start while you hear the end. Losing the thread says something about load, not about love." },

  { skill: 'plan', area: 'work', text: 'Breaking a big task into steps feels like a big task of its own.',
    called: 'Feeling overwhelmed', insight: "Seeing the steps is the job of planning. When that part is hard, a project looks like one solid wall with no door in it." },
  { skill: 'emotion', area: 'money', text: 'You buy things on impulse that you later regret or never use.',
    called: 'Having no willpower', insight: "The reward is now and the bill is later. When later feels faint, now wins, and that has little to do with how sensible you are." },
  { skill: 'hidden', area: 'health', text: 'Keeping your life in order leaves you too tired for the things you enjoy.',
    called: 'Being tired all the time', insight: "If ordinary days need constant self-management, they use up energy that other people still have at six o'clock. Do mention lasting tiredness to a doctor, though, as it has many causes." },
  { skill: 'start', area: 'health', text: 'You put off appointments, exercise or meals because getting going feels like too much.',
    called: 'Not looking after yourself', insight: "Self-care has no deadline and nobody chasing you for it. It's often the first thing to go when starting is hard." },
  { skill: 'time', area: 'health', text: 'You often go to bed much later than you meant to because you lost track of time.',
    called: 'Being a night owl', insight: "Some people really are night owls. But if you meant to sleep at eleven and looked up at one, the evening slipped past unnoticed." },

  { skill: 'memory', area: 'work', reverse: true, text: 'You can follow several spoken instructions without writing them down.',
    called: 'Not paying attention', insight: "By the time the third instruction arrives, the first may have gone. Writing it down isn't a weakness. It's the right tool." },
  { skill: 'plan', area: 'money', text: "You keep paying for things you don't use because you never get round to cancelling them.",
    called: 'Being careless', insight: "Cancelling means finding the login, the page and the right moment. Three small steps with no deadline are easy to leave for another month." },
  { skill: 'emotion', area: 'health', reverse: true, text: "When you're upset, you can usually calm down fairly quickly.",
    called: 'Overreacting', insight: "The feeling itself isn't the problem. Coming back down takes active effort, and that effort draws on the same skills you use all day." },
  { skill: 'hidden', area: 'health', text: "You've called yourself lazy or careless about things you were really trying to do.",
    called: 'Just being honest with yourself', insight: "Trying hard and falling short, again and again, can turn into a story about your character. Your answers suggest a different story." },
];

/* ---------------- Skills ---------------- */
// `name` starts the level line: "{name} is a big challenge for you."
export const SKILL_ORDER = ['start', 'time', 'memory', 'plan', 'emotion'];
export const SKILLS = {
  start: {
    heading: 'Getting Started', name: 'Getting started', short: 'turning a plan into a first move',
    visual: 'The wall between knowing and doing. The higher your score, the higher the wall.',
    levels: {
      low: "You can usually get going without much of a fight. Dull or vague tasks may still stall you now and then, but starting isn't where most of your energy goes.",
      moderate: "Starting is a hurdle for you on some days and not on others. You probably begin interesting things easily, while the boring or unclear ones wait until something forces the issue.",
      high: "There's often a wide gap between deciding to do something and doing it. You may spend more energy trying to begin than the task itself would take, and nobody sees that part.",
    },
    body: "Starting asks your brain for effort before it gives anything back. In a brain imaging study, adults with ADHD scored lower on a measure of motivation, and those scores were linked to markers in the brain's reward pathway [volkow]. Rewards that are further away also tend to carry less weight. That's one possible reason a deadline next month does nothing, while a deadline tonight gets you moving.",
    unseen: "The biggest cost may be what you never began: the course you didn't apply for, the check-up you didn't book, the message that got too old to answer. No one sends a reminder for those.",
    stat: { value: '21 studies', text: 'covering 3,913 people found that those with ADHD gave less weight to rewards that arrive later.', ref: 'jackson' },
    lead: 'Here are four ways to lower the wall:',
    tips: [
      'Make the first step silly-small. Open the document. Put one plate in the sink.',
      'Decide the moment in advance: “If I sit down with my coffee, then I open the form.”',
      'Set a timer for ten minutes and let yourself stop when it rings.',
      "Ask someone to sit with you, in the room or on a call, while you begin.",
    ],
    plan: 'If I sit down with my first drink of the day, then I open the one task I have been avoiding and work on it for ten minutes.',
  },
  time: {
    heading: 'Managing Time', name: 'Managing time', short: 'feeling how long things take',
    visual: 'Today stands in front, and the days ahead fade away. The higher your score, the faster they fade.',
    levels: {
      low: "You have a fairly steady feel for time. You may lose an hour when something absorbs you, but your estimates and your arrivals mostly match what you intended.",
      moderate: "Time slips away from you fairly often. Some days run to plan, and on others a quick job takes the whole morning and everything after it slides.",
      high: "Time may feel like it has two settings: now, and not now. Things run over, evenings vanish, and deadlines seem far away until they're suddenly here.",
    },
    body: "A review of 55 studies found that people with ADHD had more trouble judging and reproducing stretches of time [marx]. In adults the picture is mixed: some studies find a clear difference and others don't [mette]. So this won't be true of everyone with ADHD, but if it's true of you, it isn't a lack of respect for other people's time.",
    unseen: "Look at how much of your day goes on catching up: rushing, apologising, paying for the faster option, and going without a break because the last thing ran over.",
    stat: { value: '104 adults', text: 'with ADHD made larger errors than a comparison group when asked to reproduce intervals of a minute or less.', ref: 'barkley01' },
    lead: 'Here are four ways to make time visible:',
    tips: [
      'Put a clock or visual timer where you work, wash and get dressed.',
      'Time three things you do every day. Use the real numbers when you plan.',
      'Set an alarm for when to leave, not for when to arrive.',
      'Add half as much time again to every estimate, and treat any spare time as a gift.',
    ],
    plan: 'If I say yes to a time, then I set an alarm straight away for when I need to leave.',
  },
  memory: {
    heading: 'Holding Things in Mind', name: 'Holding things in mind', short: 'keeping track while you use it',
    visual: 'Your mental tray. The higher your score, the more falls off while you carry it.',
    levels: {
      low: "You can usually keep hold of what you need while you're using it. The odd thing slips, mostly when you're tired or busy, and you tend to catch it in time.",
      moderate: "Things fall off your mental tray fairly often, especially when something interrupts you. You may already lean on notes and reminders, and forget the things that never got written down.",
      high: "Your mental tray fills up quickly, and whatever is newest pushes something else off. A lot of your day may go on finding, re-reading and trying to remember what you were just about to do.",
    },
    body: "Working memory is where you hold information while you use it. On average, adults with ADHD show moderate differences here, both for things heard and for things seen [alderson]. It isn't the same as having a bad memory. You may remember a holiday from ten years ago in detail and still lose the reason you opened the fridge.",
    unseen: "Think about how it looks from outside. A forgotten birthday or a lost thread can seem like you don't care, and you may have started to believe that yourself.",
    stat: { value: '38 studies', text: 'found that working-memory differences in ADHD continue into adult life.', ref: 'alderson' },
    lead: 'Here are four ways to carry less in your head:',
    tips: [
      'Keep one list and one calendar. Two of either is where things get lost.',
      'Write it down the moment you think of it, before anything else arrives.',
      'Leave things where you will trip over them: the parcel by the door, the form on your keyboard.',
      "In conversations that matter, say it back: “So you'd like me to call on Friday?”",
    ],
    plan: 'If I think “I must remember that”, then I stop and write it on my one list before I do anything else.',
  },
  plan: {
    heading: 'Planning and Finishing', name: 'Planning and finishing', short: 'seeing the steps and reaching the last one',
    visual: 'A tower that is still missing its last blocks. The higher your score, the more are missing.',
    levels: {
      low: "You can usually see the steps in front of you and follow them to the end. Large or unclear projects may still slow you down, but they don't often stop you.",
      moderate: "You can plan and you can finish, but not reliably both. Projects tend to go well until the interesting part is over, and then the last few steps wait.",
      high: "Big tasks may look like one solid block, with no obvious place to begin and no clear end. You start more than you finish, and the unfinished things stay in the back of your mind.",
    },
    body: "Planning is among the skills where research finds the most consistent differences between groups with and without ADHD [willcutt]. It covers more than making lists. It means choosing what matters, putting the steps in order and coming back to them after the excitement has worn off.",
    unseen: "“Almost done” has a price. A form filled in but not sent, a refund never claimed or a subscription never cancelled costs just as much as one you never touched.",
    stat: { value: '12 weeks', text: 'of group training in time management, organising and planning helped more than supportive therapy in a trial with 88 adults with ADHD.', ref: 'solanto' },
    lead: 'Here are four ways to reach the last step:',
    tips: [
      'Write down only the next physical action, not the whole plan.',
      'Decide what “done” looks like before you begin, and write it at the top.',
      'Hold a weekly “last 10%” hour, only for sending, filing and closing things.',
      'Before you start something new, finish or drop one old thing.',
    ],
    plan: "If it's Friday at four o'clock, then I pick one nearly finished thing and either send it, close it or drop it.",
  },
  emotion: {
    heading: 'Steadying Emotions', name: 'Steadying emotions and impulses', short: 'pausing before you react',
    visual: 'The surface of an ordinary day. The higher your score, the bigger the waves.',
    levels: {
      low: "You can usually feel something without being carried off by it. You still get upset, as everyone does, but there's often a pause in which you can choose what happens next.",
      moderate: "Your feelings sometimes get there before you do. On a good day you catch them, and on a tired one a small thing can become a big one.",
      high: "Feelings and urges may arrive quickly and at full volume. The reaction is over in seconds, while putting it right, or getting over it, can take the rest of the day.",
    },
    body: "Many people don't expect emotions in a test about executive function, but pausing and calming down are part of the same set of skills. Researchers increasingly see emotional ups and downs as a core part of ADHD in adults [beheshti]. A study that followed hyperactive children into adulthood also linked impulsive emotional reactions to problems with work and money, beyond what other ADHD symptoms explained [barkleyfischer].",
    unseen: "Notice what you've started to avoid. You may turn down plans, feedback or difficult conversations because you know how long the feeling lasts afterwards.",
    stat: { value: '2,535 people', text: 'across 13 studies: adults with ADHD reported much more difficulty with emotional regulation than those without.', ref: 'beheshti' },
    lead: 'Here are four ways to lengthen the pause:',
    tips: [
      "Name it out loud or on paper: “I'm embarrassed, not angry.”",
      'Write the reply, then leave it unsent for twenty minutes.',
      'Put things in the basket today and decide about paying tomorrow.',
      'Move before you talk. A short walk is a good answer to a hard message.',
    ],
    plan: 'If I feel the heat rise, then I say “give me a minute” and leave the room before I answer.',
  },
};

// Not one of the five skills: what it costs to cover for them. Scored and
// shown separately, never in the skills chart.
export const HIDDEN = {
  heading: 'Your Hidden Effort',
  lines: {
    low: "You're spending a small amount of hidden effort.",
    moderate: "You're spending a moderate amount of hidden effort.",
    high: "You're spending a large amount of hidden effort.",
  },
  levels: {
    low: "What people see and what your days cost you seem to be fairly close together. Whatever you do to stay on top of things, it isn't taking much from the rest of your life.",
    moderate: "You manage, and it takes more work than most people around you realise. In calm weeks that's fine. In busy ones, the effort of keeping up may be what finally tips you over.",
    high: "From outside, you may look like you're coping well. Underneath, a lot of planning, panic, apologising and catching up is keeping it that way. If you've ever thought “it can't be that bad, I manage”, this is the part that thought leaves out.",
  },
  body: "In interviews with 32 adults with ADHD, people described many strategies they had invented to cope before they were diagnosed, and the researchers suggest that coping this well may be one reason ADHD gets noticed late [canela]. Another study found that adults with ADHD scored higher than a comparison group on a measure of social camouflaging, which means hiding differences to fit in [putten].",
  unseen: "Coping isn't the problem. The question is whether the way you cope is one you chose, or one that panic chose for you.",
  lead: 'Here are three ways to spend less:',
  tips: [
    "Tell one person what's hard. Pick someone who doesn't need you to have it all together.",
    'Swap one panic-based habit for a planned one, such as a false deadline you share with a friend.',
    'Count the recovery time. If a push costs you a day, put that day in the calendar too.',
  ],
};

/* ---------------- Life areas ---------------- */
export const AREAS = {
  work: { name: 'Work and study', text: "Slow starts, long estimates and last-minute finishes tend to show up here first, because this is where other people set the deadlines." },
  home: { name: 'Home and admin', text: "Half-done jobs and small tasks pile up quietly at home, because nobody else is checking." },
  money: { name: 'Money', text: "Late fees, forgotten subscriptions and impulse buys are easy to miss one at a time. Added up over a year, they can be a real cost." },
  relationships: { name: 'Relationships', text: "Lateness, lost threads and quick words can look like not caring. People often see the effect, and not the effort behind it." },
  health: { name: 'Health and rest', text: "Sleep, meals and check-ups have no deadline, so they're often the first thing to give way." },
};

/* ---------------- Sources ---------------- */
export const SOURCES = {
  cleveland: { cite: 'Cleveland Clinic. Executive Dysfunction. Health Library.', url: 'https://my.clevelandclinic.org/health/symptoms/23224-executive-dysfunction' },
  willcutt: { cite: 'Willcutt EG, et al. (2005). Validity of the executive function theory of attention-deficit/hyperactivity disorder: a meta-analytic review. Biological Psychiatry, 57(11), 1336–1346.', url: 'https://pubmed.ncbi.nlm.nih.gov/15950006/' },
  barkley10: { cite: 'Barkley RA, Murphy KR (2010). Impairment in occupational functioning and adult ADHD: the predictive utility of executive function (EF) ratings versus EF tests. Archives of Clinical Neuropsychology, 25(3), 157–173.', url: 'https://pubmed.ncbi.nlm.nih.gov/20197297/' },
  volkow: { cite: 'Volkow ND, et al. (2011). Motivation deficit in ADHD is associated with dysfunction of the dopamine reward pathway. Molecular Psychiatry, 16(11), 1147–1154.', url: 'https://pubmed.ncbi.nlm.nih.gov/20856250/' },
  jackson: { cite: 'Jackson JN, MacKillop J (2016). Attention-deficit/hyperactivity disorder and monetary delay discounting: a meta-analysis of case-control studies. Biological Psychiatry: Cognitive Neuroscience and Neuroimaging, 1(4), 316–325.', url: 'https://pubmed.ncbi.nlm.nih.gov/27722208/' },
  marx: { cite: 'Marx I, et al. (2022). Meta-analysis: Altered perceptual timing abilities in attention-deficit/hyperactivity disorder. Journal of the American Academy of Child & Adolescent Psychiatry, 61(7), 866–880.', url: 'https://pubmed.ncbi.nlm.nih.gov/34923055/' },
  mette: { cite: 'Mette C (2023). Time perception in adult ADHD: findings from a decade. A review. International Journal of Environmental Research and Public Health, 20(4), 3098.', url: 'https://pubmed.ncbi.nlm.nih.gov/36833791/' },
  barkley01: { cite: 'Barkley RA, Murphy KR, Bush T (2001). Time perception and reproduction in young adults with attention deficit hyperactivity disorder. Neuropsychology, 15(3), 351–360.', url: 'https://pubmed.ncbi.nlm.nih.gov/11499990/' },
  alderson: { cite: 'Alderson RM, et al. (2013). Attention-deficit/hyperactivity disorder (ADHD) and working memory in adults: a meta-analytic review. Neuropsychology, 27(3), 287–302.', url: 'https://pubmed.ncbi.nlm.nih.gov/23688211/' },
  solanto: { cite: 'Solanto MV, et al. (2010). Efficacy of meta-cognitive therapy for adult ADHD. American Journal of Psychiatry, 167(8), 958–968.', url: 'https://pubmed.ncbi.nlm.nih.gov/20231319/' },
  safren: { cite: 'Safren SA, et al. (2010). Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms: a randomized controlled trial. JAMA, 304(8), 875–880.', url: 'https://pubmed.ncbi.nlm.nih.gov/20736471/' },
  beheshti: { cite: 'Beheshti A, Chavanon ML, Christiansen H (2020). Emotion dysregulation in adults with attention deficit hyperactivity disorder: a meta-analysis. BMC Psychiatry, 20, 120.', url: 'https://pubmed.ncbi.nlm.nih.gov/32164655/' },
  barkleyfischer: { cite: 'Barkley RA, Fischer M (2010). The unique contribution of emotional impulsiveness to impairment in major life activities in hyperactive children as adults. Journal of the American Academy of Child & Adolescent Psychiatry, 49(5), 503–513.', url: 'https://pubmed.ncbi.nlm.nih.gov/20431470/' },
  bangma: { cite: 'Bangma DF, et al. (2019). Financial decision-making in adults with ADHD. Neuropsychology, 33(8), 1065–1077.', url: 'https://pubmed.ncbi.nlm.nih.gov/31343233/' },
  canela: { cite: 'Canela C, et al. (2017). Skills and compensation strategies in adult ADHD: a qualitative study. PLoS One, 12(9), e0184964.', url: 'https://pubmed.ncbi.nlm.nih.gov/28953946/' },
  putten: { cite: 'van der Putten WJ, et al. (2024). Is camouflaging unique for autism? A comparison of camouflaging between adults with autism and ADHD. Autism Research, 17(4), 812–823.', url: 'https://pubmed.ncbi.nlm.nih.gov/38323512/' },
  ginapp: { cite: 'Ginapp CM, et al. (2022). The lived experiences of adults with attention-deficit/hyperactivity disorder: a rapid review of qualitative evidence. Frontiers in Psychiatry, 13, 949321.', url: 'https://pubmed.ncbi.nlm.nih.gov/36032220/' },
  toli: { cite: 'Toli A, Webb TL, Hardy GE (2016). Does forming implementation intentions help people with mental health problems to achieve goals? A meta-analysis. British Journal of Clinical Psychology, 55(1), 69–90.', url: 'https://pubmed.ncbi.nlm.nih.gov/25965276/' },
};
