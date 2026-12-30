import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { ALL_TRACKS } from '@/data/kavi-bana';
import { cue } from '@/lib/player';

/** Where shared recordings open. It gets the track ready, and leaves starting it to the listener. */
export default function ListenScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  useEffect(() => {
    const track = ALL_TRACKS.find((item) => item.id === id);
    if (track) cue(track);
    router.replace(track ? '/player' : '/');
  }, [id]);

  return null;
}
