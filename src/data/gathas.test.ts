import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ALL_GATHAS, DAILY_GATHAS } from './gathas.ts';

test('every gatha has a unique id and is written in Sinhala script', () => {
  assert.equal(new Set(ALL_GATHAS.map((gatha) => gatha.id)).size, ALL_GATHAS.length);
  for (const { id, title, lines, meaning } of ALL_GATHAS) {
    assert.ok(lines.length > 0 && title && meaning, id);
    // Stray Latin or Pali-Roman letters mean a conversion slip.
    assert.doesNotMatch([title, meaning, ...lines].join(' '), /\p{Script=Latin}/u, id);
  }
});

test('there are gathas for the daily screen', () => {
  assert.ok(DAILY_GATHAS.length >= 7);
});
