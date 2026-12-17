import {useCallback, useEffect, useState} from 'react';
import {dayKey, EMPTY, parseProgress} from './logic';
import type {Progress} from './types';

const KEY = 'bvc_game_v1';

function load(): Progress {
  try {
    return parseProgress(localStorage.getItem(KEY));
  } catch {
    return EMPTY; // storage can be blocked, e.g. in strict private modes
  }
}

export type Update = (change: (current: Progress) => Progress) => void;

export function useProgress(): {
  progress: Progress;
  update: Update;
  /** Marks today as active. Call it for real progress, not for page views. */
  touch: () => void;
  reset: () => void;
  saved: boolean;
} {
  const [progress, setProgress] = useState<Progress>(load);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [progress]);

  const update = useCallback<Update>((change) => setProgress(change), []);

  const touch = useCallback(() => {
    const today = dayKey(new Date());
    setProgress((p) => (p.days.includes(today) ? p : {...p, days: [...p.days, today].slice(-400)}));
  }, []);

  const reset = useCallback(() => setProgress(EMPTY), []);

  return {progress, update, touch, reset, saved};
}
