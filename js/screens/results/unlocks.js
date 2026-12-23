/* ============================================================
   Results page — locked/unlocked state per section
   Two separate records:
   - purchases: products this person has paid for (localStorage).
     recordPurchase() is the ONE entry point checkout should call once
     a payment is confirmed. Nothing calls it yet — no payment
     integration exists.
   - dev overrides: the per-section dev toggle's forced state. Only ever
     read or shown on localhost, and never touches purchases.

   LIMIT: localStorage is per-browser and editable by the visitor. Real
   enforcement needs the server to verify the payment and serve the paid
   copy; this file is the client-side half only.
   ============================================================ */

const PURCHASES_KEY = 'adhdQuizPurchases';
const DEV_OVERRIDES_KEY = 'adhdQuizDevLockOverrides';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
}

// Hostname only — deliberately not the app's `?dev` param, which works on
// the live site and would let any visitor unlock paid sections.
export function isLocalDev() {
  return ['localhost', '127.0.0.1'].includes(location.hostname);
}

/* ---------------- Purchases ---------------- */
// [{ product, purchasedAt }] — product ids match the unlock buttons':
// 'type_guide_<type>' | 'all_guides' | 'complete' | 'personal_profile' |
// 'assessment_prep'
export function getPurchases() {
  const list = read(PURCHASES_KEY, []);
  return Array.isArray(list) ? list : [];
}
export function recordPurchase(product) {
  const list = getPurchases();
  if (list.some((p) => p.product === product)) return;
  write(PURCHASES_KEY, [...list, { product, purchasedAt: Date.now() }]);
}
// Does owning `owned` include `product`? Bundles per the offer block.
function covers(owned, product) {
  if (owned === product || owned === 'complete') return true;
  return owned === 'all_guides' && product.startsWith('type_guide_');
}
export function ownsProduct(product) {
  return getPurchases().some((p) => covers(p.product, product));
}
// Has this person bought anything at all? Until they have, the page shows
// no upgrade windows inside the sections, only the closing offer.
export function ownsAnyProduct() {
  return getPurchases().length > 0;
}

/* ---------------- Dev overrides ---------------- */
// 'locked' | 'unlocked' | null (no override)
export function getDevOverride(sectionKey) {
  return isLocalDev() ? (read(DEV_OVERRIDES_KEY, {})[sectionKey] || null) : null;
}
export function setDevOverride(sectionKey, state) {
  if (!isLocalDev()) return;
  write(DEV_OVERRIDES_KEY, { ...read(DEV_OVERRIDES_KEY, {}), [sectionKey]: state });
}
