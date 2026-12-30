import { useState } from 'react';
import { View } from 'react-native';

import { AD_FREE_HOURS, useAdFreeUntil, watchForAdFree } from '@/lib/ads';
import { reportError } from '@/lib/firebase';
import { pause } from '@/lib/player';

import { Button } from './ui/button';
import { Text } from './ui/text';

/** One video, only when asked for, in exchange for a few hours without ads. */
export function AdFree() {
  const until = useAdFreeUntil();
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');

  async function watch() {
    setState('loading');
    pause();
    try {
      await watchForAdFree();
      setState('idle');
    } catch (error) {
      reportError(error);
      setState('failed');
    }
  }

  return (
    <View className="gap-3 pt-8">
      <Text variant="title" accessibilityRole="header">
        දැන්වීම් නැති කාලයක්
      </Text>
      <Text accessibilityLiveRegion="polite" className="text-muted-foreground">
        {until > 0
          ? `ස්තූතියි! ${clock(until)} වන තෙක් දැන්වීම් නැත.`
          : state === 'failed'
            ? 'වීඩියෝව ගෙන ඒමට නොහැකි විය. පසුව උත්සාහ කරන්න.'
            : `කෙටි වීඩියෝ දැන්වීමක් එකක් අවසානය දක්වා බැලුවොත්, පැය ${AD_FREE_HOURS}ක් දැන්වීම් නොපෙන්වමු. කැමති නම් පමණයි.`}
      </Text>
      {until === 0 && (
        <Button variant="outline" disabled={state === 'loading'} onPress={watch}>
          <Text>{state === 'loading' ? 'සූදානම් වෙමින්…' : 'වීඩියෝව බලන්න'}</Text>
        </Button>
      )}
    </View>
  );
}

function clock(time: number) {
  const date = new Date(time);
  const hour = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hour < 12 ? 'පෙ.ව.' : 'ප.ව.'} ${hour % 12 || 12}.${minutes}`;
}
