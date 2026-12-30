/* ============================================================
   Results page — data file: inattentive type
   Structure/logic lives in js/screens/results/template.js; this file
   is content only. Adding hyperactive-impulsive or combined later
   means adding a sibling file in this same shape (see
   js/screens/results/template.js's SECTION_DEFS for what each field
   feeds) — no code changes.
   Schema per section: hook (required, rendered first) · body ·
   list_items · locked_first_line. Fixed verbatim copy (disclaimer,
   credibility line) lives in ../config.js. Locked HEADINGS are mostly
   identical across all 3 types per the spec table, so they're centralized
   in template.js's SECTION_DEFS (with {type} substitution where the
   table calls for it) rather than repeated in every type's data file —
   the one exception is `special.heading`, below, which is genuinely
   different wording per type, not a substitution.
   Content grounded in DSM-5's inattentive-presentation criteria and the
   well-documented under-diagnosis pattern for this type (quieter
   symptoms, no classroom disruption, lower historical diagnosis rate in
   girls/women). Kept short and plain on purpose — simple sentences,
   no clinical run-ons, no hedging filler.
   ============================================================ */

export const inattentiveData = {
  type: 'inattentive',
  typeLabel: 'Inattentive',

  hero: {
    image: 'assets/quiz-art/inattentive-hero.svg', // drawn by scripts/build-quiz-art.py
    // hook: currently unused by template.js (dead field), kept in sync
    // with the reference's own hero subtitle anyway for consistency.
    hook: "A closer look at your daily habits, work, growth, and relationships.",
    // locked_sections: the locked version of `sections`, same shape.
    // User-authored, verbatim. Shown until the type guide is purchased.
    locked_sections: [
      {
        heading: "Introduction",
        body: [
          "People with inattentive ADHD often seem calm from the outside. They can come across as quiet and thoughtful, maybe a little dreamy, someone others describe as \"in their own world.\" Inside, it's rarely that peaceful. The restlessness that people expect to see in an ADHD body happens in your head instead. Your thoughts drift away mid-sentence, race ahead of the conversation, or sink into a fog that takes real effort to push through.",
          "This is the type of ADHD defined by trouble with attention, organisation and memory rather than hyperactivity. It can show up as careless mistakes, losing the thread of a conversation, avoiding tasks that need long mental effort, misplacing things, and forgetting the ordinary details of daily life. None of these are dramatic on their own. Together, they can make an ordinary day feel like swimming against a current nobody else seems to notice.",
        ],
      },
      {
        // No heading: continues the Introduction below the image.
        body: [
          "When most people picture ADHD, they picture the child who can't sit still, not the one gazing out of the window. Because inattentive ADHD doesn't disrupt anyone, it often gets mislabelled as laziness or daydreaming. Girls and women are often treated for anxiety or depression first, and men spend years blaming boredom or their personality. One Italian study found that adults went a median of 17 years without treatment. All the while, it's more than distraction. Strong emotions are common, and emotional dysregulation, meaning feelings that hit hard and are slow to settle, may affect up to 70% of adults with ADHD.",
          "That's why many people with inattentive ADHD go years thinking their traits are character flaws, until someone names them. When that moment comes, it often brings relief and grief together: relief at learning they were never lazy, and grief for the time spent believing they were. For many, it's the first time their life starts to make sense.",
        ],
      },
    ],
    // sections: the UNLOCKED version. User-authored intro copy, verbatim.
    // Renders above the pattern-strength chart.
    sections: [
      {
        heading: "Introduction",
        body: [
          "People with inattentive ADHD often seem calm from the outside. They can come across as quiet and thoughtful, maybe a little dreamy, someone others describe as \"in their own world.\" Inside, it's rarely that peaceful. The restlessness that people expect to see in an ADHD body happens in your head instead. Your thoughts drift away mid-sentence, race ahead of the conversation, or sink into a fog that takes real effort to push through.",
          "This is the type of ADHD defined by trouble with attention, organisation and memory rather than hyperactivity. It can show up as careless mistakes, losing the thread of a conversation, avoiding tasks that need long mental effort, misplacing things, and forgetting the ordinary details of daily life. None of these are dramatic on their own. Together, they can make an ordinary day feel like swimming against a current nobody else seems to notice.",
        ],
      },
      {
        heading: "Easy to Miss",
        body: [
          "When most people picture ADHD, they picture the child who can't sit still. Inattentive ADHD is the child gazing out of the window, the homework left on the kitchen table, the adult who always seems a little scattered. Because it doesn't disrupt anyone, it often gets mislabelled as laziness, shyness or daydreaming, sometimes for decades. One Italian study found that adults went a median of 17 years without treatment.",
          "Girls and women show the inattentive type more often, and many learn early to hide it behind a polished surface: organised on the outside, scrambling underneath. They are often treated for anxiety or depression first. Hormone changes can make symptoms worse, around periods and through puberty, pregnancy and menopause. Men are missed too. Many spend years blaming boredom or their personality, feeling like an outsider without knowing why.",
        ],
      },
      {
        heading: "More Than Distraction",
        body: [
          "Inattentive ADHD isn't only about attention. Strong emotions are common, even though they aren't part of the official criteria. Frustration, guilt and a sharp sensitivity to criticism can come with it, and emotional dysregulation, meaning feelings that hit hard and are slow to settle, may affect up to 70% of adults with ADHD. Some people also experience hyperfocus, where they lock so deeply onto one task that hours pass, meals get skipped and everything else fades.",
          "For others, \"distracted\" doesn't quite fit. They feel slowed down instead: foggy, drowsy, losing a thought halfway through. This cluster now has its own name, cognitive disengagement syndrome. It overlaps with inattentive ADHD, but researchers increasingly treat it as something separate.",
          "How much any of this matters depends on where you are. Disorganisation that's crippling in a desk job can matter far less in an active, fast-moving one. Much of the struggle comes from the fit between you and your surroundings, not from anything wrong with who you are.",
          "That's why many people with inattentive ADHD go years thinking their traits are character flaws, until someone names them. When that moment comes, it often brings relief and grief together: relief at learning they were never lazy, and grief for the time spent believing they were. For many, it's the first time their life starts to make sense.",
        ],
      },
    ],
  },

  areas: {
    // Section 1 content: user-authored "Your 5 Inattentive Traits,
    // Measured" copy — 2-paragraph intro, 5 named trait write-ups (each
    // with a "what helps" tip), then a "why no two minds look the same"
    // subsection introducing 12 character traits. Tooltip strings below
    // are shortened restatements of each trait's own description, kept
    // to match this product's existing one-line tooltip length.
    hook: "These five scales are the foundation of your results, and your profile comes directly from where you land on each one. Together they cover the five areas most closely linked to inattentive ADHD: how you aim your attention, hold information, get started, track time and manage mental energy.",
    body: [
      "The percentages matter more than the labels. They show whether an area is a challenge for you and how big a challenge it is. A score near the high end is probably something you deal with every day, like the email you've opened four times and still haven't answered. A score near the middle may only show up when you're stressed, bored or short on sleep.",
    ],
    tooltips: {
      impulsivity: "Whether you can point your attention where you want it, not just whether you have it.",
      overload: "How much you can hold in your head while you're using it.",
      paralysis: "The gap between knowing you need to start and actually starting.",
      time: "How accurately you sense time passing and how real deadlines feel.",
      emotion: "How fast you get mentally tired, foggy or under-stimulated.",
    },
    traits: [
      {
        name: "Attention Regulation",
        description: "This scale isn't about whether you can pay attention. It's about whether you can point your attention where you want it. People who score high here usually don't lack attention. They struggle to steer it. They can drift off five minutes into a meeting and then lose four hours to something that caught their interest.",
        tip: "Treat focus like a tap you can't fully control and shape the environment around it. Close the other tabs, put your phone in another room, and do your hardest work at the time of day you're sharpest.",
      },
      {
        name: "Working Memory",
        description: "This is how much you can hold in your head while you're using it. High scores look like walking into a room and forgetting why, losing your place mid-sentence, or reading the same paragraph three times.",
        tip: "Get things out of your head. Write everything down the moment it occurs to you, in one place, every time. If it isn't written down, assume it's gone.",
      },
      {
        name: "Task Initiation",
        description: "This is the gap between knowing you need to do something and actually starting it. It's where the word \"lazy\" often gets wrongly applied. You do want to do the task. Starting just feels impossible.",
        tip: "Make the first step almost too small to count, like \"open the doc\" instead of \"write the report.\" Starting is the hard part, and keeping going is usually easier once you've begun.",
      },
      {
        name: "Time Perception",
        description: "This is how accurately you sense time passing and how real future deadlines feel to you. People who score high here often describe only two kinds of time: \"now\" and \"not now.\" A deadline feels abstract until suddenly it's an emergency.",
        tip: "Make time visible. Use timers you can see, and a clock in your line of sight instead of on your phone. Break big deadlines into checkpoints that fall inside your \"now.\"",
      },
      {
        name: "Mental Energy",
        description: "This is how fast you get mentally tired, foggy or under-stimulated. Inattention often feels less like being \"hyper\" and more like moving through water: slow, sleepy, and running out of steam on tasks that don't interest you.",
        tip: "Pair dull tasks with something stimulating, like music, a change of location, or a body double (someone who works alongside you while you do the task). Plan rest before you crash, not after.",
      },
    ],
    traits12_heading: "Why No Two Inattentive Minds Look the Same",
    traits12_intro: [
      "Your five core scales explain a lot. They don't explain why your experience can feel so different from someone else's, even with similar scores. One person turns deep focus into a career. Another spends years hiding their struggles and burns out. That's what these 12 character traits capture.",
      "They aren't symptoms. They're the qualities that decide how your inattentive traits play out in daily life: how you bounce back from setbacks, how hard you are on yourself, how you react to criticism, and which workarounds you've already built without noticing.",
    ],
    // {name, description} pairs — rendered by template.js's traitNameGrid
    // as a glossary (bold name, plain description), not the bold-whole-
    // line treatment used elsewhere on this page for standalone statements.
    // Published figures for adults with ADHD (all presentations, not only
    // inattentive), shown on the trait gauges. `pct` is the published mean
    // rescaled to 0-100: (mean - min) / (max - min). `structure` is a share
    // of people, not a mean, so it has its own `label`. `measure` is the
    // closest thing the study asked, not our question. `interest` has no
    // `average`: no usable published figure was found.
    // Reference only: the sources are not shown on the page.
    average_sources: {
      strengths: { label: "Hargitai et al. (2025), Psychological Medicine. 200 adults with ADHD.", url: "https://doi.org/10.1017/S0033291725101232" },
      selfCompassion: { label: "Beaton et al. (2022), Journal of Clinical Psychology. 543 adults with ADHD.", url: "https://doi.org/10.1002/jclp.23354" },
      masking: { label: "van der Putten et al. (2024), Autism Research. 105 adults with ADHD.", url: "https://doi.org/10.1002/aur.3099" },
      mindWandering: { label: "Mowlem et al. (2019), Journal of Attention Disorders. 79 adults with ADHD.", url: "https://doi.org/10.1177/1087054716651927" },
      reminders: { label: "Harris Interactive survey (2008), published by ADDA.", url: "https://add.org/national-survey-reveals-impact-of-adhd-in-adults/" },
    },
    traits12: [
      { key: "hyperfocus", average: { pct: 65, source: "strengths", measure: "“hyperfocus”, 4.92 on a 1–7 scale" }, name: "Hyperfocus", description: "how deeply you can lock in when something grabs you, and how hard it is to pull yourself out." },
      { key: "curiosity", average: { pct: 77, source: "strengths", measure: "“inquisitive”, 5.60 on a 1–7 scale" }, name: "Curiosity", description: "how strongly new ideas and rabbit holes pull at you." },
      { key: "creative", average: { pct: 68, source: "strengths", measure: "“creative”, 5.08 on a 1–7 scale" }, name: "Creative Thinking", description: "how often your wandering mind makes unexpected connections." },
      { key: "interest", name: "Interest-Driven Motivation", description: "how much your output depends on interest, novelty, challenge or urgency rather than importance." },
      { key: "sensitivity", average: { pct: 68, source: "strengths", measure: "“sensitive”, 5.08 on a 1–7 scale" }, name: "Emotional Sensitivity", description: "how intensely you feel criticism, rejection or the sense that you've let someone down." },
      { key: "selfCompassion", average: { pct: 31, source: "selfCompassion", measure: "Self-Compassion Scale, 2.57 on a 1–6 scale" }, name: "Self-Compassion", description: "how you talk to yourself after you miss something." },
      { key: "resilience", average: { pct: 67, source: "strengths", measure: "“perseverant”, 5.04 on a 1–7 scale" }, name: "Resilience", description: "how quickly you recover after a bad week or a dropped ball." },
      { key: "masking", average: { pct: 34, source: "masking", measure: "Camouflaging questionnaire, 75.5 on a 25–175 scale" }, name: "Masking", description: "how much effort you spend looking \"on top of it.\"" },
      { key: "overwhelm", average: { pct: 46, source: "strengths", measure: "“stress resistant”, 3.75 on a 1–7 scale" }, name: "Overwhelm Threshold", description: "how much input you can take (noise, tasks, messages) before you shut down." },
      { key: "innerRestlessness", average: { pct: 62, source: "mindWandering", measure: "Mind Excessively Wandering Scale, 27.72 on a 0–45 scale" }, name: "Inner Restlessness", description: "the mental fidgeting that goes on even when you look calm." },
      { key: "structure", average: { pct: 80, source: "reminders", measure: "share who have used visual reminders (4 out of 5)", label: "80% use reminders" }, name: "Structure Reliance", description: "how much routines and external systems keep you functioning." },
      { key: "bigPicture", average: { pct: 70, source: "strengths", measure: "“seeing connections”, 5.17 on a 1–7 scale" }, name: "Big-Picture Thinking", description: "how naturally you see patterns and possibilities while the details slip past you." },
    ],
    // Carries the spirit of the user's "unlock the Full Report" teaser
    // line, without the fabricated sample-size figure — see chat/memory
    // note on not inventing a stat with no real data behind it.
    locked_first_line: "Your personal scores, plus the strategies matched to your highest-impact areas, are in the Full Report.",
  },

  // "Your Career" section (template.js's renderAreas). User-authored copy:
  // 2 intro paragraphs, then 4 titled lists, each item {title, text}.
  // In Career and Growth, the last 4 items of every list that has 10, except
  // `careers`, are drafts written to match, based on published findings about
  // adults with ADHD. Not user-authored; review before launch.
  career: {
    intro: [
      "You can spend four hours on a problem that caught your interest and four days avoiding a ten-minute form. How important something is rarely decides whether you focus on it. Interest does, or a deadline close enough to feel. When one of those is there, people are often surprised by how much you get done.",
      "From the outside, you can look distant or slow to get going. Inside, there's usually plenty happening: three ideas, a half-remembered errand and a better way to do the thing you haven't started. You do your best thinking alone, and a day of meetings can use up the attention you needed for the work.",
    ],
    strengths: [
      { title: "Deep Focus", text: "When a subject grabs you, you can stay with it long after others would have stopped." },
      { title: "Original Thinking", text: "Your mind wanders into unrelated territory and sometimes comes back with a connection nobody else made." },
      { title: "Curiosity", text: "You follow questions further than the task requires, which gives you an unusually wide range of knowledge." },
      { title: "Problem Solving", text: "A puzzle without an obvious answer wakes you up, while an easy one may barely register." },
      { title: "Clear Head in a Crunch", text: "Urgency settles the question of what to do first, so you often work best when time is short." },
      { title: "Independent Work", text: "Given a quiet space and an interesting problem, you need little company to make progress." },
      { title: "Dry Humor", text: "A well-timed remark from you can take the weight off a long, tense day." },
      { title: "Readiness to Help", text: "When a colleague gets stuck, their problem can be easier to focus on than your own list." },
      { title: "Big-Picture View", text: "You often see how the pieces fit together before the details are settled." },
      { title: "Resourcefulness", text: "After years of working around your own attention, you're good at finding another way in." },
    ],
    weaknesses: [
      { title: "Trouble Getting Started", text: "You can know exactly what to do, want it finished and still not begin." },
      { title: "Losing Track of Time", text: "Twenty minutes and two hours can feel alike, which makes estimates and deadlines harder to manage." },
      { title: "Missed Details", text: "Small errors slip through when work is repetitive, even when you understand it perfectly well." },
      { title: "Unfinished Projects", text: "The start is exciting and the last ten percent rarely is, so good work can stall near the end." },
      { title: "Slow Recovery From Interruptions", text: "One quick question can cost you far more time than it took to answer." },
      { title: "Social Fatigue", text: "Following group conversations takes effort, and you may drift off or go quiet before they end." },
      { title: "Forgotten Instructions", text: "Something agreed in the hallway can be gone before you're back at your desk." },
      { title: "Unclear Priorities", text: "When every task looks equally important, you may start with the easiest or the loudest." },
      { title: "Juggling Projects", text: "With several things open at once, one of them tends to slip out of sight." },
      { title: "Uneven Output", text: "A brilliant Tuesday can be followed by a Wednesday where very little moves." },
    ],
    careers: [
      { title: "Software Developer", text: "Solve contained problems and find out within seconds whether your idea worked." },
      { title: "Data Analyst", text: "Turn curiosity into a job by chasing questions through data until a pattern appears." },
      { title: "Systems Administrator", text: "Keep systems running behind the scenes, where a fault tells you exactly what needs attention." },
      { title: "QA Tester", text: "Use your eye for the unexpected to find what breaks before customers do." },
      { title: "Graphic Designer", text: "Work visually on changing briefs, with every adjustment showing its result straight away." },
      { title: "Video Editor", text: "Shape footage on your own, absorbed in sound, image and timing." },
      { title: "Writer or Editor", text: "Explore new subjects and put scattered thoughts on a page, where you can rearrange them." },
      { title: "Mechanic", text: "Diagnose a different fault each time, with the problem sitting right in front of you." },
      { title: "Electrician", text: "Move between sites and tasks, following clear steps toward a result you can switch on." },
      { title: "Chef", text: "Let orders and timers set the pace, finishing one short, creative task after another." },
    ],
    work_styles: [
      { title: "Interesting Problems", text: "You do your strongest work when the subject itself gives you a reason to pay attention." },
      { title: "Short Deadlines", text: "Several small checkpoints work better for you than one large deadline months away." },
      { title: "Fast Feedback", text: "Seeing results quickly keeps you engaged and catches mistakes while they're easy to fix." },
      { title: "Written Instructions", text: "Tasks on paper or a screen stay put, so you don't have to carry them in your head." },
      { title: "Protected Quiet Time", text: "Long stretches without calls or messages give your focus time to build." },
      { title: "Freedom With Structure", text: "You like choosing how to do the work, as long as someone else helps define what and when." },
      { title: "Regular Check-Ins", text: "A short weekly talk about what matters most keeps your effort pointed the right way." },
      { title: "Varied Tasks", text: "Moving between a few kinds of work keeps a long week from going flat." },
      { title: "Flexible Hours", text: "You do better when demanding work can wait for the hours you're most alert." },
      { title: "One Thing at a Time", text: "Finishing a task before the next one arrives suits you better than juggling five." },
    ],
  },

  // "Growth" section (template.js's renderGrowth). User-authored copy:
  // 2 intro paragraphs, then titled lists ({heading, icon, items}), laid
  // out like the Career section.
  growth: {
    intro: [
      "You learn by following whatever catches your attention. You might look up one small thing before bed and surface an hour later knowing how lighthouses work, with the original question still unanswered. Knowledge gathers this way, in odd corners, and people are often surprised by what you know.",
      "Ordinary things are harder to hold on to. You walk into the kitchen and forget why, or reply to a message in your head and find out a week later that you never sent it. You cared the whole time. The thought simply slipped away when the next one arrived. A new notebook gets three careful pages, then joins the others in the drawer.",
    ],
    lists: [
      {
        heading: "Your Strengths",
        icon: "ok",
        items: [
          { title: "Wide-Ranging Curiosity", text: "You collect interests the way other people collect receipts, and an old one often turns out to be useful." },
          { title: "Unexpected Connections", text: "Your mind drifts between subjects, so you sometimes spot a link that a straighter path would miss." },
          { title: "Deep Absorption", text: "When something truly interests you, hours pass and the rest of the room disappears." },
          { title: "Rich Inner World", text: "A long train ride with nothing to do rarely feels empty, because your thoughts keep you company." },
          { title: "Quiet Noticing", text: "You may miss the instructions and still catch the change in someone's voice." },
          { title: "Willingness to Begin Again", text: "You've restarted enough habits to know that a lapse doesn't have to be the end." },
          { title: "Sense of Humor", text: "You can turn the phone you lost in the fridge into a story worth telling." },
          { title: "Empathy", text: "Knowing how it feels to struggle quietly can make you gentle with others who do." },
          { title: "Playful Imagination", text: "You can picture ten versions of a plan before anyone has agreed on the first." },
          { title: "Spontaneity", text: "A sudden change of plan can feel like an open door rather than a problem." },
        ],
      },
      {
        heading: "Your Weaknesses",
        icon: "warn",
        locked_free: 4,
        locked_copy: "Get your personal profile to see {n} more weaknesses.",
        items: [
          { title: "Trouble Starting", text: "A five-minute task can sit on your list for three weeks, growing heavier each day." },
          { title: "Slipping Details", text: "Keys, names and appointments vanish when nothing in front of you brings them back to mind." },
          { title: "Drifting Mid-Conversation", text: "You nod, realize you missed the last minute and hope nobody asks what you think." },
          { title: "Fading Interest", text: "Once something stops being new, continuing takes far more effort than starting did." },
          { title: "Misjudging Time", text: "You have ten minutes before leaving, start one quick thing and end up running late." },
          { title: "Harsh Self-Talk", text: "After years of hearing \"just focus,\" you may call yourself lazy when you're actually stuck." },
          { title: "Lingering Feelings", text: "A small disappointment in the morning can still color the whole evening." },
          { title: "Growing Piles", text: "Things stay out on the table because putting them away can mean forgetting they exist." },
          { title: "Late Nights", text: "Your mind often wakes up just as the day ends, and sleep gets pushed back again." },
          { title: "Saying Yes Too Soon", text: "You agree because it sounds interesting, then remember everything else you promised." },
        ],
      },
      {
        heading: "What Energizes You",
        icon: "energy",
        locked_card: false, // blurred, but no unlock card: Growth keeps two cards (weaknesses, What Drains You)
        locked_copy: "Get your personal profile to see {n} things that give you energy.",
        items: [
          { title: "New Interests", text: "The first days with a fresh subject bring a focus that feels almost effortless." },
          { title: "Unhurried Time Alone", text: "An afternoon without plans lets your thoughts wander and settle at their own pace." },
          { title: "Visible Progress", text: "Crossing off one small step makes the next one easier to face." },
          { title: "Gentle Company", text: "Someone working quietly beside you can make a dreaded task feel possible." },
          { title: "Movement", text: "A walk often loosens the idea that wouldn't come while you sat at your desk." },
          { title: "Meaningful Conversation", text: "One person and a subject you both love can hold your attention for hours." },
          { title: "Music", text: "The right playlist can carry you through the dishes, the laundry and a dull email." },
          { title: "A Change of Scene", text: "A café table or a different room can wake up a task that had gone stale." },
          { title: "Making Things", text: "Cooking, drawing or fixing something gives your thoughts a place to land." },
          { title: "A Good Night's Sleep", text: "After proper rest, the same list looks shorter and starting feels lighter." },
        ],
      },
      {
        heading: "What Drains You",
        icon: "drain",
        locked_copy: "Get your personal profile to see {n} things that wear you out.",
        items: [
          { title: "Life Admin", text: "Forms, bills and appointments ask for many small steps and give little back." },
          { title: "Constant Interruptions", text: "Each time you're pulled away, you have to find your place all over again." },
          { title: "Long Explanations", text: "By the fourth spoken instruction, the first has usually gone." },
          { title: "Background Noise", text: "A nearby conversation can be as loud in your mind as the one you're in." },
          { title: "Too Many Choices", text: "When everything seems equally urgent, you can spend the evening deciding and do none of it." },
          { title: "Looking Attentive", text: "Holding eye contact and nodding on cue can take the energy you needed for listening." },
          { title: "Repetition", text: "Doing the same small thing over and over can tire you more than something hard." },
          { title: "Waiting Around", text: "An appointment at three can take over the day, because nothing else feels safe to start." },
          { title: "Criticism", text: "One careless comment can replay for hours and take the afternoon with it." },
          { title: "Seeming Organized", text: "Holding everything together in front of others can leave little of you for the evening." },
        ],
      },
    ],
  },

  // "Your Relationships" section (Section Four). User-authored copy, same shape as `growth`.
  relationships: {
    intro: [
      "You can remember the song that was playing the night you met someone and still forget their birthday. With the people you love, your attention works the way it does everywhere else. When you're together and the conversation is good, you're fully there: curious, warm and often very funny. When life gets busy, they can slip out of view. They don't matter less. Nothing in front of you is bringing them back to mind.",
      "From the outside, this can look like you don't care. A friend sees the message you read and never answered. A partner notices you drifting while they tell you about their day. Inside, you're often carrying a quiet guilt about every reply you owe, and the longer one waits, the harder it is to send. The people who understand this tend to become the people you keep for life.",
    ],
    lists: [
      {
        heading: "Your Strengths",
        icon: "ok",
        items: [
          { title: "Full Presence", text: "When someone says something that catches you, you listen so closely that they feel truly heard." },
          { title: "Loyalty", text: "Once someone has earned your trust, you stay, even through years of patchy contact." },
          { title: "Fresh Ideas", text: "You'd rather try the new place across town than repeat the same Friday night again." },
          { title: "Acceptance", text: "Having been misread yourself, you rarely judge other people for their quirks." },
          { title: "Deep Conversations", text: "One person and one good subject can keep you talking until the café closes." },
          { title: "Picking Up Where You Left Off", text: "Months can pass and you'll slip back into a friendship as if no time has gone by." },
          { title: "Warm Humour", text: "You can lighten someone's bad day without making light of it." },
          { title: "Noticing Moods", text: "You may miss the plan but still catch the moment someone's tone changes." },
          { title: "Generous Help", text: "When a friend is in trouble, their problem gets your full attention." },
          { title: "Openness", text: "Once you understand your own brain, you can talk about it honestly, which invites others to be honest too." },
        ],
      },
      {
        heading: "Your Weaknesses",
        icon: "warn",
        locked_free: 2,
        locked_copy: "Get your personal profile to see {n} more weaknesses.",
        items: [
          { title: "Unsent Replies", text: "You answer the message in your head, then find it a week later, still waiting." },
          { title: "Drifting While Listening", text: "You're nodding along and realise the last few sentences have gone." },
          { title: "Forgotten Dates", text: "Birthdays and anniversaries pass unnoticed unless a reminder catches them first." },
          { title: "Clutter in Shared Spaces", text: "A partner can feel they're always tidying up after you, even though you never meant it that way." },
          { title: "Out of Sight, Out of Mind", text: "Friends who aren't in front of you can fade from view, however much you love them." },
          { title: "Running Late", text: "Being ten minutes behind becomes the thing people expect from you, and that stings." },
          { title: "Uneven Attention", text: "A partner can feel like the centre of your world one week and an afterthought the next." },
          { title: "Avoiding Hard Talks", text: "Difficult conversations get put off, the same way dull tasks do." },
          { title: "Taking Comments to Heart", text: "A small remark from someone close can feel like a verdict on the whole relationship." },
          { title: "Uneven Mental Load", text: "A partner can end up holding every date and errand, and resentment can build quietly on both sides." },
        ],
      },
      {
        heading: "What You Need From People",
        icon: "people",
        locked_copy: "Get your personal profile to see {n} things you need from the people around you.",
        items: [
          { title: "Patience With Slow Replies", text: "Knowing that silence means distraction, not distance, takes the pressure off." },
          { title: "Direct Requests", text: "“Can you call the plumber on Thursday?” works far better than a hint." },
          { title: "Written Plans", text: "A shared calendar or a quick text holds what a spoken plan can't." },
          { title: "Gentle Reminders", text: "A nudge without a sigh helps you show up the way you meant to." },
          { title: "One-to-One Time", text: "Time with just one person lets you focus on them instead of the noise." },
          { title: "No Keeping Score", text: "Measuring love by remembered dates misses how much you actually care." },
          { title: "Room to Recharge", text: "After a busy social day, time alone is rest, not rejection." },
          { title: "Kind, Clear Feedback", text: "You hear criticism best when it's about the thing you did, not who you are." },
          { title: "Doing Things Together", text: "Cooking, walking or building something side by side keeps you present more easily than sitting and talking." },
          { title: "Someone Who Gets It", text: "A person who understands your brain doesn't take your quirks personally, and that changes everything." },
        ],
      },
    ],
  },

  // "Emotional Regulation" section (Section Five). User-authored copy, same shape as `growth`.
  emotions: {
    intro: [
      "Inattentive ADHD is usually described as a problem with attention, but for many adults the hardest part is how their feelings behave. Emotions arrive quickly, land heavily and take longer than expected to settle. A short email from your manager can colour the whole afternoon. A friend's flat “ok” can start a long search for what you did wrong. Researchers call this emotional dysregulation. Studies find it in roughly a third to 70% of adults with ADHD, yet it still isn't part of the official diagnostic criteria.",
      "It isn't a flaw in your character. Brain imaging research suggests two things are going on: the emotional alarm system reacts more strongly, and the control systems that would normally calm it down have to work harder. So feelings land faster, and it takes longer to step back, put them in proportion and move on. Add years of hearing “just try harder”, and many people with inattentive ADHD end up with a sharp inner critic and a strong fear of letting others down. The other side is real too. The same sensitivity makes you perceptive, compassionate and quick to understand someone else's pain.",
    ],
    lists: [
      {
        heading: "Your Strengths",
        icon: "ok",
        items: [
          { title: "Deep Empathy", text: "You know what it's like to struggle quietly, so you notice when others do." },
          { title: "Emotional Honesty", text: "Your feelings are rarely hidden, which makes you easy to trust." },
          { title: "Infectious Enthusiasm", text: "When something delights you, the people around you feel it too." },
          { title: "Reading the Room", text: "You often sense tension in a room before anyone says a word." },
          { title: "Sense of Humour", text: "You can find the funny side of a hard day, which helps you and everyone around you." },
          { title: "Kindness About Mistakes", text: "You're often far gentler about other people's slip-ups than your own." },
          { title: "Creative Expression", text: "Strong feelings can turn into writing, music or art with real depth." },
          { title: "Self-Knowledge", text: "Years of watching your own ups and downs give you a detailed map of your inner life." },
          { title: "Quiet Courage", text: "You've felt overwhelmed often enough to know you can keep going while feeling it." },
          { title: "Sense of Fairness", text: "Even a small injustice can move you to speak up." },
        ],
      },
      {
        heading: "Your Weaknesses",
        icon: "warn",
        locked_free: 2,
        locked_copy: "Get your personal profile to see {n} more weaknesses.",
        items: [
          { title: "Rejection Sensitivity", text: "A late reply or a neutral tone can feel like proof that someone is upset with you." },
          { title: "Slow to Settle", text: "A small disappointment in the morning can still be with you at bedtime." },
          { title: "Harsh Inner Critic", text: "One mistake can open a list of every other mistake you've ever made." },
          { title: "Sudden Overwhelm", text: "Too many demands at once can tip you from coping to shutting down within minutes." },
          { title: "Quick Frustration", text: "When something won't work, irritation can arrive long before patience does." },
          { title: "Replaying Conversations", text: "Hours later, you're still going over what you said, looking for the moment it went wrong." },
          { title: "Fear of Disappointing People", text: "You may say yes, overwork or stay quiet just to avoid letting someone down." },
          { title: "Shame Around Tasks", text: "The undone task stops being a task and starts to feel like a judgement on who you are." },
          { title: "Emotional Exhaustion", text: "Holding it together in public can leave nothing for the evening." },
          { title: "Mood Tied to Progress", text: "A productive day lifts you, and an unproductive one can drag you down with it." },
        ],
      },
      {
        heading: "What Helps You Settle",
        icon: "settle",
        locked_copy: "Get your personal profile to see {n} things that help you settle.",
        items: [
          { title: "Naming the Feeling", text: "Saying “I'm overwhelmed” out loud takes some of its power away." },
          { title: "A Short Pause", text: "Waiting ten minutes before replying keeps a strong reaction from becoming one you regret." },
          { title: "Movement", text: "A brisk walk can clear a feeling that thinking only made heavier." },
          { title: "Checking the Story", text: "Asking “what else could this mean?” softens the worst-case reading." },
          { title: "Talking It Through", text: "One trusted person can put a feeling back in proportion within minutes." },
          { title: "Writing It Down", text: "Getting the spiral onto paper stops it looping in your head." },
          { title: "One Next Step", text: "Shrinking an overwhelming task to a single action lowers the pressure straight away." },
          { title: "Food and Sleep", text: "Many bad evenings are really hungry or tired ones, and treating them that way helps." },
          { title: "Kinder Self-Talk", text: "Speaking to yourself the way you'd speak to a friend quietens the inner critic." },
          { title: "Professional Support", text: "Therapy, coaching or treatment can teach regulation skills that are hard to build alone." },
        ],
      },
    ],
  },
  // Executive Dysfunction (Section Six). Copy approved by the user on
  // 2026-12-23; every research claim is sourced in .build/research.md
  // (peer-reviewed studies, research institutes and hospitals only).
  // `areas` are scored from the saved pattern scores: `key` is the
  // pcts key (paralysis / time / overload); `name` starts the level line.
  executive: {
    intro: [
      "You know exactly what needs doing. The email is short, the form takes five minutes, and still you can't make yourself start. Then a deadline appears and suddenly you can work for hours without a break. This gap between knowing and doing is what people mean by executive dysfunction. Executive functions are the mental skills that help you manage your thoughts and actions, such as planning and holding information in mind. Executive dysfunction is one of the key features of ADHD, and it isn't laziness or a lack of care.",
      "Research helps explain why it feels this way. In adults with ADHD, lower motivation has been linked to differences in the brain's reward system, and rewards that are far away tend to feel smaller than they are. This may be why a task due next month can feel impossible today. Studies also find that many adults with ADHD judge time less accurately and hold less in mind at once. People often struggle far more in everyday life than lab tests show. These are practical problems, and practical tools help.",
    ],
    lists: [
      {
        heading: "Your Strengths",
        icon: "ok",
        items: [
          { title: "Deadline Energy", text: "When time runs short, you can do in one evening what others spread across a week." },
          { title: "Instant Momentum", text: "When a task catches your interest, you're halfway through before others have finished planning." },
          { title: "Creative Workarounds", text: "Standard systems rarely fit you, so you've learned to build your own." },
          { title: "Improvisation", text: "When a plan falls apart, you can make a new one on the spot." },
          { title: "Seeing the Shortcut", text: "You often spot the quickest route to the finish that careful planners miss." },
          { title: "Strong Finishes", text: "With the finish line in sight, you can pull scattered pieces into something good." },
          { title: "Bursts of Productivity", text: "On a good day, you can clear a backlog in a few focused hours." },
          { title: "Flexible Thinking", text: "You adjust quickly when priorities change halfway through the day." },
          { title: "Spotting Wasted Effort", text: "Dull routines bother you, so you notice when a process could be simpler." },
          { title: "Knowing What Works for You", text: "Years of trial and error have shown you which tricks keep you on track." },
        ],
      },
      {
        heading: "Your Weaknesses",
        icon: "warn",
        locked_free: 2,
        locked_copy: "Get your personal profile to see {n} more weaknesses.",
        items: [
          { title: "Stuck Before the First Step", text: "You can sit in front of a task for an hour, wanting to begin and not beginning." },
          { title: "Waiting for Urgency", text: "Until a deadline is close, important tasks can feel strangely impossible to start." },
          { title: "Distant Deadlines", text: "A deadline three weeks away can feel unreal until it's three days away." },
          { title: "Overfull Days", text: "You plan as if everything will go perfectly, so your to-do list rarely fits the day." },
          { title: "Switching Gears", text: "Moving from one task to the next can take a surprising amount of effort." },
          { title: "Holding Steps in Mind", text: "Following several steps in your head is tiring, and one of them often drops out." },
          { title: "The Final Step", text: "The filing, sending or tidying up at the end is often where a job stops." },
          { title: "Lost Essentials", text: "Keys, phone and wallet can vanish in the time it takes to put them down." },
          { title: "Planning Fatigue", text: "Breaking a big project into steps can feel like a project of its own." },
          { title: "Missed Payments", text: "Bills and forms slip through, not because you can't pay, but because you forget." },
        ],
      },
    ],
    areas: [
      {
        key: "paralysis",
        heading: "Getting Started",
        name: "Getting started",
        levels: {
          low: "Your answers suggest that starting tasks is usually manageable for you. You may still stall on the dull or vague ones, but most of the time you can get going without waiting for pressure.",
          moderate: "Your answers suggest that starting is sometimes a real hurdle. Tasks you find interesting are easy to begin, while boring or unclear ones can sit untouched until a deadline forces the issue.",
          high: "Your answers suggest that getting started is one of your biggest daily hurdles. Even tasks you care about can sit untouched for days, and the waiting often feels worse than the task itself.",
        },
        body: [
          "Starting a task asks your brain for effort before it offers any reward. In adults with ADHD, research has linked lower motivation to differences in the brain's reward system, and rewards far in the future tend to feel smaller. So a deadline next month barely registers, while a deadline tonight finally creates enough pressure to begin. This may be part of why interest and urgency often work better for you than willpower alone.",
        ],
        tryLead: "Here are five ways to make starting easier:",
        try: [
          "Shrink the first step until it feels almost too small, such as opening the document.",
          "Make an if-then plan: “If it's 9:00, then I open the report.”",
          "Set a timer for ten minutes and allow yourself to stop when it rings.",
          "Create a nearer deadline by telling someone when you'll send it.",
          "Pair a dull task with something you enjoy, like music or a favourite drink.",
        ],
        closing: "Once you've started, it's often easier to keep going than you expected. The hardest part is usually the first few minutes, so put your effort there.",
      },
      {
        key: "time",
        heading: "Time Awareness",
        name: "Judging time",
        levels: {
          low: "Your answers suggest that you usually have a fair sense of time. You may lose track when you're absorbed in something, but you can generally plan your day and arrive when you meant to.",
          moderate: "Your answers suggest that time slips away from you fairly often. You may misjudge how long tasks take, or look up and find that an hour has gone.",
          high: "Your answers suggest that judging time is a major challenge for you. Tasks often take far longer than planned, and deadlines can seem far away until they're suddenly here.",
        },
        body: [
          "Research shows that people with ADHD often estimate and track time less accurately than others. In adults the findings are mixed, but many studies find real differences in how time is judged and managed. Time can feel like it has only two settings: now and not now. Anything in “not now” is easy to ignore, until it becomes “now” all at once.",
        ],
        tryLead: "Here are five ways to make time easier to see:",
        try: [
          "Use a clock you can see, ideally one that shows time passing, such as an analogue clock or a visual timer.",
          "Write down how long tasks actually take for a week, then use those numbers when you plan.",
          "Add half as much time again to every estimate.",
          "Set alarms for when to leave, not just for when to arrive.",
          "Put every appointment in one calendar and check it at the same time each day.",
        ],
        closing: "Better timekeeping doesn't depend on trying harder. It comes from making time visible, so you don't have to feel it.",
      },
      {
        key: "overload",
        heading: "Keeping Track",
        name: "Keeping track of things",
        levels: {
          low: "Your answers suggest that keeping track of things is mostly manageable for you. Things slip now and then, but you usually notice before they cause real problems.",
          moderate: "Your answers suggest that things slip through the cracks fairly often. You may lose items you use every day, or forget a task the moment something else needs your attention.",
          high: "Your answers suggest that keeping track of tasks, items and details is a constant strain. A lot of your energy may go into finding things, remembering things and fixing what was forgotten.",
        },
        body: [
          "Working memory is the mental space where you hold information while you use it, such as a phone number or the next step in a task. A review of 38 studies found that working-memory differences in ADHD continue into adulthood. When that space fills up quickly, anything you don't write down or see in front of you is easy to lose. It doesn't mean you're careless. It usually means your memory works better with support from outside your head.",
        ],
        tryLead: "Here are five ways to take the load off your memory:",
        try: [
          "Keep one task list and one calendar, and use them every day.",
          "Give your keys, wallet and phone one fixed home near the door.",
          "Write a task down the moment you think of it, before something else arrives.",
          "Break big projects into steps and write each step down.",
          "Set up automatic payments for regular bills.",
        ],
        closing: "The aim isn't to remember more. It's to need to remember less. Every system you put outside your head frees up space for the things you actually want to think about.",
      },
    ],
    areas_locked_copy: "Get your personal profile to see your full results for {n} more areas.",
    note: "This is not a diagnosis. Only a qualified professional can assess ADHD.",
  },
};
