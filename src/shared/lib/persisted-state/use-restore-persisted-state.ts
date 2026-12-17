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
  /** Один раз на ключ: сырое значение из localStorage (или null) в рендере, где его нужно применить. */
  restore: { raw: string | null } | null;
  /** Восстановление для текущего ключа выполнено: только после этого можно писать состояние обратно. */
  isRestored: boolean;
};

/**
 * Восстановление сохранённого состояния без эффекта и без расхождения при гидратации.
 *
 * `useSyncExternalStore` с серверным снимком `false` гарантирует, что при SSR и первом рендере гидратации
 * состояние совпадает с серверным (значения по умолчанию), а в клиентском рендере localStorage читается
 * сразу, до первого коммита, без кадра со значениями по умолчанию.
 *
 * Применять `restore` нужно в самом рендере (условный setState), он приходит один раз на каждый ключ.
 * Запись обратно в хранилище должна ждать `isRestored`, иначе значения по умолчанию затрут сохранённые.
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
