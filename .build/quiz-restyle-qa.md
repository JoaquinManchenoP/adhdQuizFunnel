# QA brief: the four quiz pages in the guide style

You review ONE quiz (named in your task). You did not write it. You only read and report. Do not edit any file.

## What the owner asked for
- Change style and tone only. The ideas, the subject of each picture, the facts, the statements and the scoring stay the same.
- Pictures must fit the style and feel of the guides.
- Every chart must earn its place: does it help this reader? Is it as simple as it can be? No spinning, dragging or decoration by animation. (The breathing exercise and the seven-day tracker are tools and may stay.)
- Focus on: value to the reader, tone, sounding human, headlines and hooks.
- Avoid at all costs: cheesy, computer-like, AI-sounding or salesy text.

## The reader
Read `../emotionsGuide/qa/persona.md`. A tired, sceptical adult with ADHD, on a phone, late in the evening.

## Read these first (all read-only)
1. `../adhdGuideKit/QA_AGENT.md` (how to judge, scores, slop tests) and `../adhdGuideKit/ART.md` (picture rules)
2. `../PROMPT.emotions-guide.md` from line 315 (voice and slop tests)

## The material
S = /private/tmp/claude-501/s/727517212483/scratchpad
- NEW screens: `S/after/<quiz>_res_375_mixed.png`, `<quiz>_res_1280_mixed.png`, `_1280_low.png`, `_1280_high.png`, `_375_mid.png`, `<quiz>_test_375_mixed.png`, `<quiz>_test_1280_mixed.png`; windows on the main page `S/after/win.png`. Cut long pictures into pieces with Python PIL (write only inside `S/qa_<quiz>/`) and look at every piece.
- NEW text: `S/after/<quiz>_res_<mixed|low|high|mid>.txt`, `<quiz>_test_mixed.txt`
- OLD: `S/before/<quiz>_res_1280_mixed.png`, `S/before/*_mixed.txt`, old code `S/bk-subquiz/`
- Code: `js/subquiz/data-<name>.js`, `js/subquiz/<name>.js`, `js/subquiz/charts.js`, drawings `assets/quiz-art/<name>-*.svg`. Read ALL 24 insights, all three levels of every skill, tips, plans and messages in the data file, because one page shows only some of them.
- Guide pictures to compare with: `../emotionsGuide/`, look at the page images in its `out/` or `qa/` folders.

## Part A: the reader (do this first, before any rule)
Read the page as the reader. Note where you would stop, roll your eyes, feel judged, feel nothing, or not understand. Score 1 to 10, honestly, with one reason each:
P1 Helps me. P2 Worth my time. P3 Sounds like a person. P4 I recognise myself. P5 Clear at once. P6 Kind.

## Part B: the inspector
1. Headlines and hooks: every heading, lead line, card title, window title. Plain, specific, true, not clever, max 2 lines. Would the reader keep reading?
2. Text: run every slop test. Watch for "You may" at the start of too many sentences, neat closing lines, repeated sentence shapes, the same advice twice, vague comfort, study talk, sales words, em dashes, exclamation marks.
3. Logic: do lead, chart, tag, text and picture agree in low, mid, mixed and high? Any line that is wrong, unkind or odd for that score?
4. Facts: compare each cited sentence with the old text in `S/bk-subquiz/`. Same meaning, same limits, same source? Flag anything stronger than before, and any safety note that is gone.
5. Pictures: same idea as the old one? Same line, faces and colours as the guides? Clear at phone size? Does the picture show what the caption says at each level (0, 1, 2)?
6. Charts: list every chart. For each: what does the reader learn from it, is there a simpler form, is anything unneeded, are the numbers readable on a phone? Verdict keep / simplify / drop.

## Report (max 700 words)
VERDICT: PASS or FIX. PASS only if every score is 8 or higher and nothing in the MUST list is left.
Scores P1 to P6 with reasons.
MUST: numbered. Exact old text or place, what is wrong, exact replacement text.
SHOULD: same form, at most 8.
CHARTS: one line each with verdict.
Do not invent problems to look thorough. If something is good, leave it alone.

## Round 2 and later
- Check each MUST and SHOULD from your last report: fixed, or not? If one was solved differently, judge the result.
- Then read the whole page again as the reader and score again. Look for damage done by the fixes.
- Phone screens now cover the full page: the part below 15,800 px is in `<quiz>_res_375_<mode>_end.png`.
- The people picture in the Relationship Check is now bars with faces. The adults-without-ADHD figure in the Emotional Regulation Check is now 1 in 30.
- Same report form, max 400 words. PASS if every score is 8 or higher and nothing in MUST is left. Small wishes go under SHOULD and don't block a PASS.
