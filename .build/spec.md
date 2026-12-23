# Spec: Executive Dysfunction section (results page, inattentive type)

Status: APPROVED by the user on 2026-12-23.

## 1. Objective
Add a new results-page section, "Executive Dysfunction", directly after Emotional Regulation. It has the same style, tone and lock states as the sections above it. It also has 3 scored sub-areas, based on legitimate medical research.

## 2. Success criteria
Each criterion is testable. QA uses them for all audits.

- SC-1: On the inattentive results page, the section "Executive Dysfunction" is the 5th section after the hero, directly after Emotional Regulation. Its label is "Section Six".
- SC-2: The sidebar shows the entry "Executive Function" after "Emotions", with number 05. The entry scrolls to the section.
- SC-3: The section contains, in this order: label, heading, 2-paragraph intro, Your Strengths (10 items), Your Weaknesses (10 items), sub-areas Getting Started, Time Awareness, Keeping Track, then the muted note "This is not a diagnosis. Only a qualified professional can assess ADHD." The unlocked state then ends with the window "Unlock Your Follow-Through".
- SC-4: Each sub-area has: heading, bold level line with a 3-step level bar, 2-3 paragraphs, a lead-in line, 5 "Things to Try Now" bullets with icon tiles, and a closing paragraph.
- SC-5: Each sub-area level comes from the saved score: Getting Started = `pcts.paralysis`, Time Awareness = `pcts.time`, Keeping Track = `pcts.overload`. Level: low < 40, moderate 40-60, high > 60. The level line reads "<area> is a small / moderate / big challenge for you." The first paragraph changes with the level. All other text is the same for all levels.
- SC-6: If a score is missing, the sub-area shows no level line, no level bar and no level paragraph. The page shows no error.
- SC-7: Locked state (default, no override): all 10 strengths readable; 2 weaknesses readable, 8 blurred, with card 1 "...see 8 more weaknesses."; sub-area 1 readable in full; sub-areas 2-3 show heading, level line and level bar, with the text blurred; card 2 on the last sub-area. Exactly 2 unlock cards. Hidden text is not in the DOM.
- SC-8: Unlocked state (dev override `inattentive:executive` = unlocked): all content readable. No blur and no cards.
- SC-9: With no purchase, the section shows no upgrade window, locked or unlocked. With a purchase, the unlocked section ends with "Unlock Your Follow-Through", copy "Upgrade to the Complete bundle and get more done:". The closing offer footer stays the last element for non-buyers.
- SC-10: Shared link (`shared` mode): intro, Strengths, the 2 free weaknesses and sub-area 1 in full. No blur, no cards, no window.
- SC-11: Desktop 1440 px and mobile 390 px: no horizontal scroll, no overlap, no text cut off, in locked, unlocked and shared states.
- SC-12: All other sections and their HTML are the same as at commit `79a23de`, except the sidebar entry and band order after Emotions.
- SC-13: Copy: British spelling. Tone and sentence length match Emotional Regulation. No item title is the same as a title in another section. 10 + 10 list items, 5 bullets for each sub-area.
- SC-14: Each research claim and each number in the copy has a source in `.build/research.md`. Each source is a peer-reviewed study, a medical research institute or a recognised hospital. No source is a general website or a general health website.
- SC-15: `node --check` passes for each changed JS file. The browser console shows no new errors on the results page.

## 3. Scope and non-scope
Scope:
- Research and source list (`.build/research.md`).
- Copy draft (`.build/copy-draft.md`) and user approval.
- Data block, rendering, styles and lock states for the new section.
- QA at 1440 px and 390 px.

Non-scope:
- No new quiz questions. No scoring change. No snapshot or storage change.
- No change to other sections, their copy or their sources (the Emotions numbers stay as they are).
- No payment work. `rpUnlock` stays a stub.
- No hyperactive-impulsive or combined type content.
- No sub-area entries in the sidebar. No extra subsection after Things to Try Now.
- No push. No merge to main.

## 4. Specification
### 4.1 Data (`js/screens/results/data/inattentive.js`)
New key `executive`, after `emotions`:
- `intro`: 2 paragraphs.
- `lists`: Your Strengths (icon `ok`, 10 items), Your Weaknesses (icon `warn`, `locked_free: 2`, `locked_copy` with `{n}`, 10 items).
- `areas`: 3 objects in order `paralysis`, `time`, `overload`. Each: `heading`, `name` (for the level line), `levels: { low, moderate, high }` (each one paragraph), `body` (1-2 paragraphs), `tryLead`, `try` (5 strings), `closing`.
- `areas_locked_copy`: card 2 copy, with `{n}`.
- `note`: "This is not a diagnosis. Only a qualified professional can assess ADHD."
- A comment at the top of the block: copy is a draft; sources are in `.build/research.md`.

### 4.2 Rendering (`js/screens/results/template.js`)
- `SECTION_DEFS`: new entry `executive`, num 5, band b, heading "Executive Dysfunction", tocLabel "Executive Function", product `personal_profile`.
- Lock key `inattentive:executive`.
- Reuse `renderListSection` patterns for the intro and lists (wave transition, as Relationships).
- New function for the sub-areas. It reads `pcts` and uses `traitLevel()` for the level.
- New `executiveWindow` ("Unlock Your Follow-Through", items `GROWTH_WINDOW_ITEMS`).
- `pcts` must reach the section renderer. It already reaches the hero.

### 4.3 Styles (`js/screens/results/styles.js`)
- Level line, 3-step level bar, Things to Try Now bullets with icon tiles, muted note.
- Use the current tokens (`--space-flow`, `--space-label`) and the current colours. No new colours.

### 4.4 Constraints
- Vanilla ES modules, no build step, no new dependencies.
- Do not stop the user's dev server (localhost:8080).
- QA saves and restores localStorage `adhdQuizDevLockOverrides` (current value `{"inattentive:character-traits":"unlocked"}`) and keeps `adhdQuizPurchases` empty after tests.

## 5. Milestones
### M1: Research and copy
- Objective: research the topic and write all copy as a draft for user approval.
- Exit criteria:
  - `.build/research.md` has 8-15 sources, at least 2 for each sub-area. Each source meets SC-14.
  - `.build/copy-draft.md` has all copy in page order, with a source tag after each claim.
  - The copy meets SC-13 and SC-14.
  - The user approves the copy.
- Tickets: T-1, T-2.

### M2: Build and QA
- Objective: build the section with the approved copy and test it.
- Exit criteria: SC-1 to SC-15 are MET.
- Tickets: T-3, T-4, T-5.

## 6. Tickets
- T-1 Research. Files: `.build/research.md`. Collect sources and findings for executive function in adult ADHD, inattentive type, and for the 3 sub-areas.
- T-2 Copy draft. Depends on T-1. Files: `.build/copy-draft.md`. Write intro, 20 list items, 3 sub-areas (3 level paragraphs each), card copy, window copy, note.
- T-3 Data block. Depends on T-2 and user approval. Files: `js/screens/results/data/inattentive.js`. Put the approved copy in the `executive` key.
- T-4 Rendering and lock states. Depends on T-3. Files: `js/screens/results/template.js`.
- T-5 Styles. Depends on T-4. Files: `js/screens/results/styles.js`.

## 7. Risks and ASSUMED items
- Risk: few legitimate medical sources use the exact terms "task paralysis" or "time blindness". Mitigation: use the research terms (task initiation, time perception, working memory) in sources, and plain words on the page.
- Risk: the 3 saved scores come from 3-6 quiz questions each. The levels are rough. Mitigation: the copy says "your answers suggest", not a firm statement.
- Risk: "Executive Dysfunction" is a negative heading. The user selected it.
- Risk: the Emotions intro numbers do not have a checked source. Out of scope by user decision.
- ASSUMED: research depth 8-15 sources (the user did not answer this question).
- ASSUMED: card copy pattern "Get your personal profile to see {n} more ...".

## 8. Drift from the INITIAL PROMPT
- The prompt asked for a section "similar to the ones we have", maybe as long as Growth. The spec adds 3 scored sub-areas with level lines (from the user's example screenshots). This makes the section longer and more personal than Growth.
- The prompt did not mention sources. The spec adds a strict source rule (user decision, rounds 8-9).
- The prompt did not mention a copy review. The spec adds a review gate at the end of M1.

## 9. Agent plan
- Orchestrator + builder: Claude (main session). Owns T-1 to T-5 in sequence.
- QA: `qa-product-owner` agent. Tests each ticket and drafts each milestone report.
- Reason: all tickets are in one sequence (T-1 > T-2 > T-3 > T-4 > T-5). No tickets can run in parallel. The work is small. Configuration: "very small work" (orchestrator builds, plus 1 QA).
