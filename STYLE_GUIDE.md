# Style guide: friendly quiz and results pages

**For the AI agent reading this:** this file describes the complete visual style of an existing set of quiz pages and their results pages. Use it to give a different project the same look and feel. All values are taken from the working code, so use them exactly. Do not add new colours, fonts or corner sizes. If something isn't covered, pick the closest pattern here and tell the user what you chose.

The style is what you are copying, not the content. The quiz topics (ADHD, emotions, growth, relationships) are only examples. Use the new project's own subject, words and logo.

**Contents**
1. The style in short
2. Colours
3. Typography
4. Spacing, sizes, corners and shadows
5. Page layout
6. The quiz page
7. The results page
8. Components
9. Illustrations
10. Charts
11. Motion
12. How each page gets its own character
13. Writing style
14. Accessibility
15. Do and don't
16. Final checklist
17. Starter code

---

## 1. The style in short

Warm, calm, playful and clear. It should feel like a kind friend who is good at explaining things, not like a clinic, a corporate dashboard or a children's game.

What makes it recognisable:

- **White pages with a soft tinted header** that ends in a gentle wave.
- **One warm yellow (`#FFD559`)** for every main button, progress bar and selected answer.
- **Big, rounded headings (Fredoka)** above quiet, very readable text (Inter).
- **Hand-drawn ink scenes**, the same ones as in the guides, in yellow, coral, teal and periwinkle blue.
- **Results drawn simply**: flat bars, thermometers, roots. The size follows the person's score.
- **Lots of white space.** One idea at a time, short text, wide gaps between sections.
- **Generous rounding everywhere**, with very few hard edges and very few outlines.

The controls people use (buttons, answers, menus) are **flat and simple**. The playfulness belongs in the illustrations. Keep that split: it is what stops the pages from feeling busy.

---

## 2. Colours

### 2.1 Core

| Name | Hex | Use |
|---|---|---|
| Accent yellow | `#FFD559` | Main buttons, progress bar, selected answers, borders on turned cards |
| Ink | `#2A2A2A` | Headings, button text, number pins. Never use pure black |
| Text | `#3C3C3C` | Reading text |
| Soft text | `#6B6B6B` | Captions, small labels, helper text |
| White | `#FFFFFF` | Page background |
| Card | `#FCFCFA` | Background of an unanswered question card |
| Border | `#F2F2ED` | Border of cards |
| Line | `#E9E9E2` | Dividers between sections and list rows |
| Track | `#F1F1EA` | Empty part of progress bars and meters |
| Empty answer | `#EDEDE5` | Empty parts of the answer bar |
| Quiet button border | `#D9D9D2` | Outline of secondary buttons |

### 2.2 Yellow scale (the brand family)

| Step | Hex | Use |
|---|---|---|
| 50 | `#FFFAEA` | Palest background: header, answered cards, illustration boxes |
| 100 | `#FFF1C6` | Highlight boxes, pills, hover on rows, answer preview |
| 300 | `#FEDD77` | Low level in charts, solid lower edge of the plan box |
| 500 | `#F5C22E` | Hover on yellow buttons, medium level in charts, active menu marker, focus ring |
| 700 | `#A67A0C` | Slider colour, dashed outlines of missing blocks |
| 800 | `#6E5008` | Links, small labels on pale yellow, big numbers in highlight boxes |

Never put yellow text on white, because it can't be read. When text should feel yellow, use step 800.

### 2.3 Supporting colours

These appear in illustrations, charts, icons and page themes. **Never use them for main buttons.**

| Name | Hex | Pale version | Use |
|---|---|---|---|
| Coral | `#FF9B85` | `#FFDCD4`, `#FFE9E5` | High level in charts, peaks, roofs. Pale: safety notes, skin tone of the figures |
| Deep coral | `#E8836C` | | Shaded side of coral shapes |
| Teal | `#5EC8A8` | `#A9E3D0`, `#E9F5F1` | Ground in the scenes, plants, "going well". Pale: tip icons |
| Deep teal | `#2D9C8F` | | Arrows in tips, comparison lines, darker plant parts |
| Periwinkle | `#8CA3F5` | `#B2C2F9`, `#DEE7FF` | The person in the scenes, message bubbles |
| Soil brown | `#A6875A`, `#8A6B42` | | Only for earth in drawings |

### 2.4 Colours for scores

Scores run from 0 to 100 and have three levels.

| Level | Range | When high means **more difficulty** | When high means **more strength** |
|---|---|---|---|
| Low | below 40 | `#FEDD77` pale yellow | `#FF9B85` coral |
| Moderate | 40 to 60 | `#F5C22E` gold | `#F5C22E` gold |
| High | above 60 | `#FF9B85` coral | `#5EC8A8` teal |

- Don't use red, and don't use a red, amber, green traffic light. Coral says "look here", not "you failed".
- Colour never carries the meaning alone. The number and a word are always next to it.

### 2.5 How much of each

Roughly 75% white, 15% pale tints, 7% yellow, 3% supporting colours. Text comes on top of that. If a screen looks colourful before you notice the illustration, there is too much colour.

---

## 3. Typography

Three Google fonts, each with one job:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=Nunito:wght@800&display=swap" rel="stylesheet">
```

| Font | Job |
|---|---|
| **Fredoka** 600 and 700 | Headings, statements in the quiz, all large numbers, chart labels |
| **Inter** 400 to 700 | Everything people read: paragraphs, captions, lists, menus |
| **Nunito** 800 | Buttons only |

| Element | Font | Size | Weight | Line height | Colour |
|---|---|---|---|---|---|
| Page title (h1) | Fredoka | `clamp(36px, 6vw, 60px)` | 700 | 1.08 | Ink |
| Section title (h2) | Fredoka | `clamp(32px, 5vw, 42px)` | 700 | 1.15 | Ink |
| Sub-heading (h3) | Fredoka | 26px | 600 | normal | Ink |
| Quiz statement | Fredoka | 22px | 600 | 1.35 | Ink |
| Chart title | Fredoka | 22px | 600 | normal | Ink |
| List item title | Fredoka | 20px | 600 | 1.3 | Ink |
| Key sentence under a section title | Inter | 20px | 700 | 1.4 | Ink |
| Intro line in the header | Inter | 19px | 400 | 1.55 | Text |
| Reading text | Inter | 18px | 400 | 1.55 | Text |
| Text in lists and notes | Inter | 16px | 400 | 1.55 | Text |
| Captions, helper text | Inter | 14px | 400 | 1.45 | Soft |
| Small labels | Inter | 14px | 600 to 700 | 1.3 | Soft or yellow 800 |
| Button | Nunito | 16px, large 18px | 800 | | Ink |
| Score in a list | Fredoka | 24px | 700 | | Ink |
| Score next to a meter | Fredoka | 28px | 700 | 1 | Ink |
| Big statistic | Fredoka | 34px | 700 | 1.1 | Yellow 800 |

Rules:

- Keep reading text at most `46em` wide.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Left-align everything. Centre only the submit area, the captions of illustrations and small widgets such as the breathing exercise.
- Section titles use Title Case ("What Sets It Off"). Sentences, buttons and labels use sentence case ("See my results").
- Uppercase appears only in the small "Go back" link and small status tags.
- Use `font-variant-numeric: tabular-nums` for numbers that change, such as the progress count.

---

## 4. Spacing, sizes, corners and shadows

**Spacing**

| What | Value |
|---|---|
| Between paragraphs, and between a paragraph and a chart, image or box | **28px**, the same everywhere |
| Section title to the key sentence | 14px |
| Key sentence to the text | 22px |
| Above and below a sub-heading | 36px above, 12px below |
| Between sections | 40px, a 1px line, then 52px |
| Between question cards | 18px |
| Inside large boxes | 26 to 32px on desktop, 22px on phones |
| Page sides on phones | 20px |

**Corners**

| Element | Radius |
|---|---|
| Buttons, pills, tags | 999px |
| Chart boxes | 24px |
| Illustration, plan and data boxes | 22px |
| Question cards, turn-over cards | 20px |
| Highlight box, entry window | 18px |
| Notes | 16px |
| Menu links, list rows | 12px |
| Number tiles, tip icons | 10px |
| Progress bars, meters | 8px |
| Parts of the answer bar | 4px, and 16px at the two outer ends |

**Shadows.** Most boxes have none and are separated by a tint or a thin line. Use a shadow only for things that are lifted:

| Element | Shadow |
|---|---|
| Entry window | `0 18px 50px rgba(0,0,0,.13), 0 2px 8px rgba(0,0,0,.05)` |
| Plan box | `0 10px 0 #FEDD77` (a solid edge, no blur) |

**Breakpoints:** 720px (header, charts and picture-plus-text go to two columns), 900px (question cards go to two columns), 1024px (side menu appears).

---

## 5. Page layout

- Content width: at most **1180px**, centred, with 20px on each side.
- Background: white. Colour comes from the header, boxes and drawings.
- No fixed navigation bar. The header holds a "Go back" link and nothing else.

**Header (all pages)**

- Full-width band in the page's tint, or `#FFFAEA`. Padding 28px at the top and 74px at the bottom.
- Left: "← GO BACK" (14px, bold, uppercase, yellow 800), the h1, and one intro line of at most `32em`.
- Right: a block-built scene, at most 400px wide. Columns are 1.3 to 1. On phones it goes under the text, at most 260px wide.
- The bottom edge is a **soft white wave**, 60px high:

```html
<svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"
     style="position:absolute;left:0;bottom:-1px;width:100%;height:60px">
  <path fill="#fff" d="M0,50 C260,115 460,5 720,45 C980,85 1180,10 1440,55 L1440,120 L0,120 Z"/>
</svg>
```

- On the results page the header is quieter: the same scene sits behind the text at the right, 420px wide, in greyscale at 22% opacity (280px and 15% on phones).

---

## 6. The quiz page

All statements are on **one scrolling page**. Order from top to bottom:

1. **Header** with the title and one line saying what people will find out.
2. **"Completed" box**, only if the person has done the quiz before: 5px gold top edge, "✓ Completed", and a "View results" button.
3. **Intro**: a one-line question, a short explanation, what to think about while answering, and one kind closing line. Four short paragraphs at most.
4. **Progress bar**, which sticks to the top while scrolling.
5. **24 question cards.**
6. **Submit**: a large centred button, "See my results →", with a short privacy note below.

Don't print the number of questions or the time needed as a selling line in the intro.

### 6.1 Progress bar

Sticky, white background, 1px line below, 14px padding above and below. The track is 10px high with an 8px radius, `#F1F1EA`, and fills with `#FFD559` in 0.3s. On the right: "3 of 24" in 14px bold.

### 6.2 Question card

- From 900px wide: statement on the left, answer bar on the right (at most 480px), 44px between them, padding 28px 32px. On phones: statement on top, bar below, padding 26px 22px.
- **Unanswered:** background `#FCFCFA`, border 1.5px `#F2F2ED`.
- **Answered:** background `#FFFAEA`, border `#FFF1C6`. The page slowly turns warm as people make progress.
- **Missed:** border `#F5C22E` with a 3px `#FFF1C6` ring, and the text "Please choose an answer here." in yellow 800. No red.

### 6.3 Answer bar

This is the most used control, so it is deliberately plain. **It is the same in every quiz.**

- One flat, rounded bar in **seven equal parts**, 32px high with 3px gaps. The click area is taller, 44px.
- Empty parts are `#EDEDE5`. Choosing a part fills **every part up to it** with `#FFD559`. More yellow means "more like me".
- The chosen part has a small ink-coloured tick. There are no other icons.
- Before choosing: "Not like me" on the left and "Exactly like me" on the right, in small grey text.
- After choosing: those two labels disappear, and one centred pill shows the answer in words.
- The seven answers, left to right: *Not like me at all, Mostly not like me, Not much like me, Somewhere in between, A bit like me, Mostly like me, Exactly like me.*
- With a mouse, the parts up to the pointer turn `#FFF1C6` as a preview.
- **Don't** use rows of circles, different sizes per option, gradients, 3D edges, smileys or agree/disagree in green and purple.

### 6.4 Behaviour

- After the first tap or click on a card, the page scrolls smoothly to the next card after about 0.26s. Changing an earlier answer doesn't scroll. Keyboard use never scrolls by itself.
- Answers are saved in the browser as people go, so a reload loses nothing.
- Submitting with gaps marks the missed cards, says how many are left, and moves to the first one.

---

## 7. The results page

**Layout from 1024px:** reading column plus a 230px side menu on the right, 64px apart. The menu is sticky at 40px from the top, with a 1px line on its left. Links are 15px, weight 600. The current one is yellow 800 with a 3px gold marker. **Below 1024px**, the menu becomes a sticky fold-out bar called "On this page".

**Order of sections:**

1. **Overview**: the main result in one sentence, then the bar chart with the hardest part at the top.
2. **By area of life**: the same answers sorted by situation or people, with its own kind of chart.
3. **Label cards**: up to six, chosen from the person's own answers.
4. **Five skill sections**, from the strongest score to the weakest. All use the pattern below.
5. **The hidden part**: something the person may not have noticed, with a large picture.
6. **First step**: one small thing to do now, plus something to copy or use.
7. **Sources**, numbered in the order they appear.

**Every section starts the same way:** h2, then one bold sentence with the personal result, then the explanation. Someone who reads only the headings and bold sentences should understand their whole result.

**Pattern for a skill section:**

1. h2 and the bold result sentence
2. Meter with the score
3. Illustration on the left, a short personal text on the right
4. A short paragraph with numbered sources
5. Highlight box, only if the fact helps the reader
6. "What's easy to miss" (left out when the score is low)
7. "Things to try now": three or four tips

---

## 8. Components

**Main button.** Yellow pill, ink text, Nunito 800, at least 52px high, 30px side padding. Large version: 60px high, 44px side padding, 18px text. Hover: `#F5C22E`. Pressed: `scale(.97)`. No shadow or border. An arrow "→" may follow the text. One main button per view.

**Quiet button.** The same shape, white, with a 1px `#D9D9D2` border. Hover: `#FFFAEA`. For "Copy", "Retake" and similar.

**Meter.** At most 560px wide. The bar is 14px high with an 8px radius, filled in the level colour. The score is on the right in Fredoka 28px.

**Highlight box (big number).** Background `#FFF1C6`, radius 18px, padding 22px 26px. The number is on the left in Fredoka 34px, yellow 800, with one plain sentence and its source on the right.

**Tips.** No bullets. Each tip starts with a 32px square tile (radius 10px, `#E9F5F1`) holding a teal arrow (`#2D9C8F`). 14px between tips. One or two sentences each, starting with a verb.

**Illustration.** The picture fills its column and has a 22px radius. A short caption below says what it shows: "How many steps it takes to get from calm to upset."

**Chart box.** Radius 22px, background `#FFFAEA` or the page tint. Title and one line on how to read it on top.

**Bar row.** Name in Fredoka 19px (a link to its section), score in Fredoka 24px on the right, an 18px bar in the level colour, and one plain sentence below. The first row can have the ink tag "Start here".

**List with scores.** Rows with 18px padding and a 1px line between them. Fredoka 20px title, score on the right, a sentence below, then one bold sentence with the personal detail. Leave the score out if the chart above already shows it.

**Label cards.** Grid with columns of at least 280px and 18px gaps, 20px radius. The label ("You're overreacting.") is on top in the page's card colour, and the fairer reading is below it. Everything is visible, nothing to click.

**Plan box.** Background `#FFF1C6`, radius 22px, padding 30px, and a solid `#FEDD77` edge below it. It holds one "If..., then..." sentence in Fredoka 24px and a "Copy my plan" button.

**Message bubble.** `#DEE7FF`, corners `26px 26px 26px 6px`, with a small tail at the bottom left. It holds a ready-to-send text and a copy button.

**Note.** Background `#FFE9E5`, radius 16px, padding 20px 24px, 16px text, starting with a bold phrase. Used for safety information. No warning icon.

**Pill or tag.** `#FFF1C6` with yellow 800 text, 14px bold, padding 4px 12px.

**Entry window (the card on another page that leads to a quiz).** White card with a pale yellow glow at the top, a **5px gold top edge** (`#F5C53C`), radius 18px, padding 36px (28px 24px on phones) and the large shadow. Text on the left: a small uppercase tag, a question as the title ("Do people know how much you care?"), one sentence and a yellow button. The scene is on the right, at most 320px wide. The whole card is clickable and lifts by 3px on hover.

**Links in a menu to a quiz.** Yellow box, radius 12px, padding 11px 14px, bold 14px text, with an arrow at the right edge.

---

## 9. Illustrations

The quiz pages use the **same ink drawings as the guides**. The picture rules are in `../adhdGuideKit/ART.md`, and the drawing kit is in `../emotionsGuide/gfx.py` and `ink.py`.

- Hand-drawn dark line (`#3A2C33`), flat colours, a soft shape in one pale colour behind the scene. No gradients, blocks seen from an angle or 3D.
- Only the seven approved people. The reader is always the same person in periwinkle.
- Missing things are drawn with a dashed line: a forgotten promise, an empty place, a step that isn't there yet.
- One scene has one idea, and it must be clear at phone size.
- Every skill has **three versions**: little strain, moderate and high. The page picks the one that fits the score. One thing changes between them, such as the height of the wall, the number of letters or the length of the slope.
- `scripts/build-quiz-art.py` makes all of them, plus their alt texts. Change the script, never the SVG files.

| Idea | What changes with the score |
|---|---|
| Quick reactions | Fewer steps to the top |
| Slow recovery | A longer slope back down |
| Listening | Less of what was said arrives |
| Conflict | A wider gap between two people |
| Self-belief | Firmer ground under the person |
| Hidden effort | A larger part below the surface |

**Avoid:** emojis, stock photos, stock icon sets, brain drawings, thin-line icons as decoration and 3D renders.

---

## 10. Charts

**First ask what the reader learns from it.** If one sentence says the same, write the sentence and leave the chart out.

- **The main chart is a flat bar chart** on every quiz page. The part that needs the most care is at the top and has the tag "Start here". Each bar has its name, number and one plain sentence, and links to its section.
- No turning, dragging, sliders or charts that build themselves up.
- For the areas of life, a simple picture is fine if it's quicker to read than bars: roots at different depths, thermometers, bars with a face beside each name. The size always matches the real number.
- **Numbers and names are real text** next to the shape, never inside the drawing. Don't repeat the numbers in the list below.
- No legends if labels can do the job. No grid lines, pie charts, radar charts or gauges.
- **Groups of people** are shown as 20 faces, with the coloured ones as the share ("11 in 20").
- If a chart is only an illustration, say so in one line. Figures from research always have a source and any important limit.

---

## 11. Motion

The result pages are still. Only things people use may move: buttons and hover (0.15 to 0.2s), the progress bar (0.3s) and the breathing exercise (4 seconds in, 6 seconds out).

With `prefers-reduced-motion: reduce`, everything shows its final state at once. No confetti, parallax, moving backgrounds or text that types itself.

---

## 12. How each page gets its own character

Pages share about 90% of the design. **Only these things change:**

| | Default | Emotions | Relationships | Growth |
|---|---|---|---|---|
| Header tint | `#FFFAEA` | `#FFF3F0` | `#F3F6FF` | `#EEF8F5` |
| Card top | `#FEDD77` | `#FFCFC4` | `#CBD6FC` | `#BFE6DA` |
| Header scene | A wall and a flag | A big wave | Two people and a bridge | Climbing garden |
| Second chart | Bars for each area of life | Thermometers and the shape of a feeling | Bars with faces | Roots at different depths |
| Final activity | Plan to copy | Breathing exercise | Message to send | Seven-day tracker |

**Never change per page:** fonts, buttons, the answer bar, the progress bar, spacing, corners and text colours. Buttons stay yellow on every page.

For a new page, choose one supporting colour, one metaphor and one final activity.

---

## 13. Writing style

The words are part of the style.

- Speak directly to the reader as "you". Use short sentences and everyday words.
- British spelling, unless the new project uses another language or spelling.
- **Kind, never blaming.** "Your reactions often arrive before you can choose them", not "You have poor impulse control".
- **Careful with claims.** Use "may", "often" and "can". Never diagnose.
- **Specific, not general.** "You're back at work and still half in the argument" is better than "You struggle to recover".
- Tips can be done today: "Write the angry message in your notes app, where there is no send button."
- Section titles sound like a person talking: "What Sets It Off", "Who Feels It Most", "What You May Have Heard".
- Buttons say what happens next: "See my results", "Start the quiz", "Copy my plan".
- No exclamation marks in normal text, no emojis, no hype and no em dashes.
- Be open about limits: "It's an illustration of your answers, not a measurement of a real moment."

---

## 14. Accessibility

- Body text is at least 16px and captions at least 14px. The only smaller text is source numbers and tight chart labels on phones (12px).
- Main buttons, answers and the "Go back" link are at least 44px high.
- Keyboard focus is always visible: a 3px `#F5C22E` outline with a 3px gap. On the answer bar it is ink-coloured.
- Answers are real radio buttons in a `fieldset` with a `legend`, visually hidden but usable. Each has its full text as a label.
- Drawings are `aria-hidden`, and the same facts are in the text.
- Dragging is never the only way: there is always a slider or a list.
- Yellow always carries ink-coloured text, never white.

---

## 15. Do and don't

| Do | Don't |
|---|---|
| Keep controls flat and simple | Put 3D edges or gradients on buttons and answers |
| Use yellow for every main button | Match the button colour to the page theme |
| Let one large drawing lead each section | Fill a section with several small icons |
| Separate with space and pale tints | Put everything in bordered boxes |
| Put the result in one bold sentence | Hide the result inside a paragraph |
| Use a chart only when it teaches the reader something | Add 3D, turning or animation to a chart |
| Use coral to draw attention | Use red, or red and green, for scores |
| Use ink `#2A2A2A` | Use pure black or cold greys |

---

## 16. Final checklist

- [ ] White page, tinted header, wave edge
- [ ] Fredoka, Inter and Nunito load, each used for its own job
- [ ] All main buttons are yellow pills with ink text
- [ ] The answer bar is flat, in seven parts, and the same everywhere
- [ ] 28px between text and boxes, everywhere
- [ ] Every section starts with a title and one bold sentence
- [ ] Every drawing follows its score and has a caption
- [ ] Every score is shown as a number, not only as a colour
- [ ] No colours outside section 2, apart from shades of them inside drawings
- [ ] Nothing scrolls sideways at 390px wide
- [ ] Works with the keyboard and with reduced motion

---

## 17. Starter code

Use this as the base. It is plain CSS, HTML and JavaScript, so it can be moved to any framework.

### 17.1 Tokens and basics

```css
:root {
  --accent: #FFD559; --ink: #2A2A2A; --text: #3C3C3C; --soft: #6B6B6B;
  --line: #E9E9E2; --border: #F2F2ED; --card: #FCFCFA; --track: #F1F1EA; --empty: #EDEDE5;
  --y50: #FFFAEA; --y100: #FFF1C6; --y300: #FEDD77; --y500: #F5C22E; --y700: #A67A0C; --y800: #6E5008;
  --coral: #FF9B85; --coral-pale: #FFE9E5; --teal: #5EC8A8; --teal-deep: #2D9C8F; --teal-pale: #E9F5F1;
  --blue: #8CA3F5; --blue-pale: #DEE7FF;
  --flow: 28px;
  --tint: var(--y50); /* changes per page */
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--ink); font: 400 18px/1.55 'Inter', 'Helvetica Neue', Arial, sans-serif; overflow-x: clip; }
h1, h2, h3, h4 { margin: 0; font-family: 'Fredoka', sans-serif; color: var(--ink); text-wrap: balance; }
h1 { font-size: clamp(36px, 6vw, 60px); line-height: 1.08; font-weight: 700; }
h2 { font-size: clamp(32px, 5vw, 42px); line-height: 1.15; font-weight: 700; margin-bottom: 14px; }
h3 { font-size: 26px; font-weight: 600; margin: 36px 0 12px; }
p { margin: 0 0 var(--flow); max-width: 46em; color: var(--text); text-wrap: pretty; }
a { color: var(--y800); }
:focus-visible { outline: 3px solid var(--y500); outline-offset: 3px; border-radius: 6px; }
.wrap { max-width: 1180px; margin: 0 auto; padding: 0 20px; }
.key-line { margin: 0 0 22px; font-weight: 700; font-size: 20px; line-height: 1.4; color: var(--ink); }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 30px; border: 0; border-radius: 999px; background: var(--accent); color: var(--ink); font: 800 16px 'Nunito', sans-serif; text-decoration: none; cursor: pointer; transition: background .15s, transform .15s; }
.btn:hover { background: var(--y500); }
.btn:active { transform: scale(.97); }
.btn.big { min-height: 60px; padding: 0 44px; font-size: 18px; }
.btn.quiet { background: #fff; border: 1px solid #D9D9D2; }
.btn.quiet:hover { background: var(--y50); }

@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }
```

### 17.2 Question card and answer bar

```html
<fieldset class="q">
  <legend><span>You read a message, plan to answer later, and then forget for days.</span></legend>
  <div class="answer">
    <div class="parts">
      <label class="part"><input type="radio" name="q1" value="0" aria-label="Not like me at all"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="1" aria-label="Mostly not like me"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="2" aria-label="Not much like me"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="3" aria-label="Somewhere in between"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="4" aria-label="A bit like me"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="5" aria-label="Mostly like me"><i></i></label>
      <label class="part"><input type="radio" name="q1" value="6" aria-label="Exactly like me"><i></i></label>
    </div>
    <!-- Write the chosen answer's text into .pick with JavaScript -->
    <div class="ends" aria-hidden="true"><span>Not like me</span><b class="pick"></b><span>Exactly like me</span></div>
  </div>
</fieldset>
```

```css
.q { display: grid; gap: 22px; min-width: 0; margin: 18px 0 0; padding: 26px 22px; border: 1.5px solid var(--border); border-radius: 20px; background: var(--card); transition: background .2s, border-color .2s; }
.q:has(input:checked) { background: var(--y50); border-color: var(--y100); }
.q legend { float: left; width: 100%; padding: 0; font: 600 22px/1.35 'Fredoka', sans-serif; text-wrap: balance; }
.answer { min-width: 0; }
.parts { display: flex; }
.part { position: relative; flex: 1 1 0; min-width: 0; padding: 6px 1.5px; cursor: pointer; }
.part input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.part i { display: grid; place-items: center; height: 32px; border-radius: 4px; background: var(--empty); pointer-events: none; transition: background .15s; }
.part:first-child i { border-radius: 16px 4px 4px 16px; }
.part:last-child i { border-radius: 4px 16px 16px 4px; }
.part:has(~ .part input:checked) i, .part input:checked + i { background: var(--accent); }
.part input:checked + i::after { content: ''; width: 13px; height: 7px; border: solid var(--ink); border-width: 0 0 2.5px 2.5px; transform: translateY(-2px) rotate(-45deg); }
.part input:focus-visible + i { outline: 3px solid var(--ink); outline-offset: 2px; }
@media (hover: hover) {
  .parts:not(:has(input:checked)) .part:hover i, .parts:not(:has(input:checked)) .part:has(~ .part:hover) i { background: var(--y100); }
}
.ends { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 28px; margin-top: 6px; padding: 0 3px; font-size: 14px; line-height: 1.3; font-weight: 600; color: var(--soft); }
.pick { padding: 4px 12px; border-radius: 999px; background: var(--y100); color: var(--y800); font-weight: 700; }
.pick:empty { display: none; }
.q:has(input:checked) .ends { justify-content: center; }
.q:has(input:checked) .ends span { display: none; }
@media (min-width: 900px) {
  .q { grid-template-columns: 1fr minmax(0, 480px); gap: 44px; align-items: center; padding: 28px 32px; }
  .q legend { float: none; display: contents; }
  .q legend span { display: block; }
}
```

### 17.3 Results components

```html
<div class="meter" role="img" aria-label="Score 79 out of 100">
  <span class="meter-bar"><i style="width:79%;background:#FF9B85"></i></span>
  <strong>79</strong>
</div>

<aside class="stat"><strong>5 out of 6</strong><p>One plain sentence that explains the number, with its source.</p></aside>

<ul class="tips"><li>Keep a “done” list next to your to-do list.</li><li>Pick a goal you are nine-tenths sure you can reach.</li></ul>

<ul class="cards">
  <li class="card"><h3><small>Someone may have said</small> You're overreacting.</h3><p>It can hurt this much even if they didn't mean much by it. Both can be true.</p></li>
  <!-- more cards -->
</ul>

<div class="plan"><small>Your plan</small><p>If I feel my face get hot, then I say “give me a minute”.</p><button type="button" class="btn quiet">Copy my plan</button></div>
```

```css
.meter { display: flex; align-items: center; gap: 16px; max-width: 560px; margin: 0 0 28px; }
.meter strong { font: 700 28px/1 'Fredoka'; }
.meter-bar { position: relative; flex: 1; height: 14px; border-radius: 8px; background: var(--track); overflow: hidden; }
.meter-bar i { display: block; height: 100%; border-radius: 8px; }

.stat { display: grid; gap: 4px 24px; align-items: center; margin: 0 0 var(--flow); padding: 22px 26px; border-radius: 18px; background: var(--y100); }
.stat strong { font: 700 34px/1.1 'Fredoka'; color: var(--y800); }
.stat p { margin: 0; font-size: 17px; }
@media (min-width: 720px) { .stat { grid-template-columns: auto 1fr; } }

.tips { list-style: none; margin: 0 0 var(--flow); padding: 0; }
.tips li { position: relative; min-height: 32px; padding: 3px 0 0 46px; margin: 0 0 14px; max-width: 46em; color: var(--text); }
.tips li::before { content: ''; position: absolute; left: 0; top: 1px; width: 32px; height: 32px; border-radius: 10px; background: var(--teal-pale) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232D9C8F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h13M13 6.5l5.5 5.5-5.5 5.5'/%3E%3C/svg%3E") center / 18px no-repeat; }

/* The label on top, the fairer reading below it. Nothing to click. */
.cards { list-style: none; display: grid; gap: 18px; margin: 0 0 var(--flow); padding: 0; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
.card { border-radius: 20px; overflow: hidden; background: var(--y50); }
.card h3 { margin: 0; padding: 18px 22px 16px; background: var(--y300); font-size: 21px; line-height: 1.25; }
.card h3 small { display: block; margin-bottom: 4px; font: 600 14px/1.4 'Inter'; }
.card p { margin: 0; padding: 16px 22px 20px; font-size: 16.5px; line-height: 1.5; color: var(--text); }

.plan { margin: 0 0 var(--flow); padding: 30px; border-radius: 22px; background: var(--y100); box-shadow: 0 10px 0 var(--y300); }
.plan small { font-weight: 700; font-size: 15px; color: var(--y800); }
.plan p { margin: 8px 0 20px; color: var(--ink); font: 600 24px/1.35 'Fredoka'; }
```
