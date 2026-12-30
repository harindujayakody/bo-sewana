import { router } from 'expo-router';

import { ArtCard, CardGrid } from '@/components/art-card';
import { ART } from '@/data/art';
import type { Track } from '@/data/kavi-bana';
import { useDownloads } from '@/lib/downloads';
import { formatTime } from '@/lib/format-time';
import { play, usePlayer } from '@/lib/player';

export function openTrack(track: Track) {
  play(track);
  router.navigate('/player');
}

/** Audio cards. Tapping one plays it and opens the player. */
export function TrackGrid({ tracks }: { tracks: Track[] }) {
  return (
    <CardGrid>
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </CardGrid>
  );
}

function TrackCard({ track }: { track: Track }) {
  const playing = usePlayer((state) => state.playing && state.track?.id === track.id);
  const saved = useDownloads((state) => state[track.id]?.status === 'done');

  return (
    <ArtCard
      art={ART[track.id]}
      title={track.title}
      note={playing ? 'දැන් අසමින්' : `${formatTime(track.seconds)}${saved ? ' · බාගත විය' : ''}`}
      audio
      onPress={() => openTrack(track)}
    />
  );
}
