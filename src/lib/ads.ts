import Storage from 'expo-sqlite/kv-store';
import mobileAds, {
  AdEventType,
  AdsConsent,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

import { ADS_ON } from './ads-on';
import { createStore } from './store';

// Google's test ads. Replace with our own unit IDs before release.
export const AD_UNITS = {
  banner: TestIds.BANNER,
  native: TestIds.NATIVE,
  rewarded: TestIds.REWARDED,
};

let ready: Promise<boolean> | undefined;

/** Consent first, then the SDK. Runs once per launch. */
export function prepareAds() {
  ready ??= (async () => {
    if (!ADS_ON) return false;
    // Fails offline, or when no consent form is set up. Fall back to the last known answer.
    const { canRequestAds } = await AdsConsent.gatherConsent().catch(() =>
      AdsConsent.getConsentInfo()
    );
    if (canRequestAds) await mobileAds().initialize();
    return canRequestAds;
  })();
  return ready;
}

/** What watching one video earns. */
export const AD_FREE_HOURS = 3;
const AD_FREE_KEY = 'ad-free-until';

/** `until` is 0 when ads are on. */
const adFree = createStore({ until: 0 });
export const useAdFreeUntil = () => adFree.use((state) => state.until);

function startAdFree(until: number) {
  const left = until - Date.now();
  // The upper limit stops a phone whose clock was moved from staying ad-free.
  if (left <= 0 || left > AD_FREE_HOURS * 3_600_000) return;
  adFree.set({ until });
  setTimeout(() => adFree.set({ until: 0 }), left);
}
startAdFree(Number(Storage.getItemSync(AD_FREE_KEY)) || 0);

/** Plays one video the person asked for. True if they watched it and earned the reward. */
export async function watchForAdFree() {
  if (!(await prepareAds())) return false;
  const ad = RewardedAd.createForAdRequest(AD_UNITS.rewarded);
  return new Promise<boolean>((resolve, reject) => {
    let earned = false;
    ad.addAdEventListener(RewardedAdEventType.LOADED, () => {
      ad.show().catch(reject);
    });
    ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
      earned = true;
      const until = Date.now() + AD_FREE_HOURS * 3_600_000;
      Storage.setItemSync(AD_FREE_KEY, String(until));
      startAdFree(until);
    });
    ad.addAdEventListener(AdEventType.CLOSED, () => resolve(earned));
    ad.addAdEventListener(AdEventType.ERROR, reject);
    ad.load();
  });
}
