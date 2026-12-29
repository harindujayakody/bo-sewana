// Writes the app's policy pages to docs/ as public web pages. Run with `npm run pages`.
import { mkdirSync, writeFileSync } from 'node:fs';

import { CONTACTS, INFO_PAGES, UPDATED } from '../src/data/info-pages.ts';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const link = (text) =>
  escape(text).replace(/https:\/\/\S+/g, (url) => `<a href="${url}">${url}</a>`);
const body = (sections) =>
  sections
    .map(({ heading, text }) =>
      [heading && `<h2>${escape(heading)}</h2>`, ...text.map((line) => `<p>${link(line)}</p>`)]
        .filter(Boolean)
        .join('\n')
    )
    .join('\n');

const page = (title, content) => `<!doctype html>
<html lang="si">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · Bo Sewana</title>
<style>
body { margin: 0; font: 18px/1.8 'Noto Sans Sinhala', system-ui, sans-serif; color: #1a1420; background: #fff; }
header { background: #a8121c; padding: 20px; }
header a { color: #fff; font-weight: 700; font-size: 22px; text-decoration: none; }
main { max-width: 680px; margin: 0 auto; padding: 24px 20px 64px; }
h1 { font-size: 30px; line-height: 1.4; } h2 { font-size: 21px; margin: 32px 0 0; } p { margin: 8px 0; }
a { color: #a8121c; overflow-wrap: anywhere; } li { padding: 6px 0; }
section[lang=en] { border-top: 1px solid #dedde6; margin-top: 48px; }
</style>
</head>
<body>
<header><a href="index.html">බෝ සෙවන</a></header>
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
      `<h1>${escape(title)}</h1>\n${body(sections)}\n${translated}\n${contact}\n<p>${UPDATED}</p>`
    )
  );
}
const list = INFO_PAGES.map(
  ({ id, title, english }) =>
    `<li><a href="${id}.html">${escape(title)}${english ? ` / ${english.title}` : ''}</a></li>`
).join('\n');
writeFileSync('docs/index.html', page('බෝ සෙවන', `<h1>බෝ සෙවන</h1>\n<ul>\n${list}\n</ul>`));
