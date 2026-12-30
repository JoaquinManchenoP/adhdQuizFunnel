// The email gate of the separate website in wiki/. The quiz doesn't use it.
//
//   GET                 { access: true | false } for this browser
//   GET ?token=...      the link in the confirmation email: gives access, then
//                       redirects to the guide
//   POST { email }      checks the address, adds it to beehiiv, then either
//                       { status: 'sent' }     a confirmation email is on its way
//                       { status: 'granted' }  access straight away
//
// Confirmation needs BEEHIIV_WIKI_AUTOMATION_ID (wiki/README.md). Without it,
// or if beehiiv can't send the email, people get access straight away: a setup
// problem should never lock a reader out.

const dns = require('node:dns').promises;
const { createHmac, timingSafeEqual } = require('node:crypto');

const GUIDE = '/wiki/inattentive.html';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DNS_TIMEOUT = 2500;

const json = (statusCode, body, headers = {}) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  body: JSON.stringify(body),
});
const redirect = (location, headers = {}) => ({ statusCode: 302, headers: { Location: location, 'Cache-Control': 'no-store', ...headers }, body: '' });

// ---- Remembering access ----
// No accounts or database: beehiiv holds the list, and the browser holds one
// small signed cookie that says "access until <date>" and nothing about the
// person. The link in the confirmation email is signed the same way. "link"
// and "cookie" are part of the signature, so one can't be used as the other.
const COOKIE = 'wiki_access';
const DAY = 86400;
const LIFETIME = { link: 7 * DAY, cookie: 365 * DAY }; // seconds

// WIKI_ACCESS_SECRET is optional: without it the key comes from the beehiiv key.
// Changing whichever is used only means people confirm once more.
function secret() {
  const s = process.env.WIKI_ACCESS_SECRET || process.env.BEEHIIV_API_KEY;
  if (!s) throw new Error('Set WIKI_ACCESS_SECRET or BEEHIIV_API_KEY');
  return s;
}
const signature = (kind, expires) => createHmac('sha256', secret()).update(`wiki-access:${kind}:${expires}`).digest('base64url');

function createToken(kind) {
  const expires = Math.floor(Date.now() / 1000) + LIFETIME[kind];
  return `${expires}.${signature(kind, expires)}`;
}

function isValidToken(kind, token) {
  const [expires, given = ''] = String(token || '').split('.');
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now() / 1000) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(signature(kind, expires));
  return a.length === b.length && timingSafeEqual(a, b);
}

// Not HttpOnly: wiki/js/access.js looks for it so returning readers don't see
// the form. The signature is what counts, and only the server can check that.
function accessCookie(headers = {}) {
  const secure = headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  return `${COOKIE}=${createToken('cookie')}; Path=/; Max-Age=${LIFETIME.cookie}; SameSite=Lax${secure}`;
}

function hasAccess(headers = {}) {
  const match = (headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return Boolean(match) && isValidToken('cookie', match[1]);
}

// ---- Requests ----
// Does the part after the @ accept mail? Only a clear "no" counts: if DNS is
// slow or down, the address gets the benefit of the doubt.
async function domainAcceptsMail(domain) {
  const lookup = async () => {
    try {
      const records = await dns.resolveMx(domain);
      return records.some((r) => r.exchange && r.exchange !== '.');
    } catch (err) {
      if (err.code === 'ENOTFOUND') return false;
      if (err.code !== 'ENODATA') return true;
      // No MX record: mail then goes to the domain's own address, if it has one.
      return dns.resolve4(domain).then(() => true, (e) => !['ENODATA', 'ENOTFOUND'].includes(e.code));
    }
  };
  let timer;
  const timeout = new Promise((resolve) => { timer = setTimeout(resolve, DNS_TIMEOUT, true); });
  try { return await Promise.race([lookup(), timeout]); } finally { clearTimeout(timer); }
}

async function beehiiv(path, body) {
  const res = await fetch(`https://api.beehiiv.com/v2/publications/${process.env.BEEHIIV_PUBLICATION_ID}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.BEEHIIV_API_KEY}` },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) };
}

async function requestAccess(event) {
  let payload;
  try { payload = JSON.parse(event.body) || {}; } catch (e) { return json(400, { error: 'invalid_request' }); }

  // A field people can't see. Only bots fill it in.
  if (payload.website) return json(200, { status: 'sent' });

  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  if (email.length > 254 || !EMAIL_RE.test(email)) return json(400, { error: 'invalid_email' });
  if (!(await domainAcceptsMail(email.split('@')[1]))) return json(400, { error: 'unknown_domain' });

  const { BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID, BEEHIIV_WIKI_AUTOMATION_ID } = process.env;
  if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) {
    console.error('[wiki-access] missing BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID');
    return json(500, { error: 'server' });
  }

  const granted = () => json(200, { status: 'granted' }, { 'Set-Cookie': accessCookie(event.headers) });
  const origin = process.env.URL || `https://${event.headers.host}`;
  const accessLink = `${origin}/.netlify/functions/wiki-access?token=${createToken('link')}`;

  // Placeholder credentials: nothing leaves this machine.
  if (BEEHIIV_API_KEY.startsWith('test_') || BEEHIIV_PUBLICATION_ID.startsWith('pub_dummy')) {
    console.log(`[wiki-access] MOCK MODE, beehiiv not called. Confirmation link: ${accessLink}`);
    return BEEHIIV_WIKI_AUTOMATION_ID ? json(200, { status: 'sent' }) : granted();
  }

  try {
    const added = await beehiiv('/subscriptions', {
      email,
      // The form says it signs people up, so someone who left is choosing to return.
      reactivate_existing: true,
      send_welcome_email: false,
      utm_source: 'wiki',
      custom_fields: [{ name: 'wiki_access_link', value: accessLink }],
    });
    if (!added.ok) {
      console.error('[wiki-access] beehiiv rejected the sign-up:', added.status, JSON.stringify(added.data));
      return added.status === 400 ? json(400, { error: 'invalid_email' }) : json(502, { error: 'server' });
    }
    if (added.data?.data?.status === 'invalid') return json(400, { error: 'invalid_email' });
    if (!BEEHIIV_WIKI_AUTOMATION_ID) return granted();

    // A separate call, because it also works for people already on the list.
    const sent = await beehiiv(`/automations/${BEEHIIV_WIKI_AUTOMATION_ID}/journeys`, { email });
    if (sent.ok) return json(200, { status: 'sent' });
    console.error('[wiki-access] confirmation email failed, giving access without it:', sent.status, JSON.stringify(sent.data));
    return granted();
  } catch (err) {
    console.error('[wiki-access] could not reach beehiiv:', err.message);
    return json(502, { error: 'server' });
  }
}

exports.handler = async function (event) {
  if (event.httpMethod === 'POST') return requestAccess(event);
  if (event.httpMethod !== 'GET') return json(405, { error: 'method' });

  const token = event.queryStringParameters?.token;
  if (token === undefined) return json(200, { access: hasAccess(event.headers) });
  return isValidToken('link', token)
    ? redirect(GUIDE, { 'Set-Cookie': accessCookie(event.headers) })
    : redirect(`${GUIDE}?link=expired`);
};

// For the tests.
Object.assign(exports, { createToken, accessCookie });
