export const TAB_PATHS = ['/', '/gathas', '/kavi-bana', '/books'] as const;
export type TabPath = (typeof TAB_PATHS)[number];

const SECTIONS: Record<string, TabPath> = {
  gathas: '/gathas',
  gatha: '/gathas',
  'kavi-bana': '/kavi-bana',
  player: '/kavi-bana',
  books: '/books',
  book: '/books',
};

/** The tab a page belongs to. Pages without a tab of their own are opened from home. */
export function tabFor(pathname: string): TabPath {
  return SECTIONS[pathname.split('/')[1]] ?? '/';
}

export function isTabPage(pathname: string) {
  return (TAB_PATHS as readonly string[]).includes(pathname);
}
