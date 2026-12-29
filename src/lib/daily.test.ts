import assert from 'node:assert/strict';
import { test } from 'node:test';

import { pickDaily } from './daily.ts';

const items = ['a', 'b', 'c'];

test('stays the same all day and changes at local midnight', () => {
  const morning = pickDaily(items, new Date(2027, 0, 5, 0, 0));
  assert.equal(pickDaily(items, new Date(2027, 0, 5, 23, 59)), morning);
  assert.notEqual(pickDaily(items, new Date(2027, 0, 6, 0, 0)), morning);
});

test('cycles through every item, across a year boundary', () => {
  const picked = [30, 31, 32].map((day) => pickDaily(items, new Date(2026, 11, day)));
  assert.deepEqual([...picked].sort(), items);
});
