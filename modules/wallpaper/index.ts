import { requireOptionalNativeModule } from 'expo';

type WallpaperModule = {
  set(uri: string, screen: 'home' | 'lock'): Promise<void>;
  /** Opens the phone's share menu with a picture (a content:// address) and a caption. */
  shareImage(uri: string, text: string): void;
};

/** Android only. Null on iOS, which does not let apps change the wallpaper. */
export default requireOptionalNativeModule<WallpaperModule>('Wallpaper');
