import mobileAds, { AdsConsent } from 'react-native-google-mobile-ads';

let ready: Promise<boolean> | undefined;

/** Consent first, then the SDK. Runs once per launch. */
export function prepareAds() {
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
