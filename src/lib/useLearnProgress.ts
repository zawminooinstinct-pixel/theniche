import { useCallback, useSyncExternalStore } from 'react';
import { partKey, tierFor, type ProgressMap, type Tier } from '@/lib/learn';

const STORAGE_KEY = 'theniche-learn-progress';
const STORAGE_VERSION = 1;

type StoredShape = { version: number; parts: ProgressMap };

let cache: ProgressMap = read();
const listeners = new Set<() => void>();

function read(): ProgressMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredShape;
    if (!parsed || parsed.version !== STORAGE_VERSION || typeof parsed.parts !== 'object') return {};
    return parsed.parts ?? {};
  } catch {
    return {};
  }
}

function write(next: ProgressMap) {
  cache = next;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, parts: next } satisfies StoredShape),
    );
  } catch {
    // localStorage unavailable (private mode, quota) — progress just won't persist.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = read();
      fn();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', onStorage);
  };
}

export type RecordedResult = { pct: number; passed: boolean; tier: Tier; isBest: boolean };

export function useLearnProgress() {
  const progress = useSyncExternalStore(subscribe, () => cache, () => cache);

  const recordResult = useCallback(
    (levelCode: string, partNum: number, pct: number): RecordedResult => {
      const key = partKey(levelCode, partNum);
      const existing = cache[key];
      const passed = pct >= 50;
      const best = existing ? Math.max(existing.best, pct) : pct;
      // Retrying never removes progress: `passed` is sticky once earned.
      write({
        ...cache,
        [key]: { best, passed: existing?.passed || passed },
      });
      return { pct, passed, tier: tierFor(pct), isBest: !existing || pct > existing.best };
    },
    [],
  );

  const resetAll = useCallback(() => write({}), []);

  return { progress, recordResult, resetAll };
}
