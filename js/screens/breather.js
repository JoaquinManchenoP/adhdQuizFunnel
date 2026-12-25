/* ============================================================
   Screen: breather
   ============================================================ */

import { prefersReducedMotion } from '../utils.js';

// js/main.js shows a breather after every 6 of the 34 questions, so 5 in
// total: keep this list at 5 and each one is seen once. The images have
// different proportions; `.breather-icon` fits them all into one slot.
export const BREATHERS = [
  { message: "It's okay if some of these feel familiar. That's kind of the point.", image: "assets/breathers/breather-1-overwhelm.png", alt: "A person overwhelmed at a desk, buried under stacks of paper with their head in their hands" },
  { message: "No right or wrong answers. Just be honest with yourself.", image: "assets/breathers/breather-2-reflection.png", alt: "A girl sitting alone on a dock, looking out over a lake at sunset" },
  { message: "Noticing these patterns is already a step forward.", image: "assets/breathers/breather-3-progress.png", alt: "Two children walking hand in hand up a sunlit path" },
  { message: "You're not the only one who feels this way. More people relate than you'd think.", image: "assets/breathers/breather-4-community.png", alt: "Two kids playing with a ball while a man reads a book under a tree in the park" },
  { message: "Almost through. Take a breath before the last few.", image: "assets/breathers/breather-5-almost-there.png", alt: "Two people sitting together on a park bench, talking" },
];

export function renderBreather(state) {
  const b = BREATHERS[state.breatherIndex];
  // Pulsing skeleton sits behind the <img> (see index.html's
  // .breather-img-skeleton) and covers the time before the image has
  // actually loaded/decoded — index.html's <head> also preloads all 5
  // of these well ahead of time, so in practice this skeleton is only
  // ever visible briefly, if at all. The img starts at opacity:0 (CSS)
  // and only fades in once one of these two handlers fires: `loaded`
  // triggers the real fade-in; the error path just hides the skeleton
  // so a broken image doesn't leave a permanently-pulsing placeholder
  // behind it. decoding="async" + the `complete` check below handle the
  // case where the browser serves this <img> from cache so fast the
  // 'load' event has effectively already fired by the time this markup
  // is parsed and the element exists.
  return `
    <div class="fade-in breather">
      <div class="breather-icon char-pop-in">
        <div class="breather-img-skeleton"></div>
        <img class="breather-img" src="${b.image}" alt="${b.alt}" loading="eager" decoding="async"
          onload="this.classList.add('loaded'); this.previousElementSibling.classList.add('hide');"
          onerror="this.previousElementSibling.classList.add('hide');">
      </div>
      <p class="breather-text">${b.message}</p>
      <div class="breather-timer-track"><div class="breather-timer-fill" id="breatherTimerFill" style="background:var(--accent);"></div></div>
    </div>
  `;
}

// Covers the cache-hit race above: by the time this runs (right after
// render() sets #card.innerHTML — see js/main.js), a cached image may
// already be `.complete` with its 'load' event having fired before any
// handler existed to catch it, which would otherwise leave it stuck at
// opacity:0 behind an endlessly-pulsing skeleton forever.
export function ensureBreatherImageVisible() {
  const img = document.querySelector('.breather-img');
  if (img && img.complete) {
    img.classList.add('loaded');
    if (img.previousElementSibling) img.previousElementSibling.classList.add('hide');
  }
}

export function animateBreatherTimer() {
  const fill = document.getElementById('breatherTimerFill');
  if (!fill) return;
  if (prefersReducedMotion()) { fill.style.width = '100%'; return; }
  requestAnimationFrame(() => { fill.style.transition = 'width 4s linear'; fill.style.width = '100%'; });
}
