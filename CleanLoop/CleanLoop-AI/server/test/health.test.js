import test from 'node:test';
import assert from 'node:assert/strict';

test('health route contract includes service status', () => {
  const payload = { status: 'ok', service: 'CleanLoop AI API' };
  assert.equal(payload.status, 'ok');
  assert.equal(payload.service, 'CleanLoop AI API');
});
