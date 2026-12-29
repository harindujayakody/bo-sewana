import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PLACES } from './places.ts';

test('every place is unique and lies in Sri Lanka', () => {
  assert.equal(new Set(PLACES.map((place) => place.id)).size, PLACES.length);
  for (const { id, at } of PLACES) {
    const [longitude, latitude] = at;
    // Also catches latitude and longitude written the wrong way round.
    assert.ok(longitude > 79.5 && longitude < 82 && latitude > 5.9 && latitude < 9.9, id);
  }
});
