/* The top bar: back button and optional title. js/main.js renders it above
   every screen that doesn't bring its own full-page layout. The button is
   hidden, not removed, where going back makes no sense. */

const NO_BACK = ['breather', 'calculating', 'sparkloop'];

export function topbarHtml(state, showTitle) {
  return `
    <div class="topbar">
      <button class="back" onclick="goBack()" aria-label="Back" style="visibility:${NO_BACK.includes(state.screen) ? 'hidden' : 'visible'};">
        <i data-lucide="chevron-left" width="25" height="25" color="var(--text-strong)"></i>
      </button>
      ${showTitle ? `<div class="label">ADHD self check</div><div class="spacer"></div>` : ''}
    </div>
  `;
}
