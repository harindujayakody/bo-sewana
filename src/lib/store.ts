import { useSyncExternalStore } from 'react';

/** State that lives outside React, for work that carries on when no screen is showing it. */
export function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  const get = () => state;

  return {
    get,
    set(change: Partial<T>) {
      state = { ...state, ...change };
      listeners.forEach((listener) => listener());
    },
    use: () =>
      useSyncExternalStore((listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      }, get),
  };
}
