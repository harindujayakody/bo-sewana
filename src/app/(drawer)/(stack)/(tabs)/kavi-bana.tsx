import { TrackGrid } from '@/components/track-grid';
import { TRACKS } from '@/data/kavi-bana';

export default function KaviBanaScreen() {
  return <TrackGrid tracks={TRACKS} />;
}
