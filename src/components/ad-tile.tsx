import { useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  NativeAd,
  NativeAdView,
  NativeAsset,
  NativeAssetType,
  NativeMediaView,
} from 'react-native-google-mobile-ads';

import { AD_UNITS, prepareAds, useAdFreeUntil } from '@/lib/ads';
import { reportError } from '@/lib/firebase';

import { Text } from './ui/text';

/** Loads one ad for a grid of cards. Null until it arrives, so no gap is left for it. */
export function useNativeAd() {
  const adFree = useAdFreeUntil() > 0;
  const [ad, setAd] = useState<NativeAd | null>(null);

  useEffect(() => {
    let open = true;
    let loaded: NativeAd | undefined;
    (async () => {
      if (!(await prepareAds())) return;
      loaded = await NativeAd.createForAdRequest(AD_UNITS.native);
      if (open) setAd(loaded);
      else loaded.destroy();
    })().catch(reportError);
    return () => {
      open = false;
      loaded?.destroy();
    };
  }, []);

  return adFree ? null : ad;
}

/**
 * An ad the size of the cards around it. AdMob requires that it can be told apart from them: keep the
 * label, the border and the button, and never give it the play icon.
 */
export function AdTile({ ad }: { ad: NativeAd }) {
  return (
    <NativeAdView nativeAd={ad} style={{ flex: 1 }}>
      <View className="flex-1 overflow-hidden rounded-2xl border border-border bg-secondary">
        <NativeMediaView resizeMode="cover" style={{ width: '100%', aspectRatio: 1.2 }} />
        <View className="flex-1 gap-2" style={{ padding: 12 }}>
          <View className="self-start rounded-md bg-card px-2">
            <Text variant="label" className="font-sans-semibold text-muted-foreground">
              දැන්වීම
            </Text>
          </View>
          <NativeAsset assetType={NativeAssetType.HEADLINE}>
            <Text variant="label" numberOfLines={2} className="font-sans-semibold">
              {ad.headline}
            </Text>
          </NativeAsset>
          {ad.callToAction && (
            <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
              <Text
                variant="label"
                numberOfLines={1}
                className="mt-auto overflow-hidden rounded-xl bg-primary py-2 text-center font-sans-semibold text-primary-foreground">
                {ad.callToAction}
              </Text>
            </NativeAsset>
          )}
        </View>
      </View>
    </NativeAdView>
  );
}
