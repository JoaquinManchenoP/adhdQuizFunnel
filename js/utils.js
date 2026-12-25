/* Small helpers shared by several screens. No markup of their own. */

export function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hydrateIcons() {
  if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
}

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Results are personal, so pages showing them ask search engines to stay out.
export function setNoIndex() {
  const robotsMeta = document.querySelector('meta[name="robots"]');
  if (robotsMeta) robotsMeta.setAttribute('content', 'noindex,nofollow');
}
