import type {Answers, Progress} from './types';

export const EMPTY: Progress = {
  version: 1,
  project: null,
  answers: {},
  ticks: {},
  chapters: {},
  days: [],
  daily: null,
  explore: false,
};

export const CHAPTER_COUNT = 9;

/** Local calendar day as YYYY-MM-DD. toISOString would give the UTC day. */
export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function daysBefore(date: Date, count: number): string {
  return dayKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - count));
}

/**
 * Counts active days in a row. One missed day in any seven is forgiven, and
 * today never breaks a streak because it isn't over yet.
 */
export function streak(days: string[], today: Date): number {
  const active = new Set(days);
  let count = 0;
  let lastRest = -Infinity;
  for (let back = active.has(dayKey(today)) ? 0 : 1; ; back++) {
    if (active.has(daysBefore(today, back))) {
      count++;
    } else if (back - lastRest >= 7 && active.has(daysBefore(today, back + 1))) {
      lastRest = back;
    } else {
      return count;
    }
  }
}

export function doneCount(progress: Progress): number {
  return Object.values(progress.chapters).filter((c) => c.done).length;
}

export function isUnlocked(progress: Progress, chapterId: number): boolean {
  return (
    progress.explore || chapterId === 1 || Boolean(progress.chapters[chapterId - 1]?.done)
  );
}

export function levelName(done: number): string {
  if (done >= 9) return 'Shipper';
  if (done >= 4) return 'Builder';
  if (done >= 1) return 'Planner';
  return 'Dreamer';
}

export function starsFor(mistakes: number): number {
  if (mistakes <= 1) return 3;
  if (mistakes <= 4) return 2;
  return 1;
}

export function lines(value: string | undefined): string[] {
  return (value ?? '')
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}

export function words(value: string | undefined): number {
  return (value ?? '').trim().split(/\s+/).filter(Boolean).length;
}

/** Small stable hash, so shuffles and daily picks don't change on re-render. */
export function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

export function shuffled<T>(items: T[], seed: string): T[] {
  return items
    .map((item, i) => ({item, key: hash(`${seed}:${i}`)}))
    .sort((a, b) => a.key - b.key)
    .map(({item}) => item);
}

/** "github.com/owner/repo" in any common form, or null. */
export function parseRepo(value: string): {owner: string; repo: string} | null {
  const match = value
    .trim()
    .match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([\w-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
  return match ? {owner: match[1], repo: match[2]} : null;
}

export function isLiveUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === 'https:' &&
      url.hostname.includes('.') &&
      !/^[\d.]+$|\.(local|localhost)$/.test(url.hostname)
    );
  } catch {
    return false;
  }
}

/** Reads saved data defensively: it may be old, edited by hand or broken. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || saved.version !== 1) return EMPTY;
    const object = (value: unknown) =>
      value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    return {
      ...EMPTY,
      project: typeof saved.project === 'string' ? saved.project : null,
      answers: object(saved.answers) as Answers,
      ticks: object(saved.ticks) as Record<string, boolean>,
      chapters: object(saved.chapters) as Progress['chapters'],
      days: Array.isArray(saved.days) ? saved.days.filter((d: unknown) => typeof d === 'string') : [],
      daily: typeof saved.daily === 'string' ? saved.daily : null,
      explore: saved.explore === true,
    };
  } catch {
    return EMPTY;
  }
}
