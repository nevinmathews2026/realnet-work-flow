import { useCallback, useEffect, useRef, useState } from "react";
import { encryptedStorage } from "./storage";

export interface LocalStoreHook<T> {
  data: T;
  loading: boolean;
  setData: (updater: T | ((prev: T) => T)) => Promise<void>;
  reload: () => Promise<void>;
}

/**
 * Factory that creates a typed hook backed by encrypted localStorage.
 * Usage:
 *   const useNotesStore = makeLocalStore<NotesState>("rnwf:notes", { notes: [] });
 */
export function makeLocalStore<T>(
  storageKey: string,
  defaultValue: T,
): () => LocalStoreHook<T> {
  // Shared in-memory cache per key so multiple hook instances stay in sync
  const cache: { value: T | null; listeners: Set<() => void> } = {
    value: null,
    listeners: new Set(),
  };

  return function useLocalStore(): LocalStoreHook<T> {
    const [state, setState] = useState<T>(cache.value ?? defaultValue);
    const [loading, setLoading] = useState<boolean>(cache.value === null);
    const mounted = useRef(true);

    useEffect(() => {
      mounted.current = true;
      return () => {
        mounted.current = false;
      };
    }, []);

    // Subscribe to cross-instance updates
    useEffect(() => {
      const notify = () => {
        if (mounted.current && cache.value !== null) {
          setState(cache.value);
        }
      };
      cache.listeners.add(notify);
      return () => {
        cache.listeners.delete(notify);
      };
    }, []);

    // biome-ignore lint/correctness/useExhaustiveDependencies: storageKey and defaultValue are module-level constants, stable across renders
    const reload = useCallback(async () => {
      if (mounted.current) setLoading(true);
      const stored = await encryptedStorage.get<T>(storageKey);
      const value = stored ?? defaultValue;
      cache.value = value;
      if (mounted.current) {
        setState(value);
        setLoading(false);
      }
      for (const fn of cache.listeners) fn();
    }, []);

    // Initial load
    useEffect(() => {
      if (cache.value !== null) {
        setState(cache.value);
        setLoading(false);
        return;
      }
      reload();
    }, [reload]);

    // biome-ignore lint/correctness/useExhaustiveDependencies: storageKey and defaultValue are module-level constants, stable across renders
    const setData = useCallback(async (updater: T | ((prev: T) => T)) => {
      const current = cache.value ?? defaultValue;
      const next =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(current)
          : updater;
      cache.value = next;
      await encryptedStorage.set<T>(storageKey, next);
      if (mounted.current) setState(next);
      for (const fn of cache.listeners) fn();
    }, []);

    return { data: state, loading, setData, reload };
  };
}
