import { DAILY_GATHAS } from '@/data/gathas';

import { pickDaily } from './daily';
import { useToday } from './use-today';

export function useDailyGatha() {
  return pickDaily(DAILY_GATHAS, useToday());
}
