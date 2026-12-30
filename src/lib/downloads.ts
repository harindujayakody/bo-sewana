import { Directory, File, Paths, type DownloadTask } from 'expo-file-system';

import { ALL_TRACKS, type Track } from '@/data/kavi-bana';

import { WALLPAPER_FOLDER } from './wallpaper-file';
import { reportError } from './firebase';
import { createStore } from './store';

type Download =
  { status: 'downloading'; progress: number } | { status: 'done' } | { status: 'failed' };

const folder = new Directory(Paths.document, 'kavi-bana');
// Keeps the file type, so a downloaded sample tone is never taken for the real recording.
const fileFor = (track: Track) =>
  new File(folder, `${track.id}${track.url.slice(track.url.lastIndexOf('.'))}`);
const tasks = new Map<string, DownloadTask>();

// Read once: asking for each file in turn slows the app's start.
const saved = new Set(folder.exists ? folder.list().map((file) => file.name) : []);

const store = createStore<Record<string, Download | undefined>>(
  Object.fromEntries(
    ALL_TRACKS.filter((track) => saved.has(fileFor(track).name)).map((track) => [
      track.id,
      { status: 'done' },
    ])
  )
);

export const useDownloads = store.use;

/** The saved file if there is one, otherwise the web address. */
export function sourceFor(track: Track) {
  const file = fileFor(track);
  return file.exists ? file.uri : track.url;
}

export async function download(track: Track) {
  if (tasks.has(track.id)) return;
  store.set({ [track.id]: { status: 'downloading', progress: 0 } });

  // Written under another name first, so a broken download is never mistaken for a finished one.
  const partial = new File(folder, `${track.id}.part`);
  let task: DownloadTask | undefined;
  try {
    folder.create({ intermediates: true, idempotent: true });
    if (partial.exists) partial.delete();
    task = File.createDownloadTask(track.url, partial, {
      onProgress: ({ bytesWritten, totalBytes }) => {
        if (totalBytes > 0) {
          store.set({
            [track.id]: { status: 'downloading', progress: bytesWritten / totalBytes },
          });
        }
      },
    });
    tasks.set(track.id, task);
    await task.downloadAsync();
    await partial.move(fileFor(track));
    store.set({ [track.id]: { status: 'done' } });
  } catch (error) {
    const cancelled = task?.state === 'cancelled';
    store.set({ [track.id]: cancelled ? undefined : { status: 'failed' } });
    if (!cancelled) reportError(error);
  } finally {
    tasks.delete(track.id);
  }
}

export function cancelDownload(track: Track) {
  tasks.get(track.id)?.cancel();
}

/** Everything saved on the phone, in bytes: recordings, and pictures kept after viewing. */
export const downloadedBytes = () =>
  [folder, WALLPAPER_FOLDER].reduce((sum, { exists, size }) => sum + (exists ? (size ?? 0) : 0), 0);

export function clearDownloads() {
  tasks.forEach((task) => task.cancel());
  for (const saved of [folder, WALLPAPER_FOLDER]) if (saved.exists) saved.delete();
  store.set(Object.fromEntries(Object.keys(store.get()).map((id) => [id, undefined])));
}

export function removeDownload(track: Track) {
  const file = fileFor(track);
  if (file.exists) file.delete();
  store.set({ [track.id]: undefined });
}
