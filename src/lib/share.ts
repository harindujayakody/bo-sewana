import { File } from 'expo-file-system';
import type { RefObject } from 'react';
import { type HostInstance, Share } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import androidModule from '../../modules/wallpaper';
import { reportError } from './firebase';

/** The web pages written by `npm run pages`. They show the item and open it in the app. */
const SITE = 'https://bosewana.web.app';

const caption = (title: string, path: string) => `${title} · බෝ සෙවන\n${SITE}/${path}`;

export async function shareLink(title: string, path: string) {
  await Share.share({ message: caption(title, path) }).catch(reportError);
}

/** Sends the card as a picture, with the link as its caption. Falls back to the link alone. */
export async function shareCard(card: RefObject<HostInstance | null>, title: string, path: string) {
  try {
    const uri = await captureRef(card, { format: 'jpg', quality: 0.92 });
    if (androidModule) androidModule.shareImage(new File(uri).contentUri, caption(title, path));
    else await Share.share({ url: uri, message: caption(title, path) });
  } catch (error) {
    reportError(error);
    await shareLink(title, path);
  }
}
