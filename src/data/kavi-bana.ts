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

// Generated bell tones, for testing only. Replace with licensed recordings before release.
const SAMPLES = 'https://raw.githubusercontent.com/harindujayakody/bo-sewana/main/samples';

// shortcut: R2's test address, which Cloudflare limits. Move to a custom domain before release.
const RECORDINGS = 'https://pub-bb82bec40ee04a9a86a1a7c9d8d5120a.r2.dev';

export const TRACKS: Track[] = [
  {
    id: 'kavi-yali-wadinna',
    title: 'බුදු හිමියනි යළි වඩින්න',
    theme: 'පූජ්‍ය බදුල්ලේ සමිත හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-yali-wadinna.m4a`,
    seconds: 1435,
  },
  {
    id: 'kavi-yashodhara',
    title: 'යශෝධරා ප්‍රේමය',
    theme: 'පූජ්‍ය බදුල්ලේ සමිත හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-yashodhara.m4a`,
    seconds: 1033,
  },
  {
    id: 'kavi-saman-deva',
    title: 'සමන් දේව කරුණාව',
    theme: 'පූජ්‍ය මාතලේ සුමංගල හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-saman-deva.m4a`,
    seconds: 1251,
  },
  {
    id: 'kavi-siddhartha',
    title: 'සිද්ධාර්ථාවර්ජනය',
    theme: 'පූජ්‍ය නවගත්තේගම සිරි සුගත හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-siddhartha.m4a`,
    seconds: 2175,
  },
  {
    id: 'kavi-budu-hamuduruwane',
    title: 'බුදු හාමුදුරුවනේ',
    theme: 'පූජ්‍ය පන්නිපිටියේ සුසීල හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-budu-hamuduruwane.m4a`,
    seconds: 1938,
  },
  {
    id: 'kavi-sasaraka-duka',
    title: 'සසරක දුක දැකලා',
    theme: 'පූජ්‍ය මාතලේ සුමංගල හිමි',
    url: `${RECORDINGS}/kavi-bana/kavi-sasaraka-duka.m4a`,
    seconds: 1218,
  },
];

export const pirithTracks = (ids: readonly PirithId[]): Track[] =>
  ids.map((id) => {
    const pirith: Pirith = PIRITH_LIST[id];
    return pirith.seconds
      ? {
          id,
          ...pirith,
          theme: 'පිරිත්',
          url: `${RECORDINGS}/pirith/${id}.m4a`,
          seconds: pirith.seconds,
        }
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
