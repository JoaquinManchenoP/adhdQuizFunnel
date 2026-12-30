# Build prompt: the Career Check quiz

Your task: build a fifth sub quiz, **Career Check**, for this site. It helps adults who have ADHD, or suspect it, find out what they need from a job, see six real but rarely considered jobs that offer it, and learn how to find jobs like that. It must look, sound and work like the four existing sub quizzes in `js/subquiz/`.

Work in the phases below, in order. **Stop once, at the end of Phase 2, for my approval.** Don't stop anywhere else unless a stop rule in section 12 applies.

If this prompt and the code disagree about a fact (a name, a line, a signature), the code is right: follow it and report the difference. If this prompt and any other document disagree about what to build, this prompt wins.

---

## 1. Decisions already made

Don't reopen these.

| Decision | Value |
|---|---|
| Registry key | `career`, placed **first** in `QUIZZES` (sidebar links follow registry order, and Career comes before Growth) |
| Title, page, anchor | `Career Check`, `career-check.html`, `career-check` |
| Storage keys | `adhdCareerCheckDraft`, `adhdCareerCheckResult`, `version: 1`, `count: 24` |
| Click event | `career_check_entry_clicked` |
| Body class | `theme-career` |
| Price | Free, in both the locked and unlocked Career section |
| Privacy | Answers stay in the browser. No email capture, no network request, no AI call at runtime |
| Tech | Vanilla ES modules, no build step, no new dependency |
| Language | British spelling, readable in any country |
| Jobs shown | Only jobs that are **not** in the paid career content (section 5) |

## 2. Phase 0: read first

Read these completely before you write anything. Files are long, so read them in parts if output gets cut off.

1. `STYLE_GUIDE.md`: the visual and writing rules. Hard constraints.
2. `js/subquiz/engine.js`, `scoring.js`, `ui.js`, `drawing.js`, `scene3d.js`, `registry.js`, `entry.js`: the shared parts you will reuse.
3. `js/subquiz/growth.js`, `data-growth.js`, `visuals-growth.js`, `growth-check.html`: the closest model. Copy its file structure.
4. `js/subquiz/data-executive.js` (header comment), `relationships.js`, `emotions.js`: tone and variety.
5. `js/subquiz/subquiz.css`, `variants.css`.
6. `js/screens/results/template.js`: `renderAreas` and `sectionWindows`. `js/screens/results/guideWindow.js`. `js/screens/results/data/inattentive.js`: the `career` block.
7. `career-guide.html`: the text and source list, so you don't repeat it.
8. `scripts/build-quiz-art.py` and `js/subquiz/art-alt.js`: the newer art style (7.3).
9. `~/.claude/skills/adhd-guide-writer/SKILL.md`, if it exists: only its "Sourcing", "Voice" and "Safety" sections. The page structure rules there are for guides, not quizzes.

Then run `git status --short` and save the output of `git diff` to a temporary file outside the repo. **The working tree already holds my uncommitted work**, including in `template.js`, `styles.js` and `entry.js`, which you may have to edit. Build on top of it. Never stash, check out, reset or reformat those files.

## 3. How the quiz measures things

This quiz differs from the other four in one important way: **it measures preferences, not problems.** Each need is a scale with two equally good ends. Never describe a low or high score as a weakness, a strain or a strength.

### 3.1 The five needs

| Key | Section heading | Low end (0) | High end (100) |
|---|---|---|---|
| `new` | Something New | Familiar work you can get good at | New problems and variety |
| `hands` | Hands and Movement | Desk and screen work | Using your hands, being on your feet |
| `pace` | A Reason to Act Now | A steady pace without deadlines | Deadlines and urgency |
| `quiet` | Room to Concentrate | People around you most of the time | Long stretches alone |
| `own` | Doing It Your Way | Clear steps and someone checking in | Deciding for yourself what to do and how |

You may improve the wording of headings and ends. Don't change the keys, the number of needs or what they measure.

A sixth group, `hidden`, is headed **Doors You Closed Early**: how much people rule out work before looking at it ("that isn't a real job", "I'd need a degree", "I'm too old to start", "my family would be disappointed"). Here a higher score does mean more doors closed. It must not overlap with Growth Check's "Goals You Put Away": that one is about dropped goals, this one is only about jobs dismissed without checking.

### 3.2 Statements

- 24 in total: 4 per need plus 4 for `hidden`, built with `rounds()` from `scoring.js`, groups in the order `new, hands, pace, quiet, own, hidden`.
- In each need, exactly **two** statements point to the high end and **two** to the low end (`reverse: true`). This stops people who agree with everything from getting a false profile. In `hidden`, exactly one is reversed.
- Leave out `area` and export `AREAS = {}`. `scoreQuiz()` accepts that and returns `areas: []`. Don't build a life-areas section.
- Each statement describes one thing a person does or feels in ordinary life. Someone who has never had a job must be able to answer all 24, so use school, home, hobbies and errands as well as work.
- No statement may name a job, mention ADHD, contain two claims joined by "and", or have an answer that sounds better than the other.
- Every statement has `called` (a label the person may have been given, such as "Can't stick at anything") and `insight` (what it may say about the work that suits them). For reversed statements, write both for someone who answered "Not like me".

### 3.3 Scores

Use `scoreQuiz()` without changes. `pct` is the position on the scale and `level` is low (below 40), moderate (40 to 60) or high (above 60). The word "strain" in that code is only an internal name here. Don't let it reach the page.

Rank the five need sections by distance from the middle, `Math.abs(pct - 50)`, largest first, ties in the listed order. A 10 matters as much as a 90.

## 4. Phase 1: research

Save everything to `.build/career-quiz/research.md`. Don't touch the existing `.build/research.md`, `spec.md`, `copy-draft.md` or `log.md`.

### 4.1 Rules

- **Open every source you cite.** A search result snippet is not a source. For each claim record: the claim, the source, the link, whether you read the full text or only the abstract, the number and type of people studied, and the main limit.
- Accept only peer-reviewed papers, official statistics or occupation databases, recognised hospitals, and official career services or professional bodies. Blogs, coaching sites, job boards and "best jobs for ADHD" lists are never evidence.
- Prefer reviews to single studies and adults to children. If a study wasn't about adults with ADHD, the page says so next to the claim.
- Write "linked to" unless the study design supports a cause. Never turn an effect size into a percentage.
- If you can't confirm something, leave it out and list it under "Not confirmed". Never invent a figure, study, quote, salary, job or person.
- Don't use salaries, job growth or demand figures. They differ by country and go out of date.

### 4.2 What the evidence has to cover

At least 14 research sources, and at least two for each of the five needs. The questions:

1. Do adults with ADHD describe their symptoms as depending on the kind of work?
2. For each need: what is known about ADHD and that part of work (novelty and boredom, movement, urgency and deadlines, noise and interruptions, autonomy and structure)?
3. Does a match between a person and a job matter, and how much?
4. How do people find jobs that aren't widely advertised? What do contacts, trying a job out, or talking to someone who does it contribute?
5. What makes people rule out careers early?
6. **What is the evidence against us?** Look for studies that found no effect or a mixed one. No quiz has been shown to pick the right career for someone with ADHD, unless you find proof. Say so on the page.

### 4.3 Starting leads

I have seen the abstracts of the first eight. Open them yourself before use, and don't stop at this list.

| Lead | Link | Note |
|---|---|---|
| Lasky 2016, work settings and ADHD, 125 young adults, interviews | pubmed 27299978 (PMC4949162) | Core source for question 1 |
| Nye 2012, interests and performance, 60 studies | pubmed 26168474 | Fit predicted performance better than interest alone. Not about ADHD |
| Chan 2026, 100 adults with ADHD, work outcomes | pubmed 39668306 | Includes boredom at work |
| Jameson 2026, 277 Reddit threads on work and ADHD | pubmed 42376146 | Themes only, no proof of cause |
| Hupfeld 2019, hyperfocus in adults | pubmed 30267329 | |
| Hargitai 2025, strengths, 200 adults with ADHD and 200 without | pubmed 41047141 | Already used in Growth Check |
| Sônego 2021, ADHD and entrepreneurship | pubmed 32555982 | Mixed result: profile not linked to profit. Use it honestly |
| Min 2026, work injuries and ADHD, 29 articles | pubmed 42297499 | 1.8 to 2.3 times the risk. Needed for the safety note |
| Oscarsson 2022, stress in working adults with ADHD | PMC9714234 | From the career guide's list. Not checked by me |
| Rajkumar 2022, weak ties and finding jobs, *Science* | find it | From memory. Confirm that it exists and what it says |

PubMed abstracts can be read as text at `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=<ID>&rettype=abstract&retmode=text`. Wait 0.4 seconds between requests.

## 5. The job catalogue

### 5.1 Which jobs

Exactly **40** jobs in `js/subquiz/data-career-jobs.js`. "Rarely considered" means: a real, paid job that people outside that field seldom name when asked for career ideas. It must be an ordinary route to a living, not a stunt ("professional sleeper", "island caretaker").

**Never include** any job in the paid content, under any title: paramedic, emergency call handler, firefighter, lab technician, electrician, mechanic (cars), carpenter, plumber, chef, baker, event planner, stage crew, software developer, data analyst, systems administrator, software or QA tester, writer, editor, video editor, graphic designer, photographer, journalist, teacher, library assistant, sales, physiotherapist, sports coach, landscaper, park ranger, fitness trainer, delivery driver, hairdresser, dog groomer. Check this list against `career-guide.html` and the `careers` list in `inattentive.js`, and add anything new you find there.

**Also leave out** jobs where medical rules in many countries restrict people with ADHD or its medication, such as commercial pilot, air traffic controller, the military and commercial diver. If you aren't sure about another regulated job, look it up. If it stays unclear, leave the job out.

**Mix:** 8 families of 5 jobs (for example repair, making, science and evidence, culture and heritage, stage and screen, outdoors and animals, care and access, travel and places). At least 15 jobs that don't normally need a university degree. At least 8 mostly done sitting down. At least 8 mostly done alone (`quiet` 70 or more). At least 8 with a lot of contact with people (`quiet` 35 or less).

**A pool to start from.** I confirmed that each has ratings in O\*NET 30.3 (codes in brackets). Replace any you can't source well.

musical instrument repairer (49-9063.00), locksmith (49-9094.00), watch repairer (49-9064.00), jeweller (51-9071.00), craft artist (27-1012.00), animal caretaker or zookeeper (39-2021.00), forest worker (45-4011.00), tree surgeon (37-3013.00), wind turbine technician (49-9081.00), sign language interpreter (27-3091.00), museum technician or conservator (25-4013.00), curator (25-4012.00), archaeologist (19-3091.00), crime scene or forensic technician (19-4092.00), private investigator (33-9021.00), sound engineer (27-4014.00), audio-visual technician (27-4011.00), set and exhibit designer (27-1027.00), theatre make-up artist (39-5091.00), cartographer (17-1021.00), surveying and mapping technician (17-3031.00), food scientist (19-1012.00), prosthetist (29-2091.00), dental or medical appliance maker (51-9082.00), bicycle repairer (49-3091.00), insurance claims investigator (13-1031.00), court reporter or live captioner (27-3092.00), recreational therapist (29-1125.00), art therapist (29-1129.01), tour guide (39-7011.00), travel guide (39-7012.00), refrigeration technician (49-9021.00), boat captain (53-5021.00, check medical rules), rail signal repairer (49-9097.00), geoscientist (19-2042.00), costume maker or tailor (51-6052.00), camera repairer (49-9061.00), glass blower (51-9195.04), animator or special effects artist (27-1014.00), embalmer (39-4011.00).

### 5.2 Ratings: calculated, never guessed

Every job gets a 0 to 100 rating on the same five scales, taken from the O\*NET database (US Department of Labor), which asks people who do the job.

- Source: the current release at `https://www.onetcenter.org/database.html`. For 31.1 the file is `https://www.onetcenter.org/dl_files/database/db_31_1_csv/work_context.csv` (53 MB, so download it in the background or in parts). If its columns differ from the older files, report how. Fallback that I know works: `https://www.onetcenter.org/dl_files/database/db_30_3_text/Work%20Context.txt` (tab-separated, 37 MB, supports range requests). Check the file size after download: a cut-off file still parses.
- Use the average score rows (`Scale ID` = `CX`; ignore the `CXP` rows).
- For each question, turn the score into a **percentile among all rated occupations** (ties count half), so 50 is a typical job.
- Then, per scale:

| Scale | Calculation |
|---|---|
| `new` | 100 − percentile of "Importance of Repeating Same Tasks" |
| `hands` | average of percentile of "Spend Time Using Your Hands to Handle, Control, or Feel Objects, Tools, or Controls" and 100 − percentile of "Spend Time Sitting" |
| `pace` | percentile of "Time Pressure" |
| `quiet` | 100 − percentile of "Contact With Others" |
| `own` | average of percentiles of "Freedom to Make Decisions" and "Determine Tasks, Priorities and Goals" |

- Put the calculation in `scripts/build-career-ratings.py` (standard library only, path to the downloaded file as an argument). Don't commit or copy the downloaded data into the repo.
- One O\*NET code per job, and no code used twice. If the code covers a wider group than the job you name, set `broad: true`, and the job's card says the ratings are for that wider group.
- **Don't adjust a rating by hand**, even if it looks odd. Swap the job instead and note why.
- The licence is CC BY 4.0. Cite the exact release ("O\*NET 31.1 Database") and the U.S. Department of Labor, Employment and Training Administration in the page's sources, say that we changed the data into percentiles, and use "O\*NET" as an adjective only.

### 5.3 What each job contains

`{ key, title, family, onet, broad, rate: { new, hands, pace, quiet, own }, day, start, search, tryIt, plan, degree, seated, risk, ref }`

| Field | Content | Length |
|---|---|---|
| `title` | Plain job name | up to 34 characters |
| `day` | What you do on an ordinary day, concrete | 90 to 180 characters |
| `start` | The usual way in. Say if rules differ by country or a licence is common | 60 to 150 characters |
| `search` | 2 or 3 real job titles to type into a job search | array |
| `tryIt` | Something to try within a week that takes about an hour, costs little and needs no permission or licence | 60 to 130 characters |
| `plan` | The same step as one "If..., then I..." sentence | 80 to 125 characters |
| `degree`, `seated` | `true` if it normally needs a university degree, or is mostly done sitting down, according to its source | boolean |
| `risk` | `true` if the work involves heights, blades, machinery, driving, chemicals or electricity | boolean |
| `ref` | Key of its source in `SOURCES` | |

Every job needs an official job profile that you opened and that supports `day` and `start`: `https://nationalcareers.service.gov.uk/job-profiles/<name>`, `https://www.onetonline.org/link/summary/<code>`, `https://www.prospects.ac.uk/job-profiles`, or a professional body. **Trap:** the National Careers Service returns status 200 for pages that don't exist. Check that the h1 is the job and not "Page not found".

`tryIt` never asks anyone to do the dangerous part of a job.

### 5.4 Matching

Put this in `js/subquiz/match-careers.js` as pure functions without markup, with every number below as a named constant and a comment saying it is a tunable starting point.

```
weight(need) = 1 + |need − 50| / 50
fit(job)     = 100 − Σ weight(need) × |need − job rating| / Σ weight(need)
```

- Sort by `fit`, highest first, ties in catalogue order. Take the top **6** with at most **2** per family.
- Labels: 85 and above "Close to your mix", 75 to 84 "Close, with a catch", below 75 "Worth a look".
- **Why it fits:** the one or two needs furthest from 50 where user and job are at most 20 points apart, written as a sentence for that end of the scale. If there are none, use the smallest difference.
- **The catch:** the need with the largest difference, written as a sentence that depends on the direction (the job has more, or less, than the person wants). If the largest difference is under 15, say that nothing big stands out.
- Write these sentences as templates per need and direction, not per job.
- **Never show the fit number on the page.** It would look like a chance of success. Show the label only.

I tested this rule on 47 jobs (the 40 in the pool above and 7 others) with 6,000 random profiles, using O\*NET 30.3 ratings and no family limit: every job was reached, each in 4% to 25% of the top sixes. Your catalogue should behave in a similar way (section 10).

## 6. Phase 2: copy, then stop

Write all page copy to `.build/career-quiz/copy.md` in page order, with a source key after every claim.

### 6.1 Voice

Follow `STYLE_GUIDE.md` section 13. Beyond that:

- Never say or suggest that a job is "good for ADHD", that ADHD is a superpower, or that the quiz has found the right career. Say "may suit", "worth a look", "close to what you asked for".
- Don't tell anyone to quit a job. Trying something out comes first.
- Not used: em dashes, exclamation marks, emojis, "unlock", "passion", "dream job", "journey", "thrive", "find your calling", "It's not X, it's Y".
- Give credit to practical limits: money, health, caring for someone, where a person lives, visas. The quiz can't see them, and the page says so once.
- `STYLE_GUIDE.md`'s example copy and the existing quizzes set the tone. Read ten of their `insight` texts before you start.

### 6.2 Lengths, measured from the four existing quizzes (minimum, middle, maximum characters)

| Field | Range | Field | Range |
|---|---|---|---|
| statement `text` | 47, 71, 98 | `unseen` | 109, 153, 191 |
| `called` | 10, 26, 40 | `visual` | 70, 84, 119 |
| `insight` | 107, 131, 184 | `stat.text` | 71, 111, 136 |
| `levels` | 117, 157, 191 | tip | 53, 73, 106 |
| `lines` | 32, 49, 64 | `plan` | 83, 102, 123 |
| `body` | 282, 361, 444 | | |

### 6.3 Result sections, in this order

| # | id | Title | Content |
|---|---|---|---|
| 1 | `overview` | Your Work Mix | One bold sentence naming the one or two strongest needs, each with its end of the scale. The main chart. Then "How this fits with ADHD" with sources, including the limit from 4.2 question 6 |
| 2 | `matches` | Work You May Not Have Thought Of | The six jobs. Each: title, label, `day`, why it fits, the catch, the way in, source number. If any has `risk`, one `.sub-note` below the list about safety at work |
| 3 | `search` | How to Find Them | For the top three jobs, the `search` titles and `tryIt`. Then four sourced, practical ways to find work that is rarely advertised. One of them explains how to use the five needs to discover jobs that aren't in our list |
| 4 | `signs` | What You May Have Been Told | `cards()`. Front "You may have heard", back: the need's heading |
| 5–9 | need keys | the five headings | `skillSection()`, ranked as in 3.3 |
| 10 | `hidden` | Doors You Closed Early | `hiddenSection()` with its own picture |
| 11 | `next` | Your One-Hour Test | The job ad check (7.4), the plan box with the first job's `plan`, "If work is wearing you out" (when to talk to a doctor, or ask for changes at work, with no country-specific law), then `endButtons()` |
| 12 | `sources` | Sources | Made by the engine |

For the need sections:

- `lines` and `levels` have three versions each. The low version describes the low end as a real preference, never as an absence ("You do your best work with people around", not "You don't need quiet").
- Tips and plans depend on the end of the scale. Write four tips for the low end and four for the high end. A moderate score gets the first two of each. Pass `skillSection()` a copy of the need with the right `tips`.
- `skillSection()` leaves out "What's easy to miss" when the level is low. Here low is as relevant as high, so pass that part through `extra` when the level is low. Don't change `ui.js`.
- `HIDDEN` needs `lines`, `levels`, `body`, `unseen`, `lead` and **three** tips.

Special cases that need their own copy:

- **Flat profile** (highest and lowest need less than 10 apart): say that no need stands out, that the six jobs are only starting points, and that comparing a good and a bad day at work or school will tell them more.
- **Needs that pull apart** (`quiet` and `pace` both high, or `own` low and `new` high): one sentence that names the tension and what kind of setting can hold both.
- **No cards** (`signs` is empty): the `none` text of `cards()`.

### 6.4 Entry window

In `ENTRIES` in `entry.js`: `scene`, `link: 'Career quiz'`, `event`, `heading` (a question, at most 50 characters) and `text`, which continues the sentence "The Career Check ..." in one sentence of 100 to 150 characters.

### 6.5 Stop here

Show me, in the chat: the 24 statements, the 40 jobs with their ratings, the header line and intro, the source list with full text or abstract marked, everything you couldn't confirm, and any job you swapped and why. Link to the two files. **Then wait for my approval.** Don't write page code before that. The research and the ratings script are fine.

## 7. Phase 3: build

### 7.1 Files

| New | Purpose |
|---|---|
| `career-check.html` | Copy of `growth-check.html` with its own title, description, body class and script. Keep `noindex,nofollow` |
| `js/subquiz/career.js` | Result sections and the `runQuiz()` call |
| `js/subquiz/data-career.js` | `QUESTIONS`, `SKILL_ORDER`, `SKILLS`, `HIDDEN`, `AREAS`, `SOURCES` |
| `js/subquiz/data-career-jobs.js` | The 40 jobs |
| `js/subquiz/match-careers.js` | Matching |
| `js/subquiz/visuals-career.js` | Hero, five scenes, main chart, hidden picture |
| `assets/quiz-art/career-*.svg` | Only if the inked style is live (7.3) |
| `scripts/build-career-ratings.py` | Ratings from O\*NET data |
| `scripts/check-career-quiz.mjs` | The automatic checks in section 10 |

| May be changed | Only this |
|---|---|
| `js/subquiz/registry.js` | Add `career` first |
| `js/subquiz/entry.js` | Import the hero, add `ENTRIES.career`, correct the header comment |
| `js/subquiz/variants.css` | Add `--tint` for `.theme-career` and a "Career" block with the prefix `ca-` |
| `js/screens/results/template.js` | Show the quiz window in the Career section (7.2) |
| `scripts/build-quiz-art.py`, `js/subquiz/art-alt.js` | Only the career pictures, only if 7.3 calls for them |
| `README.md` | Add the fifth quiz to the list of sub quizzes |
| `STYLE_GUIDE.md` | Add a Career column to the table in section 12, and the level colours from 7.3 to section 2.4 |

Change nothing else. If you think `engine.js`, `scoring.js`, `ui.js`, `drawing.js`, `scene3d.js` or `subquiz.css` must change, that is a stop rule.

### 7.2 Showing it on the results page

`renderAreas` now calls `sectionWindows('areas', ..., { quiz: false, lockKey: 'career' })`. Inside `sectionWindows`, the section id is also used as the quiz key, but here they differ: the section is `areas` and the quiz is `career`. Let the `quiz` option hold the quiz key, defaulting to `id`, with a falsy value meaning no quiz. Pass `quiz: 'career'` from `renderAreas` and correct its comment. The Relationships and Executive sections must produce exactly the same HTML as before.

The window appears above the guide window in both the locked and unlocked state, and not in shared links.

### 7.3 Look

**Which art style.** The four quizzes are moving from block-built scenes (`visuals-*.js`) to hand-inked pictures (`assets/quiz-art/`, made by `scripts/build-quiz-art.py`, with alt text in `js/subquiz/art-alt.js`). When Phase 3 starts, check which one the live quizzes load.
- If they load the inked pictures: make the hero, five need pictures and the hidden picture in that style, with three versions each (0 low, 1 moderate, 2 high) and alt text, named `career-<key>-<0|1|2>.svg` and `career-hero.svg`. Put the drawing functions in the same script and add nothing else to it. Both ends show a contented person, because neither end is worse.
- If they still load block scenes: build those, as described below, and say so in the report.
- The main chart follows the other quizzes' main charts either way.


- All existing tokens, fonts, spacing, corners, buttons and the answer bar stay as they are. **No new colours, fonts, radii or shadows.** Every value comes from `STYLE_GUIDE.md`.
- Page character: tint `#FFF1C6`, card front `#FEDD77` to `#F5C22E`, card back border `#F5C22E`. The four supporting colours are already used by other pages, so this page gets its character from its metaphor.
- Level colours, neutral because neither end is better: low `#B2C2F9`, moderate `#FEDD77`, high `#F5C22E`. No coral or teal for scores. `hidden` uses the normal `LEVEL_COLOR`.
- Metaphor: **a mixing desk.** The person sets five sliders, and a job is a mix.
- **Main chart:** with `stage3d()` and `mount3d()`, five parallel tracks on one platform, each with a block that sits at the score's exact position from 0 to 100, thin marks at 40 and 60, and a numbered pin. The blocks slide out from 50 while the chart grows in. Beside it `chartKey()`, whose small text names the end ("Leans towards quiet", "In the middle"). A sentence says how to read it, and that neither side is better.
- **Hero:** the mixing desk with one periwinkle person, about 15 to 40 blocks, readable at 190px high in the entry window.
- **Five scenes**, one idea each, built with `scene()`. One thing changes with the score, and both ends look like good places to be. No missing "ghost" blocks at the low end, because nothing is missing.
- **Hidden picture:** a corridor with ten doors. The number of closed doors is the score divided by 10 and rounded, and the caption states the count.
- **Job list:** six numbered rows based on `.sub-list`, with the label as a pill. No stock icons, photos or emojis.

### 7.4 The job ad check (final activity)

A small tool in section `next`. For a job ad the person has open, it lists their three strongest needs. For each: the words to look for in the ad that point to **their** end of the scale, and one question to ask the employer if the ad doesn't say. Each row has two buttons, "Yes, it fits" and "No, or not sure" (`aria-pressed`). A `role="status"` line sums up the answers in a sentence and says what to ask next. Saved in `localStorage` under `adhdCareerCheckAd` with the same error handling as `mountWeek` in `growth.js`, plus a quiet "Check another ad" button that clears it. Don't repeat the table "Ten Things to Look For in a Job" from the paid guide word for word.

### 7.5 Traps in the existing code

- `engine.js` looks up `#exCopy`, `#exPlan` and `#exRetake` without checking that they exist. The results page breaks unless it has exactly one `planBox()` and one `endButtons()`.
- `renderQuizLinks()` reads `ENTRIES[key]` for every entry in `QUIZZES`. If `career` is in the registry and missing from `ENTRIES`, the **whole results page** breaks. Add both in the same edit.
- `mount3d()` finds only the first `.sc-stage`: one 3D chart per page.
- Source tags match `\[(\w+)\]`. Keys can hold letters, digits and underscores, but no hyphens. Use square brackets in copy for nothing else.
- Copy is inserted as HTML. Write `&amp;` for "&", and never put user input into it.
- Section ids are page anchors. `overview`, `matches`, `search`, `signs`, `hidden`, `next`, `sources` and the five need keys must all be different.
- Pass every selector that should animate on scroll through `observe`.
- Source numbers follow page order because sections are built in order. Call `c.text()` and `c.ref()` only while building sections, never in `mount`.
- `mount` may return a clean-up function. Return the one from `mount3d()`.

## 8. Accessibility and sizes

`STYLE_GUIDE.md` section 14 applies in full. Check at 390px, 768px and 1440px wide. No sideways scrolling at 390px. Everything works with the keyboard and with reduced motion. Every drawing is `aria-hidden` and its facts are in the text.

## 9. Not part of this task

- No change to the main quiz, scoring, pricing, locks, purchases, the career guide or its files.
- No link from the quiz to the paid guide, and no teaser for it. The "Back to my full report" button returns to the Career section, where the guide window already is.
- No PDF, email, analytics beyond the one click event, or job search API.
- No commit, push, branch or deployment. I'll do that.

## 10. Checks

### Automatic: `node scripts/check-career-quiz.mjs`

It must finish within a minute and exit with an error if anything fails:

1. 24 statements, 4 per group, neighbouring statements never from the same group, two reversed per need, one in `hidden`.
2. All fields present and lengths within the minimum and maximum of 6.2, with 15% tolerance.
3. 40 jobs, 8 families of 5, no duplicate key or O\*NET code, five ratings from 0 to 100 each, no job from the excluded list.
4. The mix from 5.1, using `degree`, `seated` and `rate.quiet`.
5. Every `[key]`, `stat.ref` and job `ref` exists in `SOURCES`, and every source is used at least once.
6. With 5,000 random profiles and a fixed seed: every job appears in at least 1% of the top sixes, none in more than 35%, and never more than two per family. If this fails, swap jobs. Don't change ratings.
7. No forbidden word or character from 6.1 in any copy.

Also run `node --check` on every new and changed JS file, and compare the HTML of `sectionWindows` for Relationships and Executive before and after your change.

### In the browser

**Never submit the email form.** `.env` holds live beehiiv credentials, so a submission creates a real subscriber. Use the dev server on `http://localhost:8080` if it is already running, and don't restart or stop it. Otherwise serve the folder with `npx live-server --port=8090 --no-browser` and stop only that process afterwards. For the results page, open `/?dev=1` and use the "results → inattentive" button.

Save the values of `adhdQuizDevLockOverrides` and `adhdQuizPurchases` before testing, and put them back afterwards.

1. Fill in the quiz by mouse and by keyboard. Reload halfway: the answers are still there. Submit with gaps: the first missing card is shown.
2. Results for seven answer sets: all "Exactly like me", all "Not like me at all", all in the middle, one strong high need, one strong low need, `quiet` and `pace` both high, and a mixed realistic one. Read the complete text of each. It must make sense, never contradict itself and never treat a low score as a fault.
3. By hand, recalculate the fit of the first job for one profile.
4. The Career section with the quiz window: locked, unlocked, completed state, and shared link (no window). "Go back" lands on the window. The sidebar link is there and comes first.
5. The other four quizzes still open and show their results.
6. Compare `career-check.html` and `growth-check.html` side by side at all three widths, for the test and the results. List every difference that isn't in 7.3 and fix it.
7. No console errors. Every source link opens the right page.

If something can't be tested in your environment, say so. Don't report it as passed.

## 11. Report

When you finish, return:

1. Files added and changed, with one line each.
2. Each check from section 10: passed, failed, or not tested.
3. Claims that rest on an abstract only, and anything not confirmed.
4. The O\*NET release used, and jobs marked `broad`.
5. Differences between this prompt and the code.
6. Choices you made that this prompt didn't cover.
7. Screenshots of the test, the overview and the job list at 390px and 1440px, if your tools allow it.

## 12. Stop and ask me if

- a shared file outside the "May be changed" list would have to change
- the O\*NET data can't be downloaded in either version
- fewer than 40 jobs meet the sourcing rules
- my uncommitted work conflicts with a change you need to make
- you would have to guess a fact, a rating or a medical or legal rule

For anything smaller, take the option closest to `growth.js` and `STYLE_GUIDE.md` and list it in the report.
