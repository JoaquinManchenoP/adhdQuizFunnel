/* The progress bar above the question and breather screens. */

export function progressBlockHtml(state) {
  if (!(state.screen === 'question' || state.screen === 'breather')) return '';
  const current = state.qIndex + 1;
  const pct = Math.round((current / state.QUESTIONS.length) * 100);
  return `
    <div class="progress-block">
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
    </div>
  `;
}
