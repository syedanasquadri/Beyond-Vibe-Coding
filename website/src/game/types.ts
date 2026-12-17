export type Answers = Record<string, string>;

export interface Option {
  text: string;
  ok?: boolean;
  why: string;
}

interface Base {
  id: string;
  prompt: string;
  /** What Patch, the over-confident AI helper, says before the question. */
  says?: string;
  /** Shown on the phone when a boss round goes wrong. */
  crash?: string;
}

export interface ChoiceChallenge extends Base {
  kind: 'choice';
  code?: string;
  options: Option[];
}

export interface SortChallenge extends Base {
  kind: 'sort';
  buckets: string[];
  items: Array<{text: string; bucket: number; why: string}>;
}

export interface OrderChallenge extends Base {
  kind: 'order';
  /** Written in the correct order; shuffled on screen. */
  items: string[];
  why: string;
}

export interface SpotChallenge extends Base {
  kind: 'spot';
  file: string;
  /** Lines with `bad` are the ones the learner has to find. */
  lines: Array<{text: string; bad?: string}>;
  why: string;
}

export interface TerminalChallenge extends Base {
  kind: 'terminal';
  steps: Array<{goal: string; accept: RegExp; answer: string; output: string}>;
  why: string;
}

export type Challenge =
  | ChoiceChallenge
  | SortChallenge
  | OrderChallenge
  | SpotChallenge
  | TerminalChallenge;

export interface LearnCard {
  title: string;
  body: string[];
  challenge: Challenge;
}

export interface Field {
  id: string;
  label: string;
  help?: string;
  type: 'text' | 'area' | 'lines' | 'pick' | 'swatch' | 'repo' | 'url';
  placeholder?: string;
  options?: string[];
  /** Returns a short problem to fix, or null when the answer is fine. */
  check: (value: string, all: Answers) => string | null;
}

export interface Mission {
  intro: string;
  fields: Field[];
  /** Things done outside the site. Ticked on trust. */
  todo?: string[];
  file: string;
  toMarkdown: (a: Answers) => string;
}

export interface Chapter {
  id: number;
  title: string;
  stage: 'Plan' | 'Build' | 'Ship';
  promise: string;
  reward: string;
  learn: LearnCard[];
  practise: Challenge;
  mission: Mission;
  boss: Challenge[];
  lessons: Array<{title: string; path: string}>;
}

export interface Project {
  id: string;
  name: string;
  label: string;
  pitch: string;
  /** Items shown inside the phone preview. */
  items: string[];
  /** Example answers for the missions. Empty for a learner's own idea. */
  seed: Answers;
}

export interface ChapterProgress {
  step: number;
  mistakes: number;
  stars: number;
  done: boolean;
}

export interface Progress {
  version: 1;
  project: string | null;
  answers: Answers;
  ticks: Record<string, boolean>;
  chapters: Record<number, ChapterProgress>;
  days: string[];
  daily: string | null;
  explore: boolean;
}
