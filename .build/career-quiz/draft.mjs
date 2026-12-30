/* Draft copy for the Career Check. Becomes data-career.js and data-career-jobs.js once approved. */
const q = (reverse, text, called, insight) => ({ ...(reverse && { reverse: true }), text, called, insight });
export const GROUPS = {
  new: [
    q(0, 'You lose interest in a hobby once you know how it works.', 'You never stick at anything.', 'The learning may be the part you enjoy. In a job where new problems keep coming in, that part doesn’t have to end after a few months.'),
    q(1, 'You’re happy to do the same task many times if you can do it well.', 'You get bored too easily.', 'Repeating something you’ve already mastered may tire you more than a hard problem does. Before you accept a job, ask what you’d be doing in week thirty.'),
    q(0, 'You choose something you’ve never tried over something you know you like.', 'You’re never satisfied.', 'Trying things is also how you find out what suits you. Some jobs are built on it, because no two customers, objects or places are the same.'),
    q(1, 'You’d rather get very good at one thing than try several.', 'You’re a jack of all trades.', 'Knowing a bit about many things is useful where the work keeps changing. A narrow role may be what feels wrong, even if you’re able to do it.'),
  ],
  hands: [
    q(1, 'You can sit at a desk for a whole morning without getting restless.', 'You can’t sit still.', 'Sitting still may take effort that you could be spending on the work. In a job where you stand, walk or carry, that effort isn’t needed.'),
    q(0, 'You think better when you’re walking, tidying or holding something.', 'You’re always fidgeting.', 'Moving may be part of how you keep your attention on something. A job that already includes movement gives you that without anyone noticing.'),
    q(1, 'You’d rather read how something works than try it out.', 'You never read the instructions.', 'You may learn fastest by doing. That makes training on the job, a workshop or an apprenticeship worth a look before another classroom.'),
    q(0, 'When something breaks, you want to take it apart yourself.', 'You’re always tinkering.', 'Wanting to see inside things is the start of a lot of repair and making work. You’d get a clear question, and something that works at the end.'),
  ],
  pace: [
    q(0, 'A deadline today gets you moving more than a free week does.', 'You leave everything to the last minute.', 'A close deadline tells you what to do first. Jobs with daily deadlines give you that in small doses, so you don’t need a crisis to begin.'),
    q(1, 'You prefer a day that goes to plan to one full of surprises.', 'You’re always looking for drama.', 'A predictable day may give you too little to hold on to. You could look for work where the next task arrives from outside, and arrives often.'),
    q(0, 'You feel more awake when something urgent comes up.', 'You’re only happy in a crisis.', 'Urgent things are clear: they matter, and they matter now. Check how often that happens in a job, and how much rest there is afterwards.'),
    q(1, 'You do your best work when nobody is rushing you.', 'You always need a push.', 'If a push helps, choose work where it’s built in, such as opening nights, court dates or customers waiting. Then you don’t have to create it.'),
  ],
  quiet: [
    q(1, 'You get more done when there are other people around.', 'You’re not a team player.', 'You may simply work better without an audience. Plenty of jobs join up with other people at the start and the end, and leave you alone in between.'),
    q(0, 'After an interruption, it takes you a long time to get back into what you were doing.', 'You’re grumpy when you’re busy.', 'Losing your place costs you time that nobody else sees. It’s fair to ask in an interview how often people get interrupted in a normal hour.'),
    q(1, 'A whole day without talking to anyone leaves you feeling flat.', 'You’re a bit of a loner.', 'Time alone may be when you recover. A job with long quiet stretches could leave you with more energy for the people you choose to see.'),
    q(0, 'After a day full of people, you need time on your own.', 'You’re unsociable.', 'You can like people and still be tired by them. Look at how many hours a day a job involves talking, and not only at whether it does.'),
  ],
  own: [
    q(0, 'You change the instructions if you can see a way that suits you better.', 'You never do as you’re told.', 'You may care about the result and not about the method. That fits work where someone agrees the goal with you and leaves the rest to you.'),
    q(1, 'It helps when someone tells you exactly what to do first.', 'You think you know best.', 'Being told where to start may feel like a brake. Work with more freedom can suit you, as long as you have some way to choose your own first step.'),
    q(0, 'You get irritated when someone checks on you while you work.', 'You’re hard to manage.', 'Being watched can pull your attention away from the task. Agreeing in advance when you’ll show your work often solves it for both sides.'),
    q(1, 'You finish more when someone is waiting for the result.', 'You don’t listen to anyone.', 'You may keep going for your own reasons. That helps in work with little supervision, where nobody will ask how it’s going until it’s done.'),
  ],
  hidden: [
    q(0, 'You’ve ruled out a job because you assumed you’d need a degree.', 'I’m just being realistic.', 'Some jobs do need one, and many don’t. It takes five minutes to check, and the answer may be a course, an apprenticeship or learning on the job.'),
    q(0, 'You’ve dropped an idea for a job because you thought people would laugh.', 'I know my limits.', 'You heard the laugh before anyone had a chance to react. Try the idea on one kind person first, or look into it without telling anyone.'),
    q(1, 'When you hear about an unusual job, you look up what it involves.', 'That’s not for people like me.', 'If you never look, the job stays strange. Read what someone in it does on a Tuesday. It may be more ordinary than you think, and easier to picture.'),
    q(0, 'You feel it’s too late for you to start something new.', 'I’m too old for that.', 'Ask it as a question instead: too late for what, exactly? A short course and a big career change are very different steps, and only one is needed now.'),
  ],
};

export const SKILL_ORDER = ['new', 'hands', 'pace', 'quiet', 'own'];
export const SKILLS = {
  new: {
    heading: 'Something New', name: 'Variety', ends: { low: 'Familiar work', moderate: 'A bit of both', high: 'New problems' },
    visual: 'The same things in a row, or something different each time. The higher your score, the more they differ.',
    lines: { low: 'You like work you can get to know well.', moderate: 'You like some variety on a familiar base.', high: 'You like work that keeps giving you something new.' },
    levels: {
      low: 'You settle in when you know what a day will ask of you. Doing something again gives you the chance to do it better, and constant change may tire you more than it excites you.',
      moderate: 'You want a base you know, with something new on top. A job that never changes may bore you, and one that changes every day may wear you out.',
      high: 'You wake up when a problem is new. Once you’ve worked something out, your interest may move on, even if you were good at it. Work that keeps changing can hold you for longer.',
    },
    body: 'Boredom can be a serious problem at work with ADHD. In one study, young adults with ADHD traits were far more easily bored than those without [orban]. In interviews, working adults with ADHD said that repetitive tasks left them bored and then low [oscarsson]. In another set of interviews, new and varied tasks were among the things young adults with ADHD found helpful [lasky].',
    unseen: 'A new job is always new for a few months. If you’ve changed jobs often, look at when you lost interest. Was it the work, or the moment there was nothing left to learn?',
    stat: { value: '88 people', text: 'took part in the study on boredom. The 31 with ADHD traits scored much higher for being easily bored.', ref: 'orban' },
    lead: 'Here are four ways to use this:',
    tips: {
      low: ['Ask in an interview which tasks come back every single day.', 'Look for work where skill builds slowly, such as a craft.', 'Keep a list of small improvements to a task you do often.', 'If everything changes at once, ask what will stay the same.'],
      high: ['Ask what someone did last week, and count the different tasks.', 'Look for jobs where each customer, object or place is different.', 'In your current job, swap one routine task with a colleague for a month.', 'Give a new idea two weeks on a list before you act on it.'],
    },
  },
  hands: {
    heading: 'Hands and Movement', name: 'Using your hands', ends: { low: 'Desk and screen', moderate: 'A bit of both', high: 'Hands and movement' },
    visual: 'A desk at one end and a workshop at the other. The higher your score, the closer you are to the workshop.',
    lines: { low: 'You work well sitting down, with your head.', moderate: 'You like a mix of desk work and moving about.', high: 'You work better when your body is busy too.' },
    levels: {
      low: 'A chair, a screen or a page is a good place for you. You can stay with an idea without needing to pick something up, which opens a lot of research and planning work.',
      moderate: 'You can sit and think for a while, and then you need to get up. A job with both may suit you better than eight hours of either.',
      high: 'Sitting still may use up energy you need for thinking. When you can walk, carry, fix or make something, your attention may have less to fight against.',
    },
    body: 'Some young adults with ADHD said that physical or hands-on work helped them focus [lasky]. Movement may play a part in that. In a study of 70 adults with ADHD, people fidgeted more on the answers they got right in an attention test, though it can’t prove that the fidgeting helped [son]. Short bursts of exercise have also improved self-control for a while, in a small number of trials [xu].',
    unseen: 'Moving at work and moving at a desk are different things. If you can’t change jobs, standing up for calls or walking to a meeting may still give you some of this.',
    stat: { value: '70 adults', text: 'with ADHD did an attention test. They fidgeted more while getting an answer right than while getting it wrong.', ref: 'son' },
    lead: 'Here are four ways to use this:',
    tips: {
      low: ['Ask how many hours of a normal day are spent on your feet.', 'Look for the desk side of a hands-on field, such as planning or records.', 'Protect one long sitting block a day for your hardest task.', 'Set a reminder to stand up, because you may forget to.'],
      high: ['Ask how long you’d be sitting down on a normal day in the job.', 'Look for courses where you practise from the first week.', 'Take calls on your feet, and keep something in your hands.', 'Fix one thing at home this week, and notice how the time passes.'],
    },
  },
  pace: {
    heading: 'A Reason to Act Now', name: 'Urgency', ends: { low: 'A steady pace', moderate: 'A bit of both', high: 'Deadlines' },
    visual: 'A calm path or a ticking clock. The higher your score, the closer the deadline.',
    lines: { low: 'You do your best work at a steady pace.', moderate: 'You like a deadline now and then.', high: 'You work best when something can’t wait.' },
    levels: {
      low: 'Time is what you need to do a thing properly. Pressure may make you rush or freeze, while a calm week lets you do work you’re pleased with.',
      moderate: 'A deadline helps you begin, and too many of them wear you down. You may do well with busy periods that have a clear end.',
      high: 'You may find it easy to act when something is due today and hard when it’s due next month. Work that brings its own deadlines can take that problem off your hands.',
    },
    body: 'ADHD symptoms are linked to putting things off in all 11 studies that one review looked at [suriano]. A deadline can help. Some young adults with ADHD said they worked better in busy, fast or stressful jobs [lasky]. But it isn’t true for everyone. In online discussions about work and ADHD, deadlines were described as a help in some places and a strain in others [jameson].',
    unseen: 'Pressure can work and still cost you. If you need a day to recover from every deadline, count that day as part of the job when you decide whether it suits you.',
    stat: { value: '11 studies', text: 'with 2,788 people linked ADHD symptoms to putting things off. They can’t show that one causes the other.', ref: 'suriano' },
    lead: 'Here are four ways to use this:',
    tips: {
      low: ['Ask what happens when two urgent things arrive together.', 'Look for work measured in weeks or seasons, not in hours.', 'Start early, and tell someone the date you’d like to be done.', 'If a boss says everything is urgent, ask which one comes first.'],
      high: ['Ask which things in this job can’t wait until tomorrow.', 'Look for work with a date that can’t move, such as an opening night.', 'Split a long project into pieces that someone expects each Friday.', 'Plan a slow hour after each rush, and put it in your calendar.'],
    },
  },
  quiet: {
    heading: 'Room to Concentrate', name: 'Quiet', ends: { low: 'People around you', moderate: 'A bit of both', high: 'Time alone' },
    visual: 'A full room or a room of your own. The higher your score, the fewer people are in it.',
    lines: { low: 'You work well with people around you.', moderate: 'You like company, and a door you can close.', high: 'You do your best work when nobody interrupts.' },
    levels: {
      low: 'Other people may help you start, keep going and enjoy the day. Too much time alone can leave you flat, so contact is something to look for in a job.',
      moderate: 'You like having people nearby, as long as you can get away from them. Shared mornings and quiet afternoons may suit you better than all of either.',
      high: 'Once you’re in something, you want to stay in it. Each interruption may cost you far more than the minute it took, so long quiet stretches are worth a lot to you.',
    },
    body: 'Getting back on track can be the hard part. In one experiment, adults with ADHD were distracted about as often as others, but they looked at the distraction for longer before moving on [zhang]. In interviews, nurses with ADHD or autism said that a stressful, disturbing workplace kept them from using their strengths [hedlund]. How much quiet a person needs still differs a lot.',
    unseen: 'A quiet job and a lonely job can look the same in an advert. Ask who you’d talk to on a normal day, and who you’d ask when you get stuck.',
    stat: { value: '82 adults', text: 'searched for shapes on a screen. Those with ADHD took longer to look away once something had distracted them.', ref: 'zhang' },
    lead: 'Here are four ways to use this:',
    tips: {
      low: ['Ask how many people you’d speak to on a normal working day.', 'Look for work that’s done in pairs, in teams or with the public.', 'If you work alone, book one call at the same time every day.', 'Sit near someone who’s working when you have to start something dull.'],
      high: ['Ask how often people get interrupted in a normal hour.', 'Look for work where you take a job away and bring it back finished.', 'Agree on one hour a day when nobody will message you.', 'Write down your next step before you turn to answer someone.'],
    },
  },
  own: {
    heading: 'Doing It Your Way', name: 'Freedom', ends: { low: 'Clear steps', moderate: 'A bit of both', high: 'Your own way' },
    visual: 'A marked path or an open field. The higher your score, the more you choose the way yourself.',
    lines: { low: 'You do well with clear steps and a check-in.', moderate: 'You like a clear goal and some freedom.', high: 'You like to decide how the work gets done.' },
    levels: {
      low: 'Knowing what comes first makes it easier to begin. A good plan and someone who looks in now and then aren’t a sign of weakness. They leave you more attention for the work.',
      moderate: 'You want to know the goal and then have room to reach it. Total freedom may leave you stuck, and step-by-step orders may annoy you.',
      high: 'You may do better when you choose the method, the order or the hours. Being told how to do each step can take the interest out of something you’d otherwise enjoy.',
    },
    body: 'Freedom and structure can both help. Working adults with ADHD said that poor organisation at work made things harder, and that good managers made a clear difference [oscarsson]. Others look for more room. In Sweden, people with more hyperactive symptoms were slightly more likely to work for themselves, though inattentive symptoms made no difference [verheul].',
    unseen: 'Working for yourself means choosing your hours, and also sending invoices and chasing payments. If you want freedom, decide early who or what will look after that side.',
    stat: { value: '7,208 people', text: 'in Sweden: more hyperactive symptoms went with a slightly higher chance of being self-employed.', ref: 'verheul' },
    lead: 'Here are four ways to use this:',
    tips: {
      low: ['Ask who’d show you how things work in your first month.', 'Look for jobs with checklists, set steps or a training scheme.', 'Ask for a ten-minute check-in every week, on a fixed day.', 'When a task is vague, ask: “What would you like to see first?”'],
      high: ['Ask which parts of the job you could do your own way.', 'Look for small firms, where one person often does the whole job.', 'Agree on the result and the date, then offer your own method.', 'Hand over the paperwork early, to an app or to a person.'],
    },
  },
};

export const HIDDEN = {
  heading: 'Doors You Closed Early', caption: (n) => `${n} of 10 doors ${n === 1 ? 'is' : 'are'} closed.`,
  lines: { low: 'You look at a job before you rule it out.', moderate: 'You’ve closed some doors without looking inside.', high: 'You may have closed a lot of doors without looking inside.' },
  levels: {
    low: 'You seem willing to look at a job before you decide about it. That makes unusual work much easier to find, because you’ll notice it when it comes past.',
    moderate: 'There are probably a few kinds of work you crossed off early, because of a degree, your age or what someone might say. One or two may be worth a second look.',
    high: 'You may have ruled out a lot before finding out what it involves. That’s understandable if you’ve been turned down or criticised before. It also means your list is shorter than it has to be.',
  },
  body: 'Choosing can be harder with ADHD. In a study of 321 students, those with more ADHD symptoms, and above all more inattentive ones, felt less sure that they could make career decisions [norwalk]. Feeling unsure says nothing about which jobs you could do. It may only mean that you stopped looking sooner.',
  unseen: 'Some doors are closed for good reasons, such as money, health, where you live or someone who needs you. This test can’t see those. You can, so keep them in mind.',
  lead: 'Here are three ways to open one again:',
  tips: ['Write down a job you once ruled out, and the reason. Check whether it’s true.', 'Look up how people get into one job on your list. Set a timer for ten minutes.', 'Ask someone in the job what they did before. The route is often less direct than you’d expect.'],
};

/* ---------------- Page copy ---------------- */
export const PAGE = {
  description: '24 statements about variety, movement, urgency, quiet and freedom. See what you need from a job with ADHD, and six jobs you may not have considered.',
  sub: 'See what you need from a job, and find work you may never have thought of.',
  intro: ['Which jobs have you never even considered?', 'Most of us choose from the jobs we happen to know about. With ADHD, that can mean trying one after another and wondering why none of them fits. What a job asks of you all day may matter more than its title.', 'This test looks at five things people need from work. Then it shows you six real jobs that come close, most of which people rarely think of. If you’ve never had a job, think of school, home or things you do for fun.', 'Neither side of any answer is better, so pick what’s usually true.'],
  overview: {
    head: { one: (a) => `What you need most: ${a}.`, two: (a, b) => `What you need most: ${a} and ${b}.`, flat: 'Your mix is balanced, with nothing standing out.' },
    first: 'Think of a job as a mix of five things. The two that are furthest from the middle matter most when you choose, because that’s where a bad match would bother you every day.',
    flat: 'Your five needs came out close together. The jobs below are only a place to start. Comparing your best and worst day at work or school may tell you more than this test can.',
    tension: { quietPace: 'You want quiet and urgency together. Look for deadline work that you do alone, such as costume or jewellery repairs before a big day.', ownNew: 'You like new things and clear steps. Look for work where the cases change and the method stays the same, such as repair or testing.' },
    chart: 'Your work mix', hint: 'Each slider runs from 0 to 100. Neither end is better. Drag to turn it.',
    fit: ['In interviews with 125 young adults who had been diagnosed with ADHD as children, more than half said their symptoms depended on where they were and what they were doing [lasky].', 'A good match does help, within limits. People tend to do better in work that fits their interests [nye], but it makes them only a little happier with the job [hoff]. The boss, the pay and the people matter too. We found no study showing that a quiz can pick the right career for someone with ADHD, so use this one to get ideas.'],
  },
  matches: {
    title: 'Work You May Not Have Thought Of', lead: 'These six come closest to your mix.',
    intro: 'We compared your answers with ratings from people who do each job or know it well, collected by the U.S. Department of Labor [onet]. The ratings describe the job in the United States, and yours may differ. A close match means it’s worth looking into, not that you’d be good at it or be hired.',
    labels: ['Close to your mix', 'Close, with a catch', 'Worth a look'], broad: 'Rated as part of a wider group of jobs.',
    risk: '<strong>Some of these jobs carry a risk of injury.</strong> A review found that adults with ADHD were about twice as likely as others to be hurt at work [min]. Good training, protective equipment and enough sleep matter, so ask about safety before you accept.',
    noCatch: 'Nothing big stands out against your answers. Ask someone in the job what they like least.',
    why: {
      new: { low: 'The work repeats often enough to get good at.', moderate: 'It mixes routine with something new.', high: 'You’d rarely do the same thing for long.' },
      hands: { low: 'Most of it is done sitting down.', moderate: 'It mixes sitting and doing.', high: 'You’d use your hands and stay on the move.' },
      pace: { low: 'There’s less deadline pressure than in most jobs.', moderate: 'There are some deadlines, and time in between.', high: 'Deadlines come often, so it’s clear what’s next.' },
      quiet: { low: 'You’d be with people for most of the day.', moderate: 'You’d have both company and time alone.', high: 'You’d work on your own more than in most jobs.' },
      own: { low: 'Other people set most of the tasks and steps.', moderate: 'You’d get a clear goal and some freedom.', high: 'You’d decide a lot of it yourself.' },
    },
    catch: {
      new: { more: 'It changes more than you may like. Ask what stays the same each week.', less: 'It repeats more than you may like. Ask how much the tasks vary.' },
      hands: { more: 'It’s more physical than you may want. Ask how long you’d be on your feet.', less: 'There’s more sitting than you may want. Ask how long you’d be at a desk.' },
      pace: { more: 'It has more deadlines than you may like. Ask how busy weeks are handled.', less: 'It has fewer deadlines than you may need. Agree on dates with someone.' },
      quiet: { more: 'You’d be alone more than you may like. Ask who you’d talk to each day.', less: 'You’d deal with people more than you may like. Ask about quiet time.' },
      own: { more: 'You’d have to plan more yourself. Ask who helps you choose what comes first.', less: 'You’d have less say than you may want. Ask what you could do your own way.' },
    },
  },
  search: {
    title: 'How to Find Them', lead: 'Unusual jobs often go by names you wouldn’t think to type.',
    intro: 'Start with your first three. Search for these titles, and try the small test before you decide anything.',
    ways: [
      ['Search by need', 'O*NET data can be sorted by working conditions, such as how much a job involves time pressure or contact with others. Pick your strongest need and read the list [onetbrowse]. It covers hundreds of jobs that aren’t in this test.'],
      ['Ask people you hardly know', 'In an experiment with over 20 million LinkedIn users, people you know fairly loosely led to the most job moves. In less digital fields, closer contacts helped more [rajkumar].'],
      ['Write to small firms', 'For some of these jobs, such as locksmith and pest controller, a careers service suggests asking companies directly whether they’d take on a trainee [locksmith] [pest].'],
      ['Choose first, then apply', 'Across many studies, searching harder went with more interviews and offers, but not with better jobs [vanhooft]. A few applications you care about are a fair way to begin.'],
    ],
  },
  signs: { title: 'What You May Have Been Told', lead: 'Some of it may say more about the work than about you.', intro: 'These cards come from your own answers. On the front is something you may have heard, or told yourself. Turn the card over to see what it may say about the work that suits you.', none: 'This part turns over comments that people often hear about how they work. None of your answers pointed clearly to one, so there’s nothing to turn over.', front: 'You may have heard' },
  next: {
    title: 'Your One-Hour Test', lead: 'Try a small piece of it before you change anything.',
    intro: 'Trying something for an hour tells you things that a description can’t. You don’t need to quit, sign up or tell anyone.',
    adTitle: 'Check a job ad', adHint: 'Open any job ad next to this page. These are the three things that matter most to you. Your answers are saved in this browser.',
    yes: 'Yes, it fits', no: 'No, or not sure', reset: 'Check another ad',
    status: { start: 'Read the ad and pick an answer for each one.', all: 'All three fit. Check the pay and the hours next.', some: (n) => `${n} of 3 fit. Ask about the rest before you apply.`, none: 'None of them fit yet. Ask the three questions, or keep looking.' },
    ad: {
      new: { low: ['“routine”, “established process”, “same team”', 'What would I do every single day?'], high: ['“varied”, “each project is different”', 'What did you work on last week?'] },
      hands: { low: ['“office-based”, “remote”, “research”', 'How much of the day is on my feet?'], high: ['“hands-on”, “on site”, “workshop”', 'How long would I sit each day?'] },
      pace: { low: ['“long-term”, “careful”, “thorough”', 'How often is something due the same day?'], high: ['“fast-paced”, “call-outs”, “daily targets”', 'What can’t wait until tomorrow?'] },
      quiet: { low: ['“team”, “customers”, “the public”', 'Who would I work with most?'], high: ['“independent”, “own workspace”', 'How often would I be interrupted?'] },
      own: { low: ['“full training”, “procedures”, “supervised”', 'Who would show me what to do first?'], high: ['“own initiative”, “flexible”, “self-directed”', 'What could I decide myself?'] },
    },
    planTitle: 'Your if-then plan',
    help: ['If work is wearing you out', 'If you can’t sleep, dread most mornings or feel low for more than two weeks, talk to a doctor. You can also ask for changes in the job you have, such as written instructions, a quieter place to sit or a weekly check-in. What an employer has to offer differs by country, so look up the rules where you live.'],
  },
  entry: { link: 'Career quiz', heading: 'Which jobs have you never even considered?', text: 'looks at five things you need from work, then shows you six real jobs that come close and how to find more like them.' },
};
