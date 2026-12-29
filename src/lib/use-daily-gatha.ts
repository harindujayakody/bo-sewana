import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { DAILY_GATHAS } from '@/data/gathas';

import { pickDaily } from './daily';

export function useDailyGatha() {
  const [gatha, setGatha] = useState(() => pickDaily(DAILY_GATHAS, new Date()));

  // The app can stay in memory overnight, so pick again whenever it comes back.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setGatha(pickDaily(DAILY_GATHAS, new Date()));
    });
    return () => subscription.remove();
  }, []);

  return gatha;
}
