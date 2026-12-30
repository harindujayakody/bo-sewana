import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { AD_UNITS, prepareAds, useAdFreeUntil } from '@/lib/ads';
import { reportError } from '@/lib/firebase';

import { Text } from './ui/text';

/**
 * Always in view above the bottom bar. AdMob warns against ads touching menus, as people tap them by
 * mistake, so keep the labelled gap below it. Its height is fixed, so nothing jumps when it loads.
 */
export function AdBanner() {
  const adFree = useAdFreeUntil() > 0;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    prepareAds().then(setAllowed).catch(reportError);
  }, []);

  if (!allowed || adFree) return null;
  return (
    <View className="items-center border-t border-border bg-card" style={{ paddingTop: 6 }}>
      <View style={{ width: 320, height: 50 }}>
        <BannerAd
          unitId={AD_UNITS.banner}
          size={BannerAdSize.BANNER}
          onAdFailedToLoad={(error) => console.warn(error.message)}
        />
      </View>
      <Text
        className="text-muted-foreground"
        maxFontSizeMultiplier={1.2}
        style={{ fontSize: 12, lineHeight: 20 }}>
        දැන්වීම
      </Text>
    </View>
  );
}
