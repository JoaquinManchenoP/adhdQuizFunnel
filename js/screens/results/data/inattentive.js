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
    ],
    weaknesses: [
      { title: "Trouble Getting Started", text: "You can know exactly what to do, want it finished and still not begin." },
      { title: "Losing Track of Time", text: "Twenty minutes and two hours can feel alike, which makes estimates and deadlines harder to manage." },
      { title: "Missed Details", text: "Small errors slip through when work is repetitive, even when you understand it perfectly well." },
      { title: "Unfinished Projects", text: "The start is exciting and the last ten percent rarely is, so good work can stall near the end." },
      { title: "Slow Recovery From Interruptions", text: "One quick question can cost you far more time than it took to answer." },
      { title: "Social Fatigue", text: "Following group conversations takes effort, and you may drift off or go quiet before they end." },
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
        ],
      },
      {
        heading: "Your Weaknesses",
        icon: "warn",
        items: [
          { title: "Trouble Starting", text: "A five-minute task can sit on your list for three weeks, growing heavier each day." },
          { title: "Slipping Details", text: "Keys, names and appointments vanish when nothing in front of you brings them back to mind." },
          { title: "Drifting Mid-Conversation", text: "You nod, realize you missed the last minute and hope nobody asks what you think." },
          { title: "Fading Interest", text: "Once something stops being new, continuing takes far more effort than starting did." },
          { title: "Misjudging Time", text: "You have ten minutes before leaving, start one quick thing and end up running late." },
          { title: "Harsh Self-Talk", text: "After years of hearing \"just focus,\" you may call yourself lazy when you're actually stuck." },
        ],
      },
      {
        heading: "What Energizes You",
        icon: "energy",
        items: [
          { title: "New Interests", text: "The first days with a fresh subject bring a focus that feels almost effortless." },
          { title: "Unhurried Time Alone", text: "An afternoon without plans lets your thoughts wander and settle at their own pace." },
          { title: "Visible Progress", text: "Crossing off one small step makes the next one easier to face." },
          { title: "Gentle Company", text: "Someone working quietly beside you can make a dreaded task feel possible." },
          { title: "Movement", text: "A walk often loosens the idea that wouldn't come while you sat at your desk." },
          { title: "Meaningful Conversation", text: "One person and a subject you both love can hold your attention for hours." },
        ],
      },
      {
        heading: "What Drains You",
        icon: "drain",
        items: [
          { title: "Life Admin", text: "Forms, bills and appointments ask for many small steps and give little back." },
          { title: "Constant Interruptions", text: "Each time you're pulled away, you have to find your place all over again." },
          { title: "Long Explanations", text: "By the fourth spoken instruction, the first has usually gone." },
          { title: "Background Noise", text: "A nearby conversation can be as loud in your mind as the one you're in." },
          { title: "Too Many Choices", text: "When everything seems equally urgent, you can spend the evening deciding and do none of it." },
          { title: "Looking Attentive", text: "Holding eye contact and nodding on cue can take the energy you needed for listening." },
        ],
      },
    ],
  },

  type_guide: {
    // Section id "type" — heading "What is the inattentive type of ADHD?"
    hook: "Inattentive ADHD is about what's missing. Focus, memory, follow-through. It is not about hyperactivity.",
    body: [
      "The DSM-5 lists 9 signs of inattention. You need at least 6: missing details, losing focus, not listening, not finishing tasks, poor organization, avoiding hard tasks, losing things, getting distracted, forgetting things. Hyperactivity isn't part of it.",
      "Hyperactive-impulsive ADHD is about acting before thinking. Inattentive ADHD is about losing track of what you're doing. Combined type is both.",
    ],
    list_items: [
      "You start a task focused, then lose the thread halfway through",
      "You were listening. You just didn't retain it",
      "You finish work late because you lost track of time, not because you put it off",
    ],
    locked_first_line: "This is the type that gets missed the most.",
  },

  special: {
    // Fixed per spec for this type (table's §4 row 5, inattentive column).
    heading: "Why you were overlooked",
    hook: "It's quiet. There's no behavior problem to notice.",
    body: [
      "Doctors and teachers were trained to spot disruption, like a kid who can't sit still. Inattentive symptoms don't look like that. A kid staring out the window just looks bored. Boys get diagnosed 2 to 3 times more than girls, partly because girls present as inattentive more often.",
    ],
    locked_first_line: "What got you overlooked as a kid is still costing you now.",
  },

  work: {
    // hook + strengths/challenges: verbatim from the reference file's
    // #career section (its 2 intro paragraphs, then its "Your
    // Strengths"/"Your Weaknesses" cards — title+paragraph combined per
    // item since this schema's arrays are flat strings, no title field).
    hook: "At work, clear expectations can make a considerable difference. You may find it easier to make progress when you know what matters most, what a finished task should look like, and when it is due. Broad instructions and constantly changing priorities can leave you spending more time deciding what to do than doing it. Your career choices should reflect your interests and skills. Inattentive ADHD does not point to one ideal profession. A role that suits you will also need working conditions that help you manage attention, deadlines, and routine responsibilities.",
    strengths: [
      "Knowledge in Your Interests: Subjects that hold your attention may lead you to develop valuable knowledge. Look for opportunities to apply what you already enjoy learning.",
      "Awareness of Helpful Conditions: Knowing when and where you work well can help you plan demanding tasks more effectively.",
      "Practical Experience: Methods you have developed to manage your own difficulties may also help you simplify confusing tasks or processes.",
      "Clear Communication: Explaining what you need can prevent avoidable mistakes. Asking for written priorities or an example of the expected result gives everyone a clearer starting point.",
    ],
    challenges: [
      "Routine Administration: Forms, expenses, and email can pile up while more engaging work holds your attention. Give these tasks a regular place in your schedule.",
      "Unclear Assignments: A large task without defined steps can be difficult to begin. Agree on the first milestone before starting.",
      "Frequent Interruptions: Each interruption can make it harder to return to your original task. Leave yourself a brief note about what comes next.",
      "Final Details: You may complete the main work and overlook the last check or submission. Include those steps in your task list.",
      "Taking On Too Much: Several interesting projects can quickly become competing demands. Check your existing commitments before accepting another.",
    ],
    locked_first_line: "A job title tells you less than a clear picture of an ordinary working day.",
  },

  daily: {
    // hook + strengths/challenges: verbatim from the reference file's
    // #growth section (its 2 intro paragraphs, then its first
    // comparison's "Your Strengths"/"Your Weaknesses" cards).
    hook: "Personal growth starts with understanding where your effort is going. You may spend considerable energy remembering tasks, recovering from distractions, or worrying about unfinished work. Noticing these patterns helps you choose a specific problem to address. Small changes are easier to assess and adjust. Try one reminder, one clearer routine, or one simpler way to begin a recurring task. Keep what helps and change what adds unnecessary work.",
    strengths: [
      "Knowing Yourself: Recognize the situations in which you need more time, clearer information, or fewer distractions.",
      "Asking for Support: Describe the difficulty clearly enough that someone can help with the actual problem.",
      "Setting Realistic Goals: Plan around the time and energy you have available.",
      "Noticing Progress: Look for improvements in daily life, such as fewer missed appointments or less time spent finding things.",
      "Returning After a Disruption: Make it easy to restart a useful habit after a difficult day.",
    ],
    challenges: [
      "Changing Everything at Once: Several new routines can become another set of responsibilities. Begin with the change most likely to help.",
      "Waiting for Motivation: A task may remain important even when it feels uninteresting. Prepare a small starting step in advance.",
      "Making Plans Too Complicated: A detailed system is only useful if you can keep using it.",
      "Judging Yourself by One Day: An unusually productive or difficult day gives you only part of the picture.",
      "Avoiding an Overdue Task: The longer a task waits, the harder it may feel to face. Start by checking what is still needed.",
    ],
    locked_first_line: "Systems fix this faster than willpower does.",
  },

  relationships: {
    // hook + strengths/challenges: verbatim from the reference file's
    // #relationships section (its 2 intro paragraphs, then its first
    // comparison's "Your Strengths"/"Your Weaknesses" cards).
    hook: "Inattentive ADHD can affect how you listen, remember plans, and keep in touch. You may care about someone and still forget to reply or lose track of a conversation. Other people may see the missed message or forgotten detail without seeing the effort behind it. Clear communication helps both of you understand what is happening. Explain the difficulties you notice, ask what the other person needs, and agree on practical ways to manage shared responsibilities. Understanding the reason for a problem is most useful when it leads to a workable change.",
    strengths: [
      "Honesty About Your Needs: Explaining when you are distracted or overwhelmed helps others understand your behavior.",
      "Interest in Shared Activities: Spending time doing something you both enjoy gives you a natural way to connect.",
      "Willingness to Repair Mistakes: Acknowledging a missed commitment and taking action can help rebuild trust.",
      "Attention to What Works: Remember the habits that help you stay connected and make them easier to repeat.",
    ],
    challenges: [
      "Forgotten Replies: You may read a message, intend to answer, and then forget. A reminder can help you return to it.",
      "Missed Details: You may lose part of a conversation while thinking about something that was said earlier. Ask for clarification when you need it.",
      "Uneven Attention: Being absorbed in another activity can make you seem unavailable. Agree on times when you can give the conversation your attention.",
      "Unclear Responsibilities: A general plan to help more can leave both people frustrated. Decide who will do what and when.",
      "Avoiding Difficult Conversations: Worry about disappointing someone may lead you to delay speaking. Bringing up the problem earlier gives you more room to solve it.",
    ],
    locked_first_line: "Explaining this type to someone close to you fixes most of this.",
  },

  emotions: {
    hook: "This type often comes with years of being told you're not trying hard enough.",
    list_items: [
      "\"I'm smart enough. I just can't make myself focus.\"",
      "\"People think I'm lazy. I'm just exhausted from trying to concentrate.\"",
      "\"I'm always a step behind, apologizing for something I forgot.\"",
      "\"Why can't I do the simple thing everyone else does easily?\"",
    ],
    locked_first_line: "This is a real pattern. Not a flaw, and not permanent.",
  },

  assessment: {
    // hook + body: verbatim from the reference file's #next section
    // (its closing band quote, then its final closing paragraph).
    hook: "Choose one difficulty that regularly affects your work, home life, or relationships. Look at when it happens, what gets in the way, and what would make the next step easier. Start with a change small enough to use on an ordinary day.",
    body: [
      "Your understanding becomes useful when it changes how you plan, ask for help, or respond to a problem. Over time, those decisions can make daily responsibilities easier to manage and leave more room for your interests and goals.",
    ],
    locked_first_line: "A good assessment looks at your whole life, not just today.",
  },
};
