import { GathaReader } from '@/components/gatha-reader';
import { useDailyGatha } from '@/lib/use-daily-gatha';

export default function DailyGathaScreen() {
  return <GathaReader gatha={useDailyGatha()} />;
}
