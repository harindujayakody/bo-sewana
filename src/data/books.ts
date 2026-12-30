import { GATHA_GROUPS, type Gatha, type GathaGroup } from './gathas';

export type Book = {
  id: string;
  title: string;
  note: string;
  about: string;
  chapters: GathaGroup[];
};

export type BookPage =
  | { kind: 'cover' }
  | { kind: 'chapter'; chapter: GathaGroup }
  | { kind: 'gatha'; chapter: GathaGroup; gatha: Gatha };

const rituals = GATHA_GROUPS.slice(0, -1);
const dhammapada = GATHA_GROUPS.slice(-1);
const countGathas = (chapters: GathaGroup[]) => chapters.flatMap(({ gathas }) => gathas).length;

export const BOOKS: Book[] = [
  {
    id: 'book-puja',
    title: 'පූජා ගාථා පොත',
    note: `පරිච්ඡේද ${rituals.length} · ගාථා ${countGathas(rituals)}`,
    about: 'නමස්කාරයේ සිට පින් දීම දක්වා, පිළිවෙළට',
    chapters: rituals,
  },
  {
    id: 'book-dhammapada',
    title: 'ධම්මපද ගාථා',
    note: `ගාථා ${countGathas(dhammapada)}`,
    about: 'ධම්මපදයෙන් තෝරාගත් ගාථා, අර්ථය සමඟ',
    chapters: dhammapada,
  },
];

/** The cover, then every chapter. A book with one chapter needs no opening page for it. */
export const bookPages = ({ chapters }: Book): BookPage[] => [
  { kind: 'cover' },
  ...chapters.flatMap((chapter): BookPage[] => [
    ...(chapters.length > 1 ? [{ kind: 'chapter' as const, chapter }] : []),
    ...chapter.gathas.map((gatha) => ({ kind: 'gatha' as const, chapter, gatha })),
  ]),
];
