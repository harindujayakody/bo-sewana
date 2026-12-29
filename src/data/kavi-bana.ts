import { ALL_GATHAS, type Gatha } from './gathas';
import { PIRITH_LIST, type Pirith, type PirithId } from './pirith';

export type Track = {
  id: string;
  title: string;
  theme: string;
  url: string;
  seconds: number;
  /** Whose picture it uses, when it has none of its own. */
  art?: string;
};

const SAMPLES = 'https://raw.githubusercontent.com/harindujayakody/bo-sewana/main/samples';

// Generated bell tones, for testing only. Replace with licensed recordings before release.
export const TRACKS: Track[] = [
  {
    id: 'sample-1',
    title: 'නියැදි හඬ 1',
    theme: 'සීනු හඬ',
    url: `${SAMPLES}/sample-1.mp3`,
    seconds: 150,
  },
  {
    id: 'sample-2',
    title: 'නියැදි හඬ 2',
    theme: 'සීනු හඬ',
    url: `${SAMPLES}/sample-2.mp3`,
    seconds: 180,
  },
  {
    id: 'sample-3',
    title: 'නියැදි හඬ 3',
    theme: 'සීනු හඬ',
    url: `${SAMPLES}/sample-3.mp3`,
    seconds: 120,
  },
];

// shortcut: R2's test address, which Cloudflare limits. Move to a custom domain before release.
const RECORDINGS = 'https://pub-bb82bec40ee04a9a86a1a7c9d8d5120a.r2.dev/pirith';

export const pirithTracks = (ids: readonly PirithId[]): Track[] =>
  ids.map((id) => {
    const pirith: Pirith = PIRITH_LIST[id];
    return pirith.seconds
      ? { id, ...pirith, theme: 'පිරිත්', url: `${RECORDINGS}/${id}.m4a`, seconds: pirith.seconds }
      : {
          id,
          ...pirith,
          theme: 'පිරිත් · නියැදි හඬ',
          url: `${SAMPLES}/sample-1.mp3`,
          seconds: 150,
        };
  });

export const PIRITH = pirithTracks(Object.keys(PIRITH_LIST) as PirithId[]);

// shortcut: every gatha plays the same bell tone, until each has its own recording.
export const gathaTrack = ({ id, title }: Gatha): Track => ({
  id,
  title,
  theme: 'ගාථා · නියැදි හඬ',
  url: `${SAMPLES}/sample-3.mp3`,
  seconds: 120,
});

export const ALL_TRACKS = [...TRACKS, ...PIRITH, ...ALL_GATHAS.map(gathaTrack)];
