# Build log

## INITIAL PROMPT
2026-12-23. User text, verbatim:

> Now, I want you to create another section similar to the ones that we already have. Ideally, it would be one of the longer ones, or similar to one of the longer ones such as growth, but it's not necessary, depending on what you can find in your research.But what I want you to do is to create a new section under emotional regulation called executive dysfunction. To research on that section and create another that section in the similar style with the similar lock and unlock the versions or states rather and place it directly under the emotional regulation section.Make sure to do extensive research first, and that the tone, style, and everything match what we already have. Make sure to do extensive research first, and that the tone, style, and everything match what we already have.

## GIT SETUP
- Project: existing project (adhdQuiz). The work is a feature.
- Current branch: `results-career-growth-sections` (pushed to origin at `dc84e2c`).
- Uncommitted changes in 5 files (from the previous work in this session):
  `js/screens/results.js`, `js/screens/results/data/inattentive.js`, `js/screens/results/styles.js`, `js/screens/results/template.js`, `js/screens/results/unlocks.js`.
- Build location: current branch `results-career-growth-sections` (user selected).
- Uncommitted changes: committed first (user selected). Local commit `79a23de`. Not pushed.

## DECISIONS
- Round 1: Claude researches and writes all copy. The copy is a draft for user review.
- Round 1: the section has 4 lists, like Growth. Each list has 10 items.
- Round 1: the locked state shows 2 readable weaknesses.
- Round 1: the locked state shows 2 unlock cards (on the weaknesses and on the last list).
- Round 2: heading "Executive Dysfunction", sidebar label "Executive Function".
- Round 2: the intro includes 1-2 research figures, like Emotional Regulation.
- Round 2: British spelling, like Emotional Regulation.
- Round 2: topics of lists 3 and 4: the user will send examples.
- Round 3: the user sent 4 example screenshots (examples/This function quiz./). They show a small test: test page with questions, then results in 3 sub-areas. Each sub-area has a heading, a level line ("You have a moderate level of ..."), 2-3 paragraphs, a "Things to Try Now" list and an extra subsection.
- Round 3: use the results layout only. No new questions. Levels come from the answers of the main quiz.
- Round 3: combine both formats. Keep intro + Your Strengths + Your Weaknesses. Add the sub-areas.
- Round 3: 3 sub-areas. Research selects them.
- Round 3: locked state: the first sub-area is readable in full. The other sub-areas show heading and level line; their text is blurred.
- Finding: the quiz already stores 3 matching scores in every snapshot (`pcts`): `paralysis` (questions 0, 2, 6), `time` (13, 17, 21), `overload` (1, 8, 9, 10, 11, 14). Saved and shared links already carry them. No new scoring and no storage change are necessary.
- Round 4: reuse the saved scores. Sub-areas: "Getting Started" (`pcts.paralysis`), "Time Awareness" (`pcts.time`), "Keeping Track" (`pcts.overload`).
- Round 4: the level line and the first paragraph change with the level. The other paragraphs and Things to Try Now are the same for all levels.
- Round 4: order: intro, Strengths, Weaknesses (card 1), sub-area 1 in full, sub-areas 2-3 blurred (card 2 on the last one).
- Round 4: each sub-area has a lead-in line, 5 Things to Try Now bullets and a closing paragraph.
- Note: the 3 sub-areas replace "lists 3 and 4" from round 1.
- Round 5: level line uses difficulty framing: "Getting started is a small / moderate / big challenge for you."
- Round 5: no extra subsection after Things to Try Now.
- Round 5: sidebar shows sections only ("Executive Function").
- Round 5: upgrade window "Unlock Your Follow-Through", copy "Upgrade to the Complete bundle and get more done:", same items as the other windows.
- Round 6: shared links show the free parts only: intro, Strengths, 2 free weaknesses, sub-area 1 in full. No blur, no cards.
- Round 6: if a sub-area has no score, hide the level line and the level paragraph.
- Round 6: project style: bold level line with a small 3-step level bar; Things to Try Now bullets with the page's small icon tiles.
- Round 6: QA checks 1440 px and 390 px, in locked, unlocked and shared states.
- Round 7: stricter claims: no prevalence figures. Add "This is not a diagnosis" at the end of the section. (Conflict with round 2 "include 1-2 research figures": open.)
- Round 7: research sources go in `.build/research.md`, not on the page.
- Round 7: no title the same as a title in another section. Similar topics are allowed with a new angle.
- Round 8: numbers only if the source is a legitimate medical research source: a peer-reviewed study, a medical research institute or a recognised hospital. Not a normal website, and not a general health website. (User text, paraphrased.)
- Round 8: "not a diagnosis" line: small muted note: "This is not a diagnosis. Only a qualified professional can assess ADHD."
- Round 8: M1 = research + copy draft in `.build/copy-draft.md`. The user approves the copy. M2 = build + QA.
- Round 9: sources show only in `.build/research.md`, not on the page.
- Round 9: prevalence numbers are allowed with a legitimate medical research source. This replaces the round 7 "no prevalence" rule.
- Round 9: each research claim, with or without a number, needs a legitimate medical research source in `.build/research.md`.
- Round 10: copy draft format: `.build/copy-draft.md`, in page order, with a source tag after each claim.
- Round 10: the source rule applies to the new section only. Do not change other sections.
- Round 10: the user confirmed all assumptions (Section Six, band b with wave, `personal_profile`, inattentive only, 2-paragraph intro, level thresholds).
- Round 10: the user typed "Context Complete" as the answer to the research-depth question. The interview stopped. Research depth stays ASSUMED: 8-15 legitimate medical sources, at least 2 for each sub-area.

## UNDERSTANDING LOG (final, after round 10)
### KNOWN
- New section name: Executive Dysfunction. Position: directly after Emotional Regulation.
- Same structure, style and tone as Growth, Relationships and Emotional Regulation.
- Same locked and unlocked states as those sections.
- Format: intro, Your Strengths (10), Your Weaknesses (10), then 3 sub-areas: Getting Started, Time Awareness, Keeping Track.
- Each sub-area: heading, level line, 2-3 paragraphs (the first one changes with the level), lead-in line, 5 Things to Try Now bullets, closing paragraph.
- Scores: `pcts.paralysis`, `pcts.time`, `pcts.overload`. No scoring change.
- Locked: all strengths, 2 weaknesses (card 1), then blur. Sub-area 1 in full. Sub-areas 2-3: heading + level line, text blurred (card 2 on the last one).
- Levels come from main-quiz answers. No new questions.
- Claude does extensive research first and writes all copy as a draft.
- Heading "Executive Dysfunction". Sidebar label "Executive Function".
- British spelling. Each research claim and each number (prevalence included) needs a legitimate medical research source (peer-reviewed study, research institute, recognised hospital), recorded only in `.build/research.md`. Section ends with the small muted note "This is not a diagnosis. Only a qualified professional can assess ADHD."
- M1: research + copy draft, user approval. M2: build + QA.
- Sources in `.build/research.md`. No title repeated from another section.
- Level line: "<Sub-area> is a small / moderate / big challenge for you." No extra subsection. Sidebar: sections only.
- Unlocked section ends with window "Unlock Your Follow-Through" ("Upgrade to the Complete bundle and get more done:").
- Shared view: free parts only. No score: hide level line and level paragraph.
- Look: bold level line + 3-step level bar; bullets with icon tiles. QA at 1440 px and 390 px, all 3 states.
- "Section Six", band b with wave, product `personal_profile`, lock key `inattentive:executive`, inattentive only, 2-paragraph intro, levels low < 40, moderate 40-60, high > 60 (confirmed round 10).
- Copy draft: `.build/copy-draft.md`. Source rule: new section only.
### ASSUMED
- Research depth: 8-15 legitimate medical sources, at least 2 for each sub-area.
- The upgrade window is hidden for non-buyers, like the others.
- Unlock card copy follows the pattern "Get your personal profile to see {n} more ...".
### UNKNOWN
- None open. CONTEXT COMPLETE received.

## MILESTONES
- M1 closed 2026-12-23. User approved the copy and selected CONTINUE.
