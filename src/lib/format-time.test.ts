import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatTime } from './format-time.ts';

test('formats minutes and hours', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(75.9), '1:15');
  assert.equal(formatTime(3599), '59:59');
  assert.equal(formatTime(3675), '1:01:15');
  assert.equal(formatTime(-1), '0:00');
});
