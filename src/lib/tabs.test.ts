import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isAudioPage, isTabPage, tabFor } from './tabs.ts';

test('pages light up the tab they belong to', () => {
  assert.equal(tabFor('/'), '/');
  assert.equal(tabFor('/gatha'), '/gathas');
  assert.equal(tabFor('/gatha/dhp-5'), '/gathas');
  assert.equal(tabFor('/player'), '/kavi-bana');
  assert.equal(tabFor('/book/book-kisa'), '/books');
  assert.equal(tabFor('/places'), '/');
});

test('only the four main pages count as tab pages', () => {
  assert.equal(isTabPage('/books'), true);
  assert.equal(isTabPage('/book/book-kisa'), false);
});

test('the middle button goes home on audio pages and plays on the others', () => {
  for (const path of [
    '/kavi-bana',
    '/pirith',
    '/pirith/morning',
    '/gathas',
    '/gatha/dhp-5',
    '/player',
  ]) {
    assert.equal(isAudioPage(path), true, path);
  }
  for (const path of ['/', '/books', '/poya', '/settings'])
    assert.equal(isAudioPage(path), false, path);
});
