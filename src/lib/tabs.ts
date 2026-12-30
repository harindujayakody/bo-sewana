export const TAB_PATHS = ['/', '/gathas', '/kavi-bana', '/books'] as const;
/** Pirith has a tab of its own, though its page opens over the four main ones. */
export type TabPath = (typeof TAB_PATHS)[number] | '/pirith';

const SECTIONS: Record<string, TabPath> = {
  gathas: '/gathas',
  gatha: '/gathas',
  'kavi-bana': '/kavi-bana',
  pirith: '/pirith',
  books: '/books',
  book: '/books',
};

/** The tab a page belongs to. Pages without a tab of their own are opened from home. */
export function tabFor(pathname: string): TabPath {
  return SECTIONS[pathname.split('/')[1]] ?? '/';
}

/** The tab a recording belongs to, for the player page. */
export function trackTab(id: string): TabPath {
  if (id.startsWith('kavi-')) return '/kavi-bana';
  return id.startsWith('pirith-') ? '/pirith' : '/gathas';
}

/** Where a shared recording opens. Gathas have a page of their own to read. */
export const trackPath = (id: string) => (trackTab(id) === '/gathas' ? 'gatha' : 'listen');

const AUDIO_SECTIONS = ['gathas', 'gatha', 'kavi-bana', 'pirith', 'player'];

/** Pages about listening. They have play buttons of their own, so the middle button goes home. */
export function isAudioPage(pathname: string) {
  return AUDIO_SECTIONS.includes(pathname.split('/')[1]);
}

/** Every page but settings and the policy texts, which have no content of their own to fund. */
export const hasBanner = (pathname: string) => !/^\/(settings|info)(\/|$)/.test(pathname);

export function isTabPage(pathname: string) {
  return (TAB_PATHS as readonly string[]).includes(pathname);
}
