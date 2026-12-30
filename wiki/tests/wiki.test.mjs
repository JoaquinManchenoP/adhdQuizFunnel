// Simple checks that the site does its job.
// Run with: node --test wiki/tests/wiki.test.mjs
// beehiiv and DNS are faked, so no real sign-ups or emails.

import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import dns from 'node:dns';
import { suggestEmail } from '../js/access.js';

const require = createRequire(import.meta.url);
const { handler, createToken, accessCookie } = require('../../netlify/functions/wiki-access.js');

let calls; // requests that would have gone to beehiiv
let reply; // what beehiiv answers, per path ending
beforeEach(() => {
  mock.restoreAll();
  mock.method(console, 'error', () => {});
  Object.assign(process.env, { BEEHIIV_API_KEY: 'fake', BEEHIIV_PUBLICATION_ID: 'pub_fake', BEEHIIV_WIKI_AUTOMATION_ID: 'aut_fake', URL: 'https://example.com' });
  delete process.env.WIKI_ACCESS_SECRET;
  calls = [];
  reply = { subscriptions: 201, journeys: 200 };
  mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) });
    return new Response('{"data":{"status":"active"}}', { status: reply[url.split('/').pop()] });
  });
  mock.method(dns.promises, 'resolveMx', async (domain) => {
    if (domain === 'nowhere.test') throw Object.assign(new Error(), { code: 'ENOTFOUND' });
    return [{ exchange: 'mx.example.com', priority: 1 }];
  });
});

const post = async (body) => {
  const res = await handler({ httpMethod: 'POST', headers: { host: 'example.com' }, body: JSON.stringify(body) });
  return { ...res, data: JSON.parse(res.body) };
};
const get = (query = {}, cookie = '') => handler({ httpMethod: 'GET', headers: { cookie }, queryStringParameters: query });
const cookieOf = (res) => res.headers['Set-Cookie']?.split(';')[0];
const page = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('email goes to beehiiv, and its link opens the guide', async () => {
  const res = await post({ email: ' reader@example.com ' });
  assert.equal(res.data.status, 'sent');
  assert.equal(cookieOf(res), undefined, 'no access before confirming');
  assert.equal(calls[0].body.email, 'reader@example.com');
  assert.match(calls[1].url, /aut_fake\/journeys$/);

  const link = new URL(calls[0].body.custom_fields[0].value);
  const opened = await get({ token: link.searchParams.get('token') });
  assert.equal(opened.headers.Location, '/wiki/inattentive.html');
  assert.equal(JSON.parse((await get({}, cookieOf(opened))).body).access, true);
});

test('strangers, made-up cookies and swapped tokens get no access', async () => {
  for (const cookie of ['', 'wiki_access=9999999999.made-up', `wiki_access=${createToken('link')}`]) {
    assert.equal(JSON.parse((await get({}, cookie)).body).access, false);
  }
  const res = await get({ token: 'nonsense' });
  assert.match(res.headers.Location, /link=expired/);
  assert.equal(cookieOf(res), undefined);
});

test('access and links run out', async () => {
  const cookie = accessCookie().split(';')[0];
  const token = createToken('link');
  mock.method(Date, 'now', () => new Date().getTime() + 366 * 86400 * 1000);
  assert.equal(JSON.parse((await get({}, cookie)).body).access, false);
  assert.match((await get({ token })).headers.Location, /link=expired/);
});

test('bad addresses and bots never reach beehiiv', async () => {
  assert.equal((await post({ email: 'not-an-email' })).data.error, 'invalid_email');
  assert.equal((await post({ email: 'a@nowhere.test' })).data.error, 'unknown_domain');
  await post({ email: 'bot@example.com', website: 'spam' });
  assert.equal(calls.length, 0);
});

test('a missing or failing confirmation email does not lock people out', async () => {
  reply.journeys = 500;
  assert.ok(cookieOf(await post({ email: 'reader@example.com' })));
  delete process.env.BEEHIIV_WIKI_AUTOMATION_ID;
  assert.ok(cookieOf(await post({ email: 'reader@example.com' })));
});

test('no access if beehiiv did not take the email', async () => {
  reply.subscriptions = 500;
  const res = await post({ email: 'reader@example.com' });
  assert.equal(res.statusCode, 502);
  assert.equal(cookieOf(res), undefined);
});

test('likely typos get a suggestion, real addresses do not', () => {
  assert.equal(suggestEmail('Sam@gmial.com'), 'Sam@gmail.com');
  assert.equal(suggestEmail('sam@gmail.co'), 'sam@gmail.com');
  for (const ok of ['sam@gmail.com', 'sam@gmx.com', 'sam@company.io', 'sam']) assert.equal(suggestEmail(ok), '');
});

test('pages link up, and only the inattentive type opens', () => {
  for (const file of ['index.html', 'types.html', 'inattentive.html']) {
    const html = page(file);
    assert.match(html, /href="\.\.\/index\.html"/, `${file} links to the quiz`);
    for (const [, target] of html.matchAll(/(?:href|src)="([\w./-]+\.(?:html|css|js|svg))"/g)) {
      assert.ok(existsSync(new URL(`../${target}`, import.meta.url)), `${file}: ${target} exists`);
    }
  }
  const types = page('types.html');
  assert.match(types, /<a class="type-card t-inattentive" href="\.\.\/index\.html\?type=inattentive">/);
  assert.equal(types.match(/Coming soon/g).length, 2);
  assert.match(page('index.html'), /href="\.\.\/index\.html\?type=inattentive"/);
});

test('the site stands alone: its scripts load nothing from the quiz', () => {
  for (const file of readdirSync(new URL('../js/', import.meta.url))) {
    assert.doesNotMatch(page(`js/${file}`), /(?:from|import\()\s*'\.\.\//, file);
  }
});
