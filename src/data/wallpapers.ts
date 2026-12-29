export type Wallpaper = { id: string; title: string; image: number };

// Drawn for this app, so no licence is needed. 1080 × 2400.
export const WALLPAPERS: Wallpaper[] = [
  { id: 'poya-moon', title: 'පෝය සඳ', image: require('@/assets/wallpapers/poya-moon.jpg') },
  { id: 'lotus', title: 'නෙළුම් මල', image: require('@/assets/wallpapers/lotus.jpg') },
  { id: 'dawn-stupa', title: 'අලුයම් සෑය', image: require('@/assets/wallpapers/dawn-stupa.jpg') },
  { id: 'bo-leaf', title: 'බෝ පත', image: require('@/assets/wallpapers/bo-leaf.jpg') },
  { id: 'dhamma-wheel', title: 'ධර්ම චක්‍රය', image: require('@/assets/wallpapers/dhamma-wheel.jpg') },
  { id: 'bo-leaves', title: 'බෝ පත් රටාව', image: require('@/assets/wallpapers/bo-leaves.jpg') },
];
