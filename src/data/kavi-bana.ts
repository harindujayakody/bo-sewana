export type Track = { id: string; title: string; theme: string; url: string; seconds: number };

const SAMPLES = 'https://raw.githubusercontent.com/harindujayakody/bo-sewana/main/samples';

// Generated bell tones, for testing only. Replace with licensed recordings before release.
export const TRACKS: Track[] = [
  { id: 'sample-1', title: 'නියැදි හඬ 1', theme: 'සීනු හඬ', url: `${SAMPLES}/sample-1.mp3`, seconds: 150 },
  { id: 'sample-2', title: 'නියැදි හඬ 2', theme: 'සීනු හඬ', url: `${SAMPLES}/sample-2.mp3`, seconds: 180 },
  { id: 'sample-3', title: 'නියැදි හඬ 3', theme: 'සීනු හඬ', url: `${SAMPLES}/sample-3.mp3`, seconds: 120 },
];
