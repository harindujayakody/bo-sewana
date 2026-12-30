import { R2 } from './kavi-bana';

export type Wallpaper = { id: string; title: string; preview: number };

/** Previews come with the app. The full pictures, 2160 × 3840 and uncompressed, are in R2. */
export const WALLPAPERS: Wallpaper[] = [
  {
    id: 'bodhi-novices',
    title: 'බෝ සෙවණේ බුදුරදුන්',
    preview: require('@/assets/wallpaper-previews/bodhi-novices.webp'),
  },
  {
    id: 'songbird',
    title: 'නෙළුම් විල සහ කුරුල්ලා',
    preview: require('@/assets/wallpaper-previews/songbird.webp'),
  },
  {
    id: 'pink-lotus',
    title: 'රෝස නෙළුම',
    preview: require('@/assets/wallpaper-previews/pink-lotus.webp'),
  },
  {
    id: 'forest-spring',
    title: 'වන උල්පත ළඟ',
    preview: require('@/assets/wallpaper-previews/forest-spring.webp'),
  },
  {
    id: 'lantern',
    title: 'පහන් එළිය',
    preview: require('@/assets/wallpaper-previews/lantern.webp'),
  },
  {
    id: 'lavender-lotus',
    title: 'දම් පැහැ නෙළුම',
    preview: require('@/assets/wallpaper-previews/lavender-lotus.webp'),
  },
  {
    id: 'moonlit-lotus',
    title: 'සඳ එළියේ නෙළුම',
    preview: require('@/assets/wallpaper-previews/moonlit-lotus.webp'),
  },
  {
    id: 'crescent',
    title: 'අඩ සඳ මත',
    preview: require('@/assets/wallpaper-previews/crescent.webp'),
  },
  {
    id: 'lotus-halo',
    title: 'නෙළුම් රැස් වළල්ල',
    preview: require('@/assets/wallpaper-previews/lotus-halo.webp'),
  },
  {
    id: 'forest-grove',
    title: 'වනය මැද බුදුරදුන්',
    preview: require('@/assets/wallpaper-previews/forest-grove.webp'),
  },
  {
    id: 'pearl-moon',
    title: 'පුන් සඳ එළිය',
    preview: require('@/assets/wallpaper-previews/pearl-moon.webp'),
  },
  {
    id: 'dewdrop',
    title: 'පිනි බිඳුව තුළ',
    preview: require('@/assets/wallpaper-previews/dewdrop.webp'),
  },
  {
    id: 'blossom-mist',
    title: 'මල් පිරි මීදුම',
    preview: require('@/assets/wallpaper-previews/blossom-mist.webp'),
  },
];

export const wallpaperUrl = (id: string) => `${R2}/wallpapers/${id}.webp`;
