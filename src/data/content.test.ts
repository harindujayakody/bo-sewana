import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ALL_GATHAS } from './gathas.ts';
import { INFO_PAGES } from './info-pages.ts';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

test('every gatha, track and book has its picture', () => {
  const art = read('./art.ts');
  const ids = [
    ...ALL_GATHAS.map((gatha) => gatha.id),
    ...[...read('./books.ts').matchAll(/id: '(book-[a-z]+)'/g)].map((match) => match[1]),
    ...[...read('./kavi-bana.ts').matchAll(/id: '(sample-\d)'/g)].map((match) => match[1]),
  ];
  assert.ok(ids.length > ALL_GATHAS.length + 7);
  for (const id of ids) {
    assert.match(art, new RegExp(`^  '?${id}'?: `, 'm'));
    assert.ok(existsSync(new URL(`../../assets/art/${id}.webp`, import.meta.url)), id);
  }
});

test('the public web pages match the app', () => {
  for (const { id, title, sections } of INFO_PAGES) {
    const html = read(`../../docs/${id}.html`);
    assert.ok(html.includes(title) && html.includes(sections.at(-1)!.text.at(-1)!), id);
  }
});
