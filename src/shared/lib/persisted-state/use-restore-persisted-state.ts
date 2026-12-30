import { useState, useSyncExternalStore } from 'react';

const subscribeNever = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const readRawFromStorage = (storageKey: string): string | null => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    // localStorage недоступен (private mode, запрет доступа): работаем с состоянием по умолчанию.
    return null;
  }
};

export type PersistedStateRestore = {
  /** Once per key: the raw `localStorage` value (or null), in the render where it has to be applied. */
  restore: { raw: string | null } | null;
  /** The current key has been restored; only now may the state be written back. */
  isRestored: boolean;
};

/**
 * Restores persisted state without an effect and without a hydration mismatch.
 *
 * `useSyncExternalStore` with the server snapshot `false` keeps SSR and the first hydration render equal to the
 * server (default values), while a client render reads `localStorage` before the first commit, with no frame
 * of default values.
 *
 * Apply `restore` during render (a conditional setState); it arrives once per key. Writing back to the storage
 * must wait for `isRestored`, otherwise default values would overwrite the saved ones.
 */
export const useRestorePersistedState = (storageKey: string | undefined): PersistedStateRestore => {
  const isClient = useSyncExternalStore(subscribeNever, getClientSnapshot, getServerSnapshot);
  const [restoredKey, setRestoredKey] = useState<string | undefined>(undefined);

  if (!storageKey || !isClient) {
    return { restore: null, isRestored: false };
  }

  if (restoredKey === storageKey) {
    return { restore: null, isRestored: true };
  }

  setRestoredKey(storageKey);
  return { restore: { raw: readRawFromStorage(storageKey) }, isRestored: false };
};
