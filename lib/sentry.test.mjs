import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initSentry, scrubEvent } from './sentry.mjs';

function eventWithVisitorDetails() {
  return {
    event_id: 'abc',
    level: 'error',
    environment: 'production',
    message: 'private message',
    tags: { note: 'private tag' },
    server_name: 'host-1',
    request: {
      method: 'GET',
      url: 'https://site.example/posts/x?ref=private-query',
      cookies: { session: 'secret-cookie' },
      headers: { 'x-forwarded-for': '203.0.113.9' },
      query_string: 'ref=private-query',
    },
    user: { ip_address: '203.0.113.9' },
    breadcrumbs: [{ message: 'private crumb' }],
    exception: {
      values: [{
        type: 'TypeError',
        value: 'private error value',
        stacktrace: { frames: [{ function: 'handle', filename: 'server.mjs', lineno: 12, vars: { p: 'private var' } }] },
      }],
    },
  };
}

test('scrubEvent drops visitor details and error text', () => {
  const sent = JSON.stringify(scrubEvent(eventWithVisitorDetails()));
  for (const s of ['private', 'secret-cookie', '203.0.113.9', 'host-1']) assert.ok(!sent.includes(s), s);
});

test('scrubEvent keeps error type, code location and request path', () => {
  const scrubbed = scrubEvent(eventWithVisitorDetails());
  assert.deepEqual(scrubbed.request, { method: 'GET', url: 'https://site.example/posts/x' });
  assert.equal(scrubbed.exception.values[0].type, 'TypeError');
  assert.deepEqual(scrubbed.exception.values[0].stacktrace.frames[0], {
    function: 'handle', filename: 'server.mjs', lineno: 12, module: undefined, colno: undefined, in_app: undefined,
  });
});

test('initSentry does nothing without SENTRY_DSN', () => {
  const saved = process.env.SENTRY_DSN;
  delete process.env.SENTRY_DSN;
  try {
    assert.equal(initSentry(), false);
  } finally {
    if (saved !== undefined) process.env.SENTRY_DSN = saved;
  }
});
