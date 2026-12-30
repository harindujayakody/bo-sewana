import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

// The data files import each other the way Metro resolves them, without an extension.
registerHooks({
  resolve: (name, context, next) =>
    next(/^\.\.?\/[^.]+$/.test(name) ? `${name}.ts` : name, context),
});
const { BOOKS, bookPages } = await import('./books.ts');

test('a book opens with its cover, and each chapter comes before its gathas', () => {
  for (const book of BOOKS) {
    const pages = bookPages(book);
    const gathas = book.chapters.flatMap((chapter) => chapter.gathas);
    const openers = book.chapters.length > 1 ? book.chapters.length : 0;
    assert.equal(pages[0].kind, 'cover');
    assert.equal(pages.length, 1 + openers + gathas.length);
    let chapter = book.chapters.length > 1 ? undefined : book.chapters[0];
    for (const page of pages.slice(1)) {
      if (page.kind === 'chapter') chapter = page.chapter;
      if (page.kind === 'gatha') assert.equal(page.chapter, chapter);
    }
  }
});
