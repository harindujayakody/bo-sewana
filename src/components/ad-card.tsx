import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  NativeAd,
  NativeAdView,
  NativeAsset,
  NativeAssetType,
  NativeMediaView,
  TestIds,
} from 'react-native-google-mobile-ads';

import { prepareAds } from '@/lib/ads';
import { reportError } from '@/lib/firebase';

import { Text } from './ui/text';

/**
 * Google's test ad, drawn with our own card, fonts and colours. AdMob requires the ad label, so
 * keep it. Put it last on a page, away from buttons, the bottom bar and other pictures. Keep ads off
 * the screens where people read, chant or listen, and off settings and policy pages.
 */
export function AdCard() {
  const [ad, setAd] = useState<NativeAd | null>(null);

  useEffect(() => {
    let open = true;
    let loaded: NativeAd | undefined;
    (async () => {
      if (!(await prepareAds())) return;
      loaded = await NativeAd.createForAdRequest(TestIds.NATIVE);
      if (open) setAd(loaded);
      else loaded.destroy();
    })().catch(reportError);
    return () => {
      open = false;
      loaded?.destroy();
    };
  }, []);

  if (!ad) return null;
  return (
    <View className="px-4 pt-8">
      <NativeAdView nativeAd={ad}>
        <View className="overflow-hidden rounded-2xl border border-border bg-card">
          <NativeMediaView resizeMode="cover" style={{ width: '100%', aspectRatio: 1.91 }} />
          <View className="gap-3 p-4">
            <View className="self-start rounded-md border border-border px-2">
              <Text variant="label" className="text-muted-foreground">
                දැන්වීම
              </Text>
            </View>
            <View className="flex-row items-center gap-3">
              {ad.icon && (
                <NativeAsset assetType={NativeAssetType.ICON}>
                  <Image source={ad.icon.url} style={{ width: 48, height: 48, borderRadius: 12 }} />
                </NativeAsset>
              )}
              <View className="flex-1">
                <NativeAsset assetType={NativeAssetType.HEADLINE}>
                  <Text variant="card" numberOfLines={2}>
                    {ad.headline}
                  </Text>
                </NativeAsset>
              </View>
            </View>
            {ad.body && (
              <NativeAsset assetType={NativeAssetType.BODY}>
                <Text variant="label" numberOfLines={3} className="text-muted-foreground">
                  {ad.body}
                </Text>
              </NativeAsset>
            )}
            {ad.callToAction && (
              <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
                <Text className="overflow-hidden rounded-xl bg-primary py-3 text-center font-sans-semibold text-primary-foreground">
                  {ad.callToAction}
                </Text>
              </NativeAsset>
            )}
          </View>
        </View>
      </NativeAdView>
    </View>
  );
}
