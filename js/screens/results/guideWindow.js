/* ============================================================
   The window that leads to a guide, a web page made by
   scripts/build-guides.py. Unlocked, it opens the guide. Locked, it offers to unlock the section. Same card as the
   sub quiz windows (.rp-exec-check, js/subquiz/entry.js). To give another
   section a guide, add it to GUIDES and show it with
   template.js's sectionWindows(). `toolkit` belongs to no section: it closes the
   page (template.js's renderToolkit). `tag`, `lockedTag`, `lockedTitle` and
   `lockedEnd` replace the usual wording, and `pdf` turns on the download.

   LIMIT: like every lock here (see unlocks.js), this only hides the link. The
   page itself is public for anyone who knows its address.
   ============================================================ */

import { PRICES } from './config.js';
import { logResultEvent } from './storage.js';
import { escapeHtml } from '../../utils.js';

const GUIDES = {
  areas: {
    page: 'career-guide.html',
    cover: 'assets/guides/career-cover.jpg',
    title: 'ADHD and Careers',
    text: 'Your practical guide to finding work that suits you. See what a normal day is like in 34 careers, choose three, and test one this month.',
    lockedText: 'Get your full results for this section, plus “ADHD and Careers”, a 30-page guide to finding work that suits you.',
  },
  executive: {
    page: 'executive-dysfunction-guide.html',
    cover: 'assets/guides/executive-dysfunction-cover.jpg',
    title: 'Stuck on the First Step',
    text: 'Your practical guide to executive dysfunction and ADHD. Find out why starting is so hard, check 18 signs, and pick something to try today.',
    lockedText: 'Get your full results for this section, plus “Stuck on the First Step”, a 30-page guide to executive dysfunction and ADHD.',
  },
  growth: {
    page: 'growth-guide.html',
    cover: 'assets/guides/growth-cover.jpg',
    title: 'ADHD and Personal Growth',
    text: 'Your practical guide to changing one thing and keeping it going. Choose what to change, make it small enough for a bad day, and find out how to start again after you stop.',
    lockedText: 'Get your full results for this section, plus “ADHD and Personal Growth”, a 30-page guide to changing one thing and keeping it going.',
  },
  relationships: {
    page: 'relationships-guide.html',
    cover: 'assets/guides/relationships-cover.jpg',
    title: 'ADHD and Relationships',
    text: 'Your practical guide for partners, friends and family. Find out what ADHD does between people, tell when it’s behind a problem, and find words to use today.',
    lockedText: 'Get your full results for this section, plus “ADHD and Relationships”, a 30-page guide for partners, friends and family.',
  },
  emotions: {
    page: 'emotions-guide.html',
    cover: 'assets/guides/emotions-cover.jpg',
    title: 'ADHD and Emotions',
    text: 'Your practical guide to handling strong feelings. Find out why they get so big with ADHD, spot a bad day coming, and find words to use today.',
    lockedText: 'Get your full results for this section, plus “ADHD and Emotions”, a 30-page guide to handling strong feelings.',
  },
  toolkit: {
    page: 'everyday-toolkit-guide.html',
    pdf: 'assets/guides/everyday-toolkit-guide.pdf',
    cover: 'assets/guides/everyday-toolkit-cover.jpg',
    tag: 'Printable toolkit',
    title: 'The Everyday ADHD Toolkit',
    text: 'A general, practical guide for everyday life with ADHD. Print day and week planners, habit trackers, checklists, and a dice game for chores.',
    lockedTag: 'Printable toolkit',
    lockedTitle: 'Unlock the Everyday Toolkit',
    lockedText: 'A general, practical guide with 26 pages to print and write on: day and week planners, habit trackers, checklists, and a dice game for chores.',
    lockedEnd: 'It comes',
  },
};

const LOCK = '<span class="rp-guide-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>';

export function guideWindow(section, { locked, resultId }) {
  const g = GUIDES[section];
  const card = ({ tag, title, text, buttons }) => `
        <div class="rp-exec-check rp-guide-window">
          <div class="rp-exec-check-art rp-guide-cover" aria-hidden="true"><div><img src="${g.cover}" width="536" height="760" alt="">${locked ? LOCK : ''}</div></div>
          <div>
            <span class="rp-exec-check-tag">${tag}</span>
            <h3>${title}</h3>
            <p>${text}</p>
            <div class="rp-exec-check-btns">${buttons}</div>
          </div>
        </div>`;
  if (locked) {
    return card({
      tag: g.lockedTag || 'Guide included',
      title: g.lockedTitle || 'Unlock this section now',
      text: `${escapeHtml(g.lockedText)} ${g.lockedEnd || 'Both come'} with your personal profile for €${PRICES.personal_profile}.`,
      buttons: `<button type="button" class="btn primary" onclick="window.rpUnlock && window.rpUnlock('personal_profile','${escapeHtml(resultId)}')">${g.lockedTitle ? 'Unlock now' : 'Unlock section now'}&nbsp;<span aria-hidden="true">→</span></button>`,
    });
  }
  // TODO: "Download PDF" only works for guides with a `pdf`. Add the others when they are ready.
  const download = g.pdf
    ? `<a class="btn quiet" href="${g.pdf}" download onclick="window.rpGuideClick('${section}','download')">Download PDF</a>`
    : '<button type="button" class="btn quiet" disabled>Download PDF</button>';
  return card({
    tag: g.tag || 'Your guide',
    title: escapeHtml(g.title),
    text: escapeHtml(g.text),
    buttons: `<a class="btn primary" href="${g.page}" target="_blank" rel="noopener" onclick="window.rpGuideClick('${section}','open')">Open guide&nbsp;<span aria-hidden="true">→</span></a>${download}`,
  });
}

window.rpGuideClick = (section, action) => logResultEvent('section_guide_clicked', { section, action });
