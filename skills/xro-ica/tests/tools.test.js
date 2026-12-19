import test from 'node:test';
import assert from 'node:assert/strict';
import { redact, isSensitiveKey } from '../tools/lib.js';

 test('sensitive keys are recognized case-insensitively', () => {
  assert.equal(isSensitiveKey('Authorization'), true);
  assert.equal(isSensitiveKey('content-type'), false);
});

test('redact removes secrets recursively while preserving ordinary values', () => {
  const input = { headers: { Cookie: 'sid=secret', Accept: 'application/json' }, nested: [{ access_token: 'abc', label: 'fixture' }] };
  assert.deepEqual(redact(input), { headers: { Cookie: '[REDACTED]', Accept: 'application/json' }, nested: [{ access_token: '[REDACTED]', label: 'fixture' }] });
});

test('redact masks bearer credentials even under a non-sensitive key', () => {
  assert.equal(redact('Bearer abc.def'), '[REDACTED]');
});
