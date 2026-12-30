// Writes the app's policy pages, and a page for everything that can be shared, to docs/.
// Run with `npm run pages`.
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { basename } from 'node:path';

import { CONTACTS, INFO_PAGES, UPDATED } from '../src/data/info-pages.ts';

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const link = (text) =>
  escape(text).replace(/https:\/\/\S+/g, (url) => `<a href="${url}">${url}</a>`);
const body = (sections) =>
  sections
    .map(({ heading, text }) =>
      [heading && `<h2>${escape(heading)}</h2>`, ...text.map((line) => `<p>${link(line)}</p>`)]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n');

const page = (title, content, head = '') => `<!doctype html>
<html lang="si">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · Bo Sewana</title>
${head}
<style>
body { margin: 0; font: 18px/1.8 'Noto Sans Sinhala', system-ui, sans-serif; color: #1a1420; background: #fff; }
header { background: #a8141c; padding: 20px; }
header a { color: #fff; font-weight: 700; font-size: 22px; text-decoration: none; }
main { max-width: 680px; margin: 0 auto; padding: 24px 20px 64px; }
h1 { font-size: 30px; line-height: 1.4; } h2 { font-size: 21px; margin: 32px 0 0; } p { margin: 8px 0; }
a { color: #a8141c; overflow-wrap: anywhere; } li { padding: 6px 0; }
.share { text-align: center; } .share img { width: 100%; max-width: 340px; border-radius: 20px; }
.open { display: inline-block; margin: 12px 0; padding: 14px 32px; border-radius: 14px; background: #a8141c; color: #fff; font-weight: 700; text-decoration: none; }
section[lang=en] { border-top: 1px solid #dedde6; margin-top: 48px; }
</style>
</head>
<body>
<header><a href="/">බෝ සෙවණ</a></header>
<main>
${content}
</main>
</body>
</html>
`;

const contacts = CONTACTS.map(({ value, url }) => `<a href="${url}">${value}</a>`).join(' · ');

mkdirSync('docs', { recursive: true });
for (const { id, title, sections, english } of INFO_PAGES) {
  const contact =
    id === 'credits' || id === 'about' ? '' : `<p>අප අමතන්න / Contact: ${contacts}</p>`;
  const translated = english
    ? `<section lang="en"><h1>${english.title}</h1>\n${body(english.sections)}</section>`
    : '';
  writeFileSync(
    `docs/${id}.html`,
    page(
      title,
      `<h1>${escape(title)}</h1>\n${body(sections)}\n${translated}\n${contact}\n<p>${UPDATED}</p>`,
    ),
  );
}
const list = INFO_PAGES.map(
  ({ id, title, english }) =>
    `<li><a href="${id}.html">${escape(title)}${english ? ` / ${english.title}` : ''}</a></li>`,
).join('\n');
writeFileSync('docs/index.html', page('බෝ සෙවණ', `<h1>බෝ සෙවණ</h1>\n<ul>\n${list}\n</ul>`));

// The app's data files are written for Metro: resolve them, and read each picture as its path.
registerHooks({
  resolve: (name, context, next) =>
    next(/^\.\.?\/[^.]+$/.test(name) ? `${name}.ts` : name, context),
});
globalThis.require = (path) => path.replace('@/', '');
const [{ DAILY_GATHAS }, { ALL_TRACKS }, { BOOKS }, { WALLPAPERS }, { ART }] = await Promise.all(
  ['gathas', 'kavi-bana', 'books', 'wallpapers', 'art'].map(
    (name) => import(`../src/data/${name}.ts`),
  ),
);

const SITE = 'https://bosewana.web.app';
const shared = {
  listen: ALL_TRACKS.map(({ id, title, theme }) => [id, title, theme, ART[id].image]),
  gatha: DAILY_GATHAS.map(({ id, title }) => [id, title, 'ගාථාව සහ තේරුම', ART[id].image]),
  book: BOOKS.map(({ id, title, about }) => [id, title, about, ART[id].image]),
  wallpaper: WALLPAPERS.map(({ id, title, preview }) => [id, title, '4K බිතුපත', preview]),
};
// Start clean, so removed items do not keep their old pages.
for (const folder of ['images', ...Object.keys(shared)]) {
  rmSync(`docs/${folder}`, { recursive: true, force: true });
}
mkdirSync('docs/images', { recursive: true });
for (const [type, items] of Object.entries(shared)) {
  mkdirSync(`docs/${type}`, { recursive: true });
  for (const [id, title, note, picture] of items) {
    const image = `/images/${basename(picture)}`;
    copyFileSync(picture, `docs${image}`);
    writeFileSync(
      `docs/${type}/${id}.html`,
      page(
        title,
        `<div class="share">
<img src="${image}" alt="">
<h1>${escape(title)}</h1>
<p>${escape(note)}</p>
<a class="open" href="bosewana://${type}/${id}">බෝ සෙවණ යෙදුමෙන් බලන්න</a>
</div>`,
        `<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(note)} · බෝ සෙවණ">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:url" content="${SITE}/${type}/${id}">`,
      ),
    );
  }
  console.log(`${type}: ${items.length}`);
}
