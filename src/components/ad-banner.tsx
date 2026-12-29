import { useEffect, useState } from 'react';
import { View } from 'react-native';
import mobileAds, {
  AdsConsent,
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';

import { reportError } from '@/lib/firebase';

let ready: Promise<boolean> | undefined;

/** Consent first, then the SDK. Runs once per launch. */
function prepareAds() {
  ready ??= (async () => {
    // Fails offline, or when no consent form is set up. Fall back to the last known answer.
    const { canRequestAds } = await AdsConsent.gatherConsent().catch(() =>
      AdsConsent.getConsentInfo()
    );
    if (canRequestAds) await mobileAds().initialize();
    return canRequestAds;
  })();
  return ready;
}

/** Google's test banner. Keep ads off the screens where people read or chant. */
export function AdBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    prepareAds().then(setShow).catch(reportError);
  }, []);

  if (!show) return null;
  return (
    <View className="items-center border-t border-border pt-2">
      <BannerAd
        unitId={TestIds.ADAPTIVE_BANNER}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        onAdFailedToLoad={() => setShow(false)}
      />
    </View>
  );
}
