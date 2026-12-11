import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../common/contact/server.ts';

const brand = { id: 'agent', name: 'Agent', origin: 'https://agent.coreinitiative.nl', locales: ['nl', 'en', 'tr'] };
const env = { NEXT_PUBLIC_CONTACT_DELIVERY: 'enabled', RESEND_API_KEY: 're_test_only', CONTACT_FROM: 'forms@mail.example.com', CONTACT_TO: 'owner@example.com', TURNSTILE_SECRET_KEY: 'test-secret', NODE_ENV: 'production' };
const enquiry = () => ({ name: 'Ada Example', email: 'client@example.com', message: 'We would like to discuss a website.', business: 'Example studio', locale: 'nl', requestId: crypto.randomUUID(), token: 'test-token', website: '' });
function setup({ settings = {}, verification = {}, providerStatus = 200, providerBody = { id: 'test-email-id' }, failure } = {}) {
  const calls = [];
  const handler = createContactHandler(brand, () => ({ ...env, ...settings }), { fetch: async (url, options) => {
    calls.push({ url, options, body: JSON.parse(options.body) });
    if (failure) throw new Error('test network failure');
    return url.includes('siteverify')
      ? Response.json({ success: true, hostname: 'agent.coreinitiative.nl', action: 'contact_agent', ...verification })
      : Response.json(providerBody, { status: providerStatus });
  } });
  return { calls, handler };
}
function request(data = enquiry(), headers = {}, body) {
  return new Request(brand.origin + '/api/contact', { method: 'POST', headers: { origin: brand.origin, 'content-type': 'application/json', ...headers }, body: body ?? JSON.stringify(data) });
}

test('sends one plain-text notification to the configured inbox, with customer Reply-To', async () => {
  const { handler, calls } = setup(); const data = enquiry();
  const result = await handler(request(data)); const json = await result.json();
  assert.equal(result.status, 202); assert.equal(json.code, 'accepted'); assert.equal(json.reference, data.requestId);
  assert.equal(calls.length, 2); assert.equal(calls[0].body.secret, env.TURNSTILE_SECRET_KEY);
  const sent = calls[1].body;
  assert.deepEqual(sent.to, ['owner@example.com']); assert.equal(sent.reply_to, 'client@example.com');
  assert.equal(sent.subject, `Agent — New enquiry (NL) — ${data.requestId.slice(0, 8)}`);
  assert.ok(sent.text.includes(`Reference: ${data.requestId}`)); assert.match(sent.text, /Source: https:\/\/agent.coreinitiative.nl\/nl#contact/);
  assert.equal(sent.html, undefined); assert.equal(sent.cc, undefined); assert.equal(sent.bcc, undefined);
  assert.equal(JSON.stringify(json).includes('client@example.com'), false);
});

test('separate enquiries have distinct subjects while retries keep the same reference', async () => {
  const { handler, calls } = setup(); const first = enquiry(); const second = enquiry();
  await handler(request(first));
  await handler(request({ ...first, token: 'fresh-token' }));
  await handler(request(second));
  assert.equal(calls[1].body.subject, calls[3].body.subject);
  assert.notEqual(calls[1].body.subject, calls[5].body.subject);
  assert.match(calls[1].body.subject, /^Agent — New enquiry/);
});

test('retry idempotency survives a new verification token and changes with the enquiry', async () => {
  const { handler, calls } = setup(); const data = enquiry();
  await handler(request(data)); await handler(request({ ...data, token: 'fresh-token' }));
  assert.equal(calls[1].options.headers['Idempotency-Key'], calls[3].options.headers['Idempotency-Key']);
  await handler(request({ ...data, message: 'A different project enquiry.' }));
  assert.notEqual(calls[1].options.headers['Idempotency-Key'], calls[5].options.headers['Idempotency-Key']);
});

for (const locale of ['nl', 'en', 'tr']) test(`supports ${locale} without taking routing from the visitor`, async () => {
  const { handler } = setup(); assert.equal((await handler(request({ ...enquiry(), locale }))).status, 202);
});

for (const [label, change] of [
  ['blank name', { name: '   ' }], ['header injection', { email: 'client@example.com\r\nBcc: other@example.com' }],
  ['multiline name', { name: 'Ada\nOther' }], ['invalid email', { email: 'not-an-email' }],
  ['short message', { message: 'Hi' }], ['long message', { message: 'x'.repeat(5001) }],
  ['invalid locale', { locale: 'de' }], ['invalid id', { requestId: 'unsafe-id' }],
  ['recipient injection', { to: 'attacker@example.com' }], ['brand spoofing', { brand: 'cookie' }], ['wrong field type', { name: [] }],
]) test(`rejects ${label} before external calls`, async () => {
  const { handler, calls } = setup(); assert.equal((await handler(request({ ...enquiry(), ...change }))).status, 400); assert.equal(calls.length, 0);
});

for (const [label, headers] of [ ['foreign origin', { origin: 'https://foreign.example' }], ['missing origin', { origin: '' }], ['cross-site context', { 'sec-fetch-site': 'cross-site' }] ]) test(`rejects ${label}`, async () => {
  const { handler, calls } = setup(); assert.equal((await handler(request(enquiry(), headers))).status, 403); assert.equal(calls.length, 0);
});

test('only the configured public origin is accepted, not a forged request host', async () => {
  const { handler, calls } = setup(); const data = enquiry();
  const forged = new Request('https://foreign.example/api/contact', { method: 'POST', headers: { origin: 'https://foreign.example', 'content-type': 'application/json' }, body: JSON.stringify(data) });
  assert.equal((await handler(forged)).status, 403); assert.equal(calls.length, 0);
});

for (const [label, headers, body, status] of [
  ['HTML form post', { 'content-type': 'application/x-www-form-urlencoded' }, 'message=test', 415],
  ['compressed body', { 'content-encoding': 'gzip' }, '{}', 415],
  ['malformed JSON', {}, '{bad', 400], ['array JSON', {}, '[]', 400],
  ['oversized body', {}, JSON.stringify({ message: 'x'.repeat(25000) }), 413],
  ['oversized declared body', { 'content-length': '24001' }, '{}', 413],
]) test(`rejects ${label}`, async () => {
  const { handler, calls } = setup(); assert.equal((await handler(request({}, headers, body))).status, status); assert.equal(calls.length, 0);
});

for (const [label, change] of [['honeypot', { website: 'https://spam.example' }], ['missing token', { token: '' }], ['oversized token', { token: 'x'.repeat(2049) }]]) test(`rejects ${label}`, async () => {
  const { handler, calls } = setup(); assert.equal((await handler(request({ ...enquiry(), ...change }))).status, 400); assert.equal(calls.length, 0);
});

for (const verification of [{ success: false }, { hostname: 'foreign.example' }, { action: 'contact_cookie' }, { action: undefined }]) test(`blocks an invalid challenge: ${JSON.stringify(verification)}`, async () => {
  const { handler, calls } = setup({ verification }); assert.equal((await handler(request())).status, 400); assert.equal(calls.length, 1);
});

for (const settings of [{ RESEND_API_KEY: '' }, { CONTACT_TO: '' }, { CONTACT_TO: 'a@example.com,b@example.com' }, { TURNSTILE_SECRET_KEY: '' }, { NEXT_PUBLIC_CONTACT_DELIVERY: '' }, { VERCEL_ENV: 'preview' }]) test(`fails closed when configuration is unavailable: ${Object.keys(settings)[0]}`, async () => {
  const { handler, calls } = setup({ settings }); assert.equal((await handler(request())).status, 503); assert.equal(calls.length, 0);
});

for (const providerStatus of [400, 401, 403, 429, 500]) test(`does not report success for provider ${providerStatus}`, async () => {
  const { handler } = setup({ providerStatus, providerBody: { message: 'Private provider error' } }); const result = await handler(request());
  assert.equal(result.status, providerStatus === 429 ? 429 : 502); assert.equal((await result.text()).includes('Private provider error'), false);
});

test('does not confirm malformed provider acceptance', async () => {
  const { handler } = setup({ providerBody: {} }); assert.equal((await handler(request())).status, 502);
});
test('does not report success for a verification network failure', async () => {
  const { handler } = setup({ failure: true }); assert.equal((await handler(request())).status, 503);
});
test('keeps customer markup inert in plain text', async () => {
  const { handler, calls } = setup(); await handler(request({ ...enquiry(), message: '<script>alert("test")</script> Hello there.' }));
  assert.match(calls[1].body.text, /<script>/); assert.equal(calls[1].body.html, undefined);
});

test('enforces the actual streamed UTF-8 byte limit without trusting a length header', async () => {
  const { handler, calls } = setup(); const result = await handler(request({}, {}, JSON.stringify({ name: '文'.repeat(9000) })));
  assert.equal(result.status, 413); assert.equal(calls.length, 0);
});
