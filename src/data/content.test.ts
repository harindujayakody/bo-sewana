import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { DAILY_GATHAS } from './gathas.ts';
import { CONTACTS, INFO_PAGES } from './info-pages.ts';
import { PIRITH_CATEGORIES, PIRITH_LIST } from './pirith.ts';
import { POYA_DAYS, poyaPicture } from './poya.ts';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

test('every gatha, track and book has its picture', () => {
  const art = read('./art.ts');
  const ids = [
    ...DAILY_GATHAS.map((gatha) => gatha.id),
    ...[...read('./books.ts').matchAll(/id: '(book-[a-z]+)'/g)].map((match) => match[1]),
    ...[...read('./kavi-bana.ts').matchAll(/id: '((?:kavi|gatha)-[a-z-]+)'/g)].map(
      (match) => match[1]
    ),
  ];
  assert.ok(ids.length > DAILY_GATHAS.length + 10);
  for (const id of ids) {
    assert.match(art, new RegExp(`^  '?${id}'?: `, 'm'));
    assert.ok(existsSync(new URL(`../../assets/art/${id}.webp`, import.meta.url)), id);
  }
});

test('every recorded pirith has a picture, and categories only name real ones', () => {
  const art = read('./art.ts');
  const recorded = Object.entries(PIRITH_LIST).filter(([, pirith]) => 'seconds' in pirith);
  assert.equal(recorded.length, 12);
  for (const [id] of recorded) assert.ok(art.includes(`/${id}.webp'`), id);
  for (const { id, pirith } of PIRITH_CATEGORIES) {
    for (const name of pirith) assert.ok(name in PIRITH_LIST, name);
    assert.ok(
      recorded.some(([name]) => (pirith as string[]).includes(name)),
      `${id} has audio`
    );
  }
});

test('every Poya has its picture', () => {
  const art = read('./poya-art.ts');
  for (const { name } of POYA_DAYS) {
    const file = art.match(new RegExp(`'?${name}'?: \\{\\s*image: require\\('@/(.+?)'\\)`))?.[1];
    assert.ok(file && existsSync(new URL(`../../${file}`, import.meta.url)), name);
    assert.ok(file.endsWith(`/${poyaPicture(name)}.webp`), name);
    const widget = `../../assets/widget/poya_${poyaPicture(name)}.webp`;
    assert.ok(existsSync(new URL(widget, import.meta.url)), name);
  }
});

test('the public web pages match the app', () => {
  const contact = read('../../docs/contact.html');
  for (const { value, url } of CONTACTS)
    assert.ok(contact.includes(`<a href="${url}">${value}</a>`), value);
  for (const { id, title, sections } of INFO_PAGES) {
    const html = read(`../../docs/${id}.html`);
    assert.ok(html.includes(title) && html.includes(sections.at(-1)!.text.at(-1)!), id);
  }
});
