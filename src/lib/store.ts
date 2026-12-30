import { useSyncExternalStore } from 'react';

/** State that lives outside React, for work that carries on when no screen is showing it. */
export function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  const get = () => state;
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  /** Pass `select` to redraw only when that part changes. It must return a plain value. */
  function use(): T;
  function use<R>(select: (state: T) => R): R;
  function use(select: (state: T) => unknown = (all) => all) {
    return useSyncExternalStore(subscribe, () => select(state));
  }

  return {
    get,
    set(change: Partial<T>) {
      state = { ...state, ...change };
      listeners.forEach((listener) => listener());
    },
    use,
  };
}
