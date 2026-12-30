/* ============================================================
   Every page loads this. It fills in:
     <div data-email-form>       the email form, or a link for known readers
   ============================================================ */

import { looksKnown, rememberedEmail, rememberEmail, requestAccess, suggestEmail } from './access.js';

export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const GUIDE = 'inattentive.html';
const ERRORS = {
  invalid_email: 'That address doesn’t look right. Could you check it?',
  unknown_domain: 'We can’t find a mailbox at that address. Could you check the part after the @?',
  server: 'Something didn’t go through. Please try again in a moment.',
};

function showForm(root) {
  root.innerHTML = `
    <form class="site-form" novalidate>
      <label for="site-email">Email address</label>
      <div class="site-form-row">
        <input type="email" id="site-email" name="email" placeholder="you@email.com" autocomplete="email" aria-describedby="site-email-message" value="${escapeHtml(rememberedEmail())}" required>
        <button type="submit" class="btn">Get the guide&nbsp;<span aria-hidden="true">→</span></button>
      </div>
      <p class="site-hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <p class="site-form-message" id="site-email-message" role="status"></p>
      <p class="site-form-note">You’ll also get our weekly newsletter on living with ADHD. Unsubscribe whenever you like.</p>
    </form>`;
  const form = root.firstElementChild;
  const { email, website } = form.elements;
  const button = form.querySelector('button');
  const message = form.querySelector('.site-form-message');
  let checked = ''; // the address we already asked "did you mean" about

  const showError = (code) => {
    message.textContent = ERRORS[code] || ERRORS.server;
    if (code !== 'server') { email.setAttribute('aria-invalid', 'true'); email.focus(); }
  };
  email.addEventListener('input', () => { message.textContent = ''; email.removeAttribute('aria-invalid'); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const address = email.value.trim();
    if (!address || !email.validity.valid) { showError('invalid_email'); return; }

    // Ask once about a likely typo. Submitting again keeps the address as it is.
    const suggestion = suggestEmail(address);
    if (suggestion && checked !== address) {
      checked = address;
      message.innerHTML = `Did you mean <button type="button">${escapeHtml(suggestion)}</button>? If not, press “Get the guide” again.`;
      message.querySelector('button').addEventListener('click', () => { email.value = suggestion; message.textContent = ''; form.requestSubmit(); });
      return;
    }

    button.disabled = true;
    message.textContent = 'Checking your address…';
    try {
      const status = await requestAccess(address, website.value);
      rememberEmail(address);
      if (status === 'granted') { location.href = GUIDE; return; }
      showSent(root, address);
    } catch (err) {
      button.disabled = false;
      showError(err.message);
    }
  });
}

function showSent(root, address) {
  root.innerHTML = `
    <div class="site-sent" tabindex="-1">
      <h3>Check your inbox</h3>
      <p>We sent a link to <strong>${escapeHtml(address)}</strong>. Open it on the device you want to read on, and the guide unlocks there. If it isn’t there in a few minutes, look in your spam folder.</p>
      <button type="button" class="btn quiet">Use another address</button>
    </div>`;
  root.firstElementChild.focus();
  root.querySelector('button').addEventListener('click', () => showForm(root));
}

function showKnown(root) {
  root.innerHTML = `
    <div class="site-sent">
      <h3>You’re already in</h3>
      <p>You’ve given us your email before, so the guide is open for you.</p>
      <a class="btn" href="${GUIDE}">Open the guide&nbsp;<span aria-hidden="true">→</span></a>
    </div>`;
}

// `known: false` always shows the form (used when the cookie turned out invalid).
export function mountEmailForm(root, { known = looksKnown() } = {}) {
  if (known) showKnown(root); else showForm(root);
}

// The quiz saves each result in this browser (js/screens/results/storage.js).
// Returns the id of the latest one, or '' if there is none. Combined and
// hyperactive results can't be reopened yet, so those count as none.
function latestResultId() {
  const PREFIX = 'adhdQuizResult_';
  const REOPENS = ['inattentive', 'low'];
  let latest = { id: '', savedAt: -1 };
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(PREFIX)) continue;
      const { typeKey, savedAt = 0 } = JSON.parse(localStorage.getItem(key));
      if (savedAt > latest.savedAt) latest = { id: REOPENS.includes(typeKey) ? key.slice(PREFIX.length) : '', savedAt };
    }
  } catch { /* storage blocked or unreadable: use what we have */ }
  return latest.id;
}

// Someone with a saved result gets a way back to it in place of the quiz link.
const resultId = latestResultId();
const quizLink = document.querySelector('.site-nav a[href="../index.html"]');
if (resultId && quizLink) {
  quizLink.href = `../index.html?r=${encodeURIComponent(resultId)}`;
  quizLink.textContent = 'Your results';
}

document.querySelectorAll('[data-email-form]').forEach((el) => mountEmailForm(el));
