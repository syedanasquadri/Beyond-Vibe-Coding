import type {Chapter, ChoiceChallenge} from '../types';
import {PLAN_CHAPTERS} from './plan';
import {BUILD_CHAPTERS} from './build';
import {SHIP_CHAPTERS} from './ship';

export const CHAPTERS: Chapter[] = [...PLAN_CHAPTERS, ...BUILD_CHAPTERS, ...SHIP_CHAPTERS];

/** Quick questions from finished chapters, used for the daily warm-up. */
export function warmUps(doneIds: number[]): ChoiceChallenge[] {
  return CHAPTERS.filter((c) => doneIds.includes(c.id))
    .flatMap((c) => [...c.learn.map((l) => l.challenge), ...c.boss])
    .filter((c): c is ChoiceChallenge => c.kind === 'choice');
}
