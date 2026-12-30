import { PIRITH_LIST, type Pirith } from './pirith';

export type Track = {
  id: string;
  title: string;
  theme: string;
  url: string;
  seconds: number;
};

// shortcut: R2's test address, which Cloudflare limits. Move to a custom domain before release.
export const R2 = 'https://pub-bb82bec40ee04a9a86a1a7c9d8d5120a.r2.dev';

export const TRACKS: Track[] = [
  {
    id: 'kavi-yali-wadinna',
    title: 'බුදු හිමියනි යළි වඩින්න',
    theme: 'පූජ්‍ය බදුල්ලේ සමිත හිමි',
    url: `${R2}/kavi-bana/kavi-yali-wadinna.m4a`,
    seconds: 1435,
  },
  {
    id: 'kavi-yashodhara',
    title: 'යශෝධරා ප්‍රේමය',
    theme: 'පූජ්‍ය බදුල්ලේ සමිත හිමි',
    url: `${R2}/kavi-bana/kavi-yashodhara.m4a`,
    seconds: 1033,
  },
  {
    id: 'kavi-saman-deva',
    title: 'සමන් දේව කරුණාව',
    theme: 'පූජ්‍ය මාතලේ සුමංගල හිමි',
    url: `${R2}/kavi-bana/kavi-saman-deva.m4a`,
    seconds: 1251,
  },
  {
    id: 'kavi-siddhartha',
    title: 'සිද්ධාර්ථාවර්ජනය',
    theme: 'පූජ්‍ය නවගත්තේගම සිරි සුගත හිමි',
    url: `${R2}/kavi-bana/kavi-siddhartha.m4a`,
    seconds: 2175,
  },
  {
    id: 'kavi-budu-hamuduruwane',
    title: 'බුදු සමිදේ',
    theme: 'පූජ්‍ය පන්නිපිටියේ සුසීල හිමි',
    url: `${R2}/kavi-bana/kavi-budu-hamuduruwane.m4a`,
    seconds: 1938,
  },
  {
    id: 'kavi-sasaraka-duka',
    title: 'සසරක දුක දැකලා',
    theme: 'පූජ්‍ය මාතලේ සුමංගල හිමි',
    url: `${R2}/kavi-bana/kavi-sasaraka-duka.m4a`,
    seconds: 1218,
  },
];

export const GATHA_TRACKS: Track[] = [
  {
    id: 'gatha-pansil',
    title: 'තෙරුවන් නැමදීම සහ පන්සිල්',
    theme: 'සදහම් තිලිණ',
    url: `${R2}/gatha/gatha-pansil.m4a`,
    seconds: 322,
  },
  {
    id: 'gatha-ithipiso',
    title: 'බුදු ගුණ වන්දනාව (108 වරක්)',
    theme: 'පූජ්‍ය කිරිබත්ගොඩ ඤාණානන්ද හිමි',
    url: `${R2}/gatha/gatha-ithipiso.m4a`,
    seconds: 4179,
  },
  {
    id: 'gatha-rathnamali',
    title: 'රත්නමාලි ගාථා රත්නය',
    theme: 'ගාථා',
    url: `${R2}/gatha/gatha-rathnamali.m4a`,
    seconds: 428,
  },
  {
    id: 'gatha-chaththa',
    title: 'ඡත්ත මානවක ගාථා',
    theme: 'සිංහල තේරුම සමඟ',
    url: `${R2}/gatha/gatha-chaththa.m4a`,
    seconds: 236,
  },
];

/** Only pirith with a recording. The rest are shown as coming soon. */
export const PIRITH: Track[] = Object.entries<Pirith>(PIRITH_LIST).flatMap(
  ([id, { title, seconds }]) =>
    seconds ? [{ id, title, theme: 'පිරිත්', url: `${R2}/pirith/${id}.m4a`, seconds }] : []
);

export const ALL_TRACKS = [...TRACKS, ...GATHA_TRACKS, ...PIRITH];
