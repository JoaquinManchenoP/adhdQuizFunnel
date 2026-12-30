/* ============================================================
   Executive Function Check (sub quiz): questions, copy, sources.
   Copy only, no logic. Scoring is in scoring.js.

   24 statements, answered "Not like me".."Exactly like me" on 7 points. Each belongs to
   ONE skill (what is being strained) and ONE life area (where it costs).
   `reverse: true` = "like me" means the skill is working well; there are a
   few so that picking "like me" for everything doesn’t produce a high score.
   `called` / `insight` feed the "What you may have called it" cards, shown
   only for statements the person’s own answers pointed to.

   This is a self-reflection tool written for this site. It is not a
   validated clinical scale and the page says so. Research claims carry
   [source] tags that render as numbered links to SOURCES; every figure was
   checked against the paper’s PubMed abstract on 2026-12-23.
   ============================================================ */

export const QUESTIONS = [
  // ---- Getting started ----
  { skill: 'start', area: 'work', text: "You often know exactly what you need to do, but can’t make yourself start.",
    called: 'Being lazy', insight: 'If you were lazy, it wouldn’t bother you. You wanted to do it and you were stuck, which points to trouble with starting.' },
  { skill: 'time', area: 'work', text: 'Things regularly take much longer than you thought they would.',
    called: 'Being a bad planner', insight: 'If every estimate is too short, every plan built on it falls over. The plan itself may have been fine.' },
  { skill: 'memory', area: 'home', text: 'You walk into a room or open a new tab, then forget why.',
    called: 'Being scatterbrained', insight: 'You had the thought, and something newer pushed it out on the way. It happens to everyone, and more often when your working memory fills up fast.' },
  { skill: 'plan', area: 'money', reverse: true, text: 'You have a reliable system for bills, paperwork and important documents.',
    called: 'Hating admin', insight: 'Without a system, every letter is a new decision about where it goes and what to do with it. That’s a lot of thinking for one envelope.' },
  { skill: 'emotion', area: 'work', text: 'A small setback can throw off the rest of your day.',
    called: 'Being too sensitive', insight: 'Putting a feeling aside so you can carry on is a skill, too. When it’s strained, one awkward email can cost you an afternoon.' },

  { skill: 'hidden', area: 'work', text: 'You rely on last-minute panic to get important things done.',
    called: 'Working well under pressure', insight: 'Panic may be what gets you started. It works, but you pay for it in stress, and there’s no time left to fix mistakes.' },
  { skill: 'start', area: 'home', text: 'A small job, like a phone call or a form, can sit undone for weeks.',
    called: 'Putting things off', insight: 'A five-minute job can be as hard to start as a big one. The longer it waits, the worse you feel about it, and that makes it harder still.' },
  { skill: 'time', area: 'relationships', text: 'People close to you have been annoyed or hurt because you were late.',
    called: 'Being inconsiderate', insight: 'People may think you don’t care. Often it’s a shower that felt like ten minutes and took thirty.' },
  { skill: 'memory', area: 'money', text: "You’ve paid a late fee because a bill slipped your mind.",
    called: 'Being bad with money', insight: 'You had the money and you meant to pay. Once the bill was out of sight, you forgot it.' },
  { skill: 'plan', area: 'home', text: 'You have several projects that are nearly finished but never quite done.',
    called: 'Never finishing anything', insight: 'Once the interesting part is over, only small, dull steps are left. Those can be the hardest ones to push through.' },

  { skill: 'emotion', area: 'relationships', text: "You’ve often said something in the heat of the moment and regretted it soon after.",
    called: 'Having a temper', insight: 'Most people get a second to think before they speak. Yours may be shorter, so the words are out before you’ve had it.' },
  { skill: 'hidden', area: 'relationships', text: 'You hide how hard you have to work to keep up with everyday things.',
    called: 'Having it all together', insight: 'When you hide the effort well, nobody knows to offer help. You may also think you’re the only one who finds this hard.' },
  { skill: 'start', area: 'work', reverse: true, text: 'You can usually begin a boring task without waiting for a deadline.',
    called: 'Having no discipline', insight: 'Dull tasks give you nothing back until they’re done. If you need interest or a deadline to begin, more willpower probably won’t fix it.' },
  { skill: 'time', area: 'home', reverse: true, text: 'You usually leave the house on time without rushing.',
    called: 'Always running behind', insight: 'Leaving on time means timing several small jobs and working backwards. Lose your keys once and everything after it is late.' },
  { skill: 'memory', area: 'relationships', text: 'You lose the thread of a conversation, even with someone you care about.',
    called: 'Not listening', insight: 'To follow a story, you have to remember the start while you hear the end. It’s possible to lose the thread with someone you love.' },

  { skill: 'plan', area: 'work', text: 'Breaking a big task into steps feels like a big task of its own.',
    called: 'Feeling overwhelmed', insight: 'Planning is what breaks a big job into steps. When that part is hard, all you see is the whole job.' },
  { skill: 'emotion', area: 'money', text: 'You buy things on impulse that you later regret or never use.',
    called: 'Having no willpower', insight: 'When you buy on impulse, you get the thing now and the bill later. When later feels far away, now wins, and that happens to sensible people too.' },
  { skill: 'hidden', area: 'health', text: 'Keeping your life in order leaves you too tired for the things you enjoy.',
    called: 'Being tired all the time', insight: 'If ordinary days take constant effort, you may be out of energy by six. Do tell a doctor if you’re always tired, because it has many causes.' },
  { skill: 'start', area: 'health', text: 'You put off appointments, exercise or meals because getting going feels like too much.',
    called: 'Not looking after yourself', insight: 'Nobody chases you to eat lunch or book a check-up. When starting is hard, those are often the first things to go.' },
  { skill: 'time', area: 'health', text: 'You often go to bed much later than you meant to because you lost track of time.',
    called: 'Being a night owl', insight: 'Some people really are night owls. But if you meant to sleep at eleven and looked up at one, you may have lost track of the evening.' },

  { skill: 'memory', area: 'work', reverse: true, text: 'You can follow several spoken instructions without writing them down.',
    called: 'Not paying attention', insight: 'By the third instruction, the first may be gone. Write them down, or ask for them in a message.' },
  { skill: 'plan', area: 'money', text: "You keep paying for things you don’t use because you never get round to cancelling them.",
    called: 'Being careless', insight: 'To cancel a subscription, you have to find the login, the page and the right moment. With no deadline, it’s easy to leave it another month.' },
  { skill: 'emotion', area: 'health', reverse: true, text: "When you’re upset, you can usually calm down fairly quickly.",
    called: 'Overreacting', insight: 'Calming down takes effort, and it uses the same skills you’ve been using all day. By evening there may not be much left.' },
  { skill: 'hidden', area: 'health', text: "You’ve called yourself lazy or careless about things you were really trying to do.",
    called: 'Just being honest with yourself', insight: 'If you try hard and fall short often enough, you start to think it’s your character. Your answers say you were trying.' },
];

/* ---------------- Skills ---------------- */
export const SKILL_ORDER = ['start', 'time', 'memory', 'plan', 'emotion'];
export const SKILLS = {
  start: {
    heading: 'Getting Started', name: 'Getting started',
    visual: 'The wall between knowing what to do and doing it.',
    lines: { low: 'You can usually get going.', moderate: 'Starting is easy on some days and hard on others.', high: 'Getting started is one of the hardest parts for you.' },
    levels: {
      low: 'Dull or vague tasks may still stall you now and then, but most of the time you begin without much of a fight.',
      moderate: 'You probably begin interesting things easily, while the boring or unclear ones wait until something forces you.',
      high: 'You can decide to do something on Monday and still not have begun on Friday. You may spend more energy trying to start than the task itself would take, and nobody sees that part.',
    },
    body: "Starting takes effort before you get anything back. Adults with ADHD score lower on a measure of motivation, and the scores are linked to markers in the brain’s reward pathway [volkow].",
    unseen: "Nobody reminds you about the things you never began, like the course you didn’t apply for or the check-up you didn’t book. Those may be costing you the most.",
    stat: { value: 'Later counts less', text: 'People with ADHD tend to give less weight to rewards that come later. That may be one reason why a deadline next month does nothing, and one tonight gets you moving.', ref: 'jackson' },
    tips: [
      'Make the first step tiny. Open the document, or put one plate in the sink.',
      "Choose your moment in advance: “When I sit down with my coffee, I’ll open the form.”",
      'Set a timer for ten minutes, and let yourself stop when it rings.',
      'Ask someone to sit with you while you begin, in the room or on a call.',
    ],
    plan: 'If I sit down with my first drink of the day, then I open the one task I have been avoiding and work on it for ten minutes.',
  },
  time: {
    heading: 'Managing Time', name: 'Managing time',
    visual: 'How clearly you can see the days ahead.',
    lines: { low: 'You have a fairly good feel for time.', moderate: 'Time gets away from you fairly often.', high: 'Time gets away from you a lot.' },
    levels: {
      low: 'You may lose an hour when something absorbs you, but you mostly arrive when you meant to, and your estimates are about right.',
      moderate: 'Some days go to plan. On others a quick job takes the whole morning, and everything after it is late.',
      high: "It may feel as if there are only two times: now, and not now. Things run over, evenings vanish, and deadlines seem far away until they’re suddenly here.",
    },
    body: "People with ADHD have more trouble judging stretches of time [marx]. In adults the results are mixed, so it isn’t true of everyone [mette]. If it’s true of you, being late doesn’t mean you don’t respect other people’s time.",
    unseen: 'Look at how much of your day goes on catching up, such as rushing, apologising or paying for the faster delivery.',
    stat: { value: 'Even one minute', text: 'Adults with ADHD were further off than other adults when they had to reproduce a stretch of time of a minute or less.', ref: 'barkley01' },
    tips: [
      'Put a clock or a visual timer where you work, wash and get dressed.',
      'Time three things you do every day, and use the real numbers when you plan.',
      'Set an alarm for when you need to leave.',
      'If you think something will take an hour, allow an hour and a half.',
    ],
    plan: 'If I say yes to a time, then I set an alarm straight away for when I need to leave.',
  },
  memory: {
    heading: 'Holding Things in Mind', name: 'Holding things in mind',
    visual: "What you’re trying to hold in your head at once.",
    lines: { low: 'You can usually hold on to what you need.', moderate: 'Things slip your mind fairly often.', high: 'A lot slips your mind before you can use it.' },
    levels: {
      low: "The odd thing slips, mostly when you’re tired or busy, and you tend to catch it in time.",
      moderate: "You lose things most easily when something interrupts you. You may already use notes and reminders, and forget whatever didn’t get written down.",
      high: 'Your head fills up quickly, and whatever is newest pushes something else out. You may spend a lot of the day finding things, reading them again and trying to remember what you were about to do.',
    },
    body: "Working memory is what holds information while you use it. On average, adults with ADHD have moderately more trouble with it, both with things they hear and with things they see [alderson]. It’s different from having a bad memory. You may remember a holiday from ten years ago and forget why you opened the fridge.",
    unseen: "A forgotten birthday can look as if you don’t care, and you may have started to believe that yourself.",
    tips: [
      'Keep one list and one calendar. With two, things get lost between them.',
      'Write it down the moment you think of it.',
      "Leave things where you’ll trip over them, like the parcel by the door or the form on your keyboard.",
      "In conversations that matter, say it back: “So you’d like me to call on Friday?”",
    ],
    plan: 'If I think “I must remember that”, then I stop and write it on my one list before I do anything else.',
  },
  plan: {
    heading: 'Planning and Finishing', name: 'Planning and finishing',
    visual: "What you’ve built so far, and the steps still missing.",
    lines: { low: 'You can usually plan something and finish it.', moderate: 'You can plan and you can finish, but not always both.', high: 'Big tasks are hard to plan and hard to finish.' },
    levels: {
      low: "Large or unclear projects may still slow you down, but they don’t often stop you.",
      moderate: 'Projects tend to go well until the interesting part is over, and then the last few steps wait.',
      high: 'A big task may look like one solid block, with no obvious place to begin. You start more than you finish, and the unfinished things stay in the back of your mind.',
    },
    body: 'Planning is one of the skills where people with and without ADHD differ most consistently [willcutt]. It means choosing what matters, putting the steps in order and coming back to them once the excitement has worn off.',
    unseen: 'Almost done can cost as much as never started. A form you filled in but never sent is still a late form.',
    stat: { value: '12 weeks', text: 'of group training in managing time, organising and planning helped adults with ADHD more than supportive therapy did.', ref: 'solanto' },
    tips: [
      'Write down only the next thing to do. The rest of the plan can wait.',
      'Decide what “done” looks like before you begin, and write it at the top.',
      'Set aside an hour a week just for sending, filing and closing things.',
      'Before you start something new, finish or drop one old thing.',
    ],
    plan: "If it’s Friday at four o’clock, then I pick one nearly finished thing and either send it, close it or drop it.",
  },
  emotion: {
    heading: 'Steadying Emotions', name: 'Steadying emotions',
    visual: 'How calm or rough an ordinary day can be.',
    lines: { low: 'You can usually pause before you react.', moderate: 'You sometimes react before you can stop yourself.', high: 'Your feelings often take over before you can pause.' },
    levels: {
      low: "You still get upset, as everyone does, but there’s often a moment in which you can choose what to do next.",
      moderate: 'On a good day you catch the feeling. On a tired one, something small can turn into something big.',
      high: "Feelings and urges may come fast and at full volume. You may snap at someone or pay for something before you’ve thought about it.",
    },
    body: 'You may not expect emotions in a quiz about executive function, but pausing and calming down use the same skills. Adults with ADHD report much more difficulty with regulating emotions than other adults [beheshti]. In hyperactive children followed into adulthood, reacting on impulse was linked to problems with work and money, beyond what their other ADHD symptoms explained [barkleyfischer].',
    unseen: "Think about what you’ve started to avoid. You may turn down plans or put off difficult conversations because you know how long the feeling lasts.",
    tips: [
      "Name the feeling, out loud or on paper: “I’m embarrassed, not angry.”",
      'Write the reply, then wait twenty minutes before you send it.',
      'Put things in the basket today, and decide tomorrow whether to pay.',
      'Go for a short walk before you answer a hard message.',
    ],
    plan: 'If I feel myself getting angry, then I say “I’ll answer that in ten minutes” and go and get a glass of water.',
  },
};

// Not one of the five skills: what it costs to cover for them. Scored and
// shown separately, never in the skills chart.
export const HIDDEN = {
  heading: 'Your Hidden Effort',
  lines: {
    low: "Keeping up doesn’t cost you much extra.",
    moderate: 'Keeping up costs you more than people realise.',
    high: 'Keeping up costs you a lot, and hardly anyone knows.',
  },
  levels: {
    low: "What people see and what your days cost you seem fairly close. Whatever you do to stay on top of things, it isn’t taking much from the rest of your life.",
    moderate: "You manage, but it takes more work than most people around you realise. In a calm week that’s fine. In a busy one, keeping up may be what tips you over.",
    high: "From outside, you may look as if you’re coping well. Behind that is a lot of planning, panic and catching up. If you’ve ever thought “it can’t be that bad, I manage”, this is what you left out.",
  },
  body: 'Adults with ADHD describe many ways of coping that they invented before they were diagnosed, and coping this well may be one reason ADHD gets noticed late [canela]. They also report hiding their differences to fit in more than other adults do [putten].',
  unseen: 'Some of your ways of coping probably work well. Look for the ones that only work because you panic.',
  tips: [
    "Tell one person what’s hard. Pick someone you don’t have to impress.",
    "Replace one last-minute panic with a date you share: tell a friend you’ll send it to them on Thursday.",
    'If a big push costs you a day of rest afterwards, put that day in the calendar too.',
  ],
};

/* ---------------- Life areas ---------------- */
export const AREAS = {
  work: { name: 'Work and study', text: 'Other people set the deadlines here, so slow starts and last-minute finishes show up first.' },
  home: { name: 'Home and admin', text: 'Nobody else is checking at home, so half-done jobs pile up.' },
  money: { name: 'Money', text: 'Late fees, forgotten subscriptions and impulse buys are easy to miss one at a time. Over a year they add up.' },
  relationships: { name: 'Relationships', text: "Being late or losing the thread can look like not caring. People see what happened, and they can’t see you trying." },
  health: { name: 'Health and rest', text: "A late night or a skipped lunch makes the next day harder, and then it’s easier to skip the next one too." },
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
