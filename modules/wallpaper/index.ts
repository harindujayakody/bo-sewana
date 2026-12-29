import { requireOptionalNativeModule } from 'expo';

type WallpaperModule = { set(uri: string, screen: 'home' | 'lock'): Promise<void> };

/** Null on iOS, which does not let apps change the wallpaper. */
export default requireOptionalNativeModule<WallpaperModule>('Wallpaper');
