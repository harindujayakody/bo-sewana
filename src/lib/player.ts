import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import Storage from 'expo-sqlite/kv-store';

import { ALL_TRACKS, TRACKS, type Track } from '@/data/kavi-bana';

import { sourceFor } from './downloads';
import { reportError } from './firebase';
import { createStore } from './store';

const LAST_TRACK_KEY = 'last-track';
const CLOSED_KEY = 'mini-player-closed';
const positionKey = (track: Track) => `position:${track.id}`;
const savedPosition = (track: Track) => Number(Storage.getItemSync(positionKey(track))) || 0;

export const BACK_SECONDS = 15;
export const FORWARD_SECONDS = 30;
const SAVE_EVERY_SECONDS = 5;

type PlayerState = {
  track: Track | null;
  position: number;
  duration: number;
  playing: boolean;
  loading: boolean;
  failed: boolean;
  /** The listener closed the mini-player. Playing anything brings it back. */
  closed: boolean;
};

const lastTrack =
  ALL_TRACKS.find((track) => track.id === Storage.getItemSync(LAST_TRACK_KEY)) ?? null;

const store = createStore<PlayerState>({
  track: lastTrack,
  position: lastTrack ? savedPosition(lastTrack) : 0,
  duration: lastTrack?.seconds ?? 0,
  playing: false,
  loading: false,
  failed: false,
  closed: Storage.getItemSync(CLOSED_KEY) !== null,
});

export const usePlayer = store.use;

// Lives outside React, so the sound carries on across screens. One audio object per track.
let audio: AudioPlayer | null = null;
let lastSaved = 0;

function savePosition(track: Track, position: number) {
  lastSaved = position;
  Storage.setItemSync(positionKey(track), String(Math.floor(position)));
}

function unload() {
  const { track, position } = store.get();
  if (!audio) return;
  if (track) savePosition(track, position);
  const old = audio;
  audio = null;
  old.clearLockScreenControls();
  // remove() alone leaves the sound playing: only release() ends the native player.
  old.pause();
  old.remove();
  old.release();
}

function load(track: Track) {
  unload();
  Storage.setItemSync(LAST_TRACK_KEY, track.id);
  Storage.removeItemSync(CLOSED_KEY);
  const start = savedPosition(track);
  lastSaved = start;
  store.set({
    track,
    position: start,
    duration: track.seconds,
    playing: false,
    loading: true,
    failed: false,
    closed: false,
  });

  const player = createAudioPlayer({ uri: sourceFor(track) }, { updateInterval: 500 });
  audio = player;
  let ready = false;

  player.addListener('playbackStatusUpdate', (status) => {
    if (audio !== player) return;

    if (status.error) {
      reportError(new Error(`Playback failed: ${status.error}`));
      unload();
      store.set({ playing: false, loading: false, failed: true });
      return;
    }
    if (!status.isLoaded) return;

    // Go to the saved place before any sound is heard.
    if (!ready) {
      ready = true;
      player
        // The listener may have moved it while it was loading.
        .seekTo(store.get().position)
        .then(() => {
          if (audio === player) player.play();
        })
        .catch((error) => {
          // Another track was chosen before this one was ready.
          if (audio === player) reportError(error);
        });
      return;
    }

    if (status.didJustFinish) {
      player.pause();
      player.seekTo(0).catch(reportError);
      savePosition(track, 0);
      store.set({ playing: false, loading: false, position: 0 });
      return;
    }

    const wasPlaying = store.get().playing;
    store.set({
      position: status.currentTime,
      duration: status.duration || track.seconds,
      playing: status.playing,
      loading: status.isBuffering && !status.playing,
    });
    const paused = wasPlaying && !status.playing;
    if (paused || Math.abs(status.currentTime - lastSaved) >= SAVE_EVERY_SECONDS) {
      savePosition(track, status.currentTime);
    }
  });

  player.setActiveForLockScreen(
    true,
    { title: track.title, artist: 'බෝ සෙවණ', albumTitle: track.theme },
    {
      showSeekBackward: true,
      showSeekForward: true,
      seekBackwardIntervalSeconds: BACK_SECONDS,
      seekForwardIntervalSeconds: FORWARD_SECONDS,
    }
  );
}

/** Plays a track from where the listener last stopped. */
export function play(track: Track) {
  if (audio && store.get().track?.id === track.id) {
    audio.play();
    return;
  }
  setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: true,
    interruptionMode: 'doNotMix',
  }).catch(reportError);
  load(track);
}

/** Gets a shared track ready without starting it. If it is the one playing, it plays on. */
export function cue(track: Track) {
  if (store.get().track?.id === track.id) return;
  unload();
  Storage.setItemSync(LAST_TRACK_KEY, track.id);
  Storage.removeItemSync(CLOSED_KEY);
  store.set({
    track,
    position: savedPosition(track),
    duration: track.seconds,
    playing: false,
    loading: false,
    failed: false,
    closed: false,
  });
}

export function togglePlay() {
  const { track, playing } = store.get();
  if (playing) audio?.pause();
  else play(track ?? TRACKS[0]);
}

export const pause = () => audio?.pause();

/** Stops the sound and hides the mini-player. The place in the track is kept. */
export function closePlayer() {
  unload();
  Storage.setItemSync(CLOSED_KEY, '1');
  store.set({ playing: false, loading: false, failed: false, closed: true });
}

export function seekTo(seconds: number) {
  const { track, duration } = store.get();
  if (!track) return;
  const position = Math.min(Math.max(0, seconds), duration);
  store.set({ position });
  savePosition(track, position);
  audio?.seekTo(position).catch(reportError);
}

export function skip(seconds: number) {
  seekTo(store.get().position + seconds);
}
