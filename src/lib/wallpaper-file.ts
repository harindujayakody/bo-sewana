import { Directory, File, Paths } from 'expo-file-system';

import { wallpaperUrl } from '@/data/wallpapers';

// In the cache, so the phone may clear it when space runs low.
export const WALLPAPER_FOLDER = new Directory(Paths.cache, 'wallpapers');

/** The full 4K picture, downloaded the first time and kept. */
export async function wallpaperFile(id: string) {
  const file = new File(WALLPAPER_FOLDER, `${id}.webp`);
  if (file.exists) return file.uri;
  WALLPAPER_FOLDER.create({ intermediates: true, idempotent: true });
  // Under another name first, so a broken download is never taken for the whole picture.
  const partial = new File(WALLPAPER_FOLDER, `${id}.part`);
  if (partial.exists) partial.delete();
  await File.downloadFileAsync(wallpaperUrl(id), partial);
  await partial.move(file);
  return file.uri;
}
