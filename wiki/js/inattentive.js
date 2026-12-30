/* The inattentive guide: first the email form, then the guide itself.

   LIMIT: the form decides what the page shows, but the text is in a public
   script, so someone determined can find it. Fine for a free guide, not
   enough for anything paid. */

import { checkAccess } from './access.js';
import { escapeHtml, mountEmailForm } from './site.js';

const ICONS = {
  ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  warn: '<circle cx="12" cy="12" r="9"/><path d="M12 7.500v5.500M12 16.500h.01"/>',
};
const NUMBERS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const TILE_COLORS = ['#FFF1C6', '#FFE9E5', '#E9F5F1', '#DEE7FF'];
// A wavy edge for the tinted sections: a yellow ribbon, then the pale fill.
const edge = (side) => `<svg class="band-edge ${side}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#FFF1C6" d="M0 30C190 -8 400 4 640 46C880 88 1090 92 1250 58C1330 41 1390 22 1440 14V120H0Z"/><path fill="#FFFAEA" d="M0 52C210 10 420 30 660 72C900 114 1100 108 1260 74C1340 57 1395 44 1440 40V120H0Z"/></svg>`;

const text = (list) => list.map((p) => `<p class="guide-text">${escapeHtml(p)}</p>`).join('');
const title = (n, name) => `<h2><span>Section ${NUMBERS[n]}</span> ${escapeHtml(name)}</h2>`;
const item = (tile, i) => `<div class="guide-item">${tile}<div><h4>${escapeHtml(i.title)}</h4><p>${escapeHtml(i.text)}</p></div></div>`;
const iconTile = (icon) => `<span class="tile ${icon}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[icon]}</svg></span>`;
const list = (l) => `<h3>${escapeHtml(l.heading)}</h3><div class="guide-grid">${l.items.map((i) => item(iconTile(l.icon), i)).join('')}</div>`;
const tips = (t) => `<h3>${escapeHtml(t.heading)}</h3>${text(t.body)}<p class="guide-text lead">${escapeHtml(t.lead)}</p>
  <ul class="arrow-list">${t.items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>${text([t.closing])}`;

function guideHtml(g, scenes) {
  const menu = [{ id: 'five-areas', title: 'Five areas' }, ...g.sections];
  return `
    <div class="guide"><div class="guide-in">
      <details class="toc">
        <summary>On this page</summary>
        <ol>${menu.map((s) => `<li><a href="#${s.id}">${escapeHtml(s.menu || s.title)}</a></li>`).join('')}</ol>
      </details>
      <div class="guide-main">
        <section class="band">${text(g.introduction)}</section>
        <section class="band" id="five-areas">
          ${title(0, 'Five Areas It Touches')}
          <p class="guide-text">Inattentive ADHD tends to show up in the same five areas. Few people find all of them equally hard.</p>
          <div class="guide-grid">${g.areas.map((a, i) => item(`<span class="tile" style="background:${TILE_COLORS[i % 4]}" aria-hidden="true">${i + 1}</span>`, a)).join('')}</div>
        </section>
        ${g.sections.map((s, i) => `
        <section class="band${i % 2 ? '' : ' tinted'}" id="${s.id}">${i % 2 ? '' : edge('top') + edge('bottom')}
          ${title(i + 1, s.title)}
          <div class="guide-art">${scenes[s.id]()}</div>
          ${text(s.intro)}${s.lists.map(list).join('')}${s.tips ? tips(s.tips) : ''}${s.note ? `<p class="guide-note">${escapeHtml(s.note)}</p>` : ''}
        </section>`).join('')}
      </div>
    </div></div>`;
}

// The menu is always open beside the text, and folds away above it on phones.
function setUpMenu(menu) {
  const wide = matchMedia('(min-width: 1024px)');
  const sync = () => { menu.open = wide.matches; };
  sync();
  wide.addEventListener('change', sync);
  menu.addEventListener('click', (e) => { if (e.target.closest('a') && !wide.matches) menu.open = false; });
}

if (await checkAccess()) {
  const [{ inattentive }, { SCENES }] = await Promise.all([import('./content-inattentive.js'), import('./scenes.js')]);
  const guide = document.getElementById('guide');
  guide.innerHTML = guideHtml(inattentive, SCENES);
  guide.hidden = false;
  document.getElementById('after-guide').hidden = false;
  setUpMenu(guide.querySelector('.toc'));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} else {
  document.getElementById('gate').hidden = false;
  mountEmailForm(document.getElementById('gate-form'), { known: false });
  document.getElementById('gate-expired').hidden = new URLSearchParams(location.search).get('link') !== 'expired';
}
