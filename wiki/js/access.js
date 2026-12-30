/* ============================================================
   What this browser remembers. No accounts:
   - cookie `wiki_access`: set and checked by netlify/functions/wiki-access.js
   - localStorage `wikiEmail`: only fills in the email field next time
   ============================================================ */

const ENDPOINT = '/.netlify/functions/wiki-access';
const EMAIL_KEY = 'wikiEmail';

export function rememberedEmail() {
  try { return localStorage.getItem(EMAIL_KEY) || ''; } catch (e) { return ''; }
}
export function rememberEmail(email) {
  try { localStorage.setItem(EMAIL_KEY, email.trim()); } catch (e) { /* storage unavailable: they type it again */ }
}

// A quick look with no request, only good enough to hide the form.
export const looksKnown = () => /(?:^|;\s*)wiki_access=/.test(document.cookie);

// The real check. Someone without the cookie never causes a request.
export async function checkAccess() {
  if (!looksKnown()) return false;
  try { return (await (await fetch(ENDPOINT)).json()).access === true; } catch (e) { return false; }
}

// Returns 'sent' or 'granted'. Throws an Error whose message is the error code.
export async function requestAccess(email, website) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, website }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.status) throw new Error(data.error || 'server');
  return data.status;
}

// "gmial.com" -> "gmail.com": the full corrected address, or '' if it looks fine.
const COMMON = ['gmail.com', 'googlemail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'proton.me', 'protonmail.com', 'live.com', 'aol.com', 'gmx.de', 'web.de', 'hotmail.co.uk', 'yahoo.co.uk'];
const REAL_NEIGHBOURS = ['gmx.com', 'mail.com', 'ymail.com', 'me.com', 'email.com'];
function isOneSlipAway(a, b) { // one letter added, missing, wrong or swapped with its neighbour
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i += 1;
  const rest = (s, n) => s.slice(i + n);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, 2) === rest(b, 2));
}
export function suggestEmail(email) {
  const [name, domain = ''] = email.trim().toLowerCase().split('@');
  if (!name || !domain || COMMON.includes(domain) || REAL_NEIGHBOURS.includes(domain)) return '';
  const match = COMMON.find((d) => isOneSlipAway(domain, d));
  return match ? `${email.trim().split('@')[0]}@${match}` : '';
}
