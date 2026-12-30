import { Share } from 'react-native';

import { reportError } from './firebase';

/** The web pages written by `npm run pages`. They show the item and open it in the app. */
const SITE = 'https://bosewana.web.app';

export function share(title: string, path: string) {
  Share.share({ message: `${title} · බෝ සෙවන\n${SITE}/${path}` }).catch(reportError);
}
