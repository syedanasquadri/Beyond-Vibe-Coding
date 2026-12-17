import type {Field} from '../types';
import {isLiveUrl, lines, parseRepo, words} from '../logic';

type Check = Field['check'];

const VAGUE_USERS =
  /^(all |any )?(everyone|everybody|anyone|people|users?|students?|customers?|the public)\.?$/i;

/** A solution hiding inside the problem, such as "because there is no app". */
const HIDDEN_SOLUTION =
  /\b(?:no|(?:don'?t|doesn'?t) have an?|needs? an?)\s+(?:\w+\s+)?(?:app|website|dashboard|chatbot|login|ai)\b/i;

export const atLeastWords =
  (count: number, message: string): Check =>
  (value) =>
    words(value) >= count ? null : message;

export const lineCount =
  (min: number, max: number, noun: string): Check =>
  (value) => {
    const count = lines(value).length;
    if (count < min) return `Write at least ${min} ${noun}, one per line. You have ${count}.`;
    if (count > max) return `Keep it to ${max} ${noun}. Move ${count - max} of them out.`;
    return null;
  };

export const picked: Check = (value) => (value ? null : 'Choose one to continue.');

export const specificUser: Check = (value) => {
  if (VAGUE_USERS.test(value.trim())) {
    return 'That could be anyone. Which ones, in what situation?';
  }
  return words(value) >= 3 ? null : 'Add a little more, so you can picture one real person.';
};

export const realObstacle: Check = (value) => {
  if (HIDDEN_SOLUTION.test(value)) {
    return 'That is your solution, not the problem. What goes wrong today?';
  }
  return words(value) >= 4 ? null : 'Say what gets in their way, in a few more words.';
};

export const testableCriteria: Check = (value) => {
  const tooFew = lineCount(3, 8, 'checks')(value, {});
  if (tooFew) return tooFew;
  return /\b(empty|blank|missing|wrong|invalid|without|error|fails?|not allowed|refused|spaces|too long)\b/i.test(value)
    ? null
    : 'Add one check for when things go wrong, such as an empty form.';
};

export const repoUrl: Check = (value) =>
  parseRepo(value) ? null : 'Paste the full link, like github.com/your-name/your-app.';

export const liveUrl: Check = (value) =>
  isLiveUrl(value) ? null : 'This needs to be a public https:// link, not localhost.';

export const branchName: Check = (value) =>
  /^(feat|fix|docs|test|chore|refactor)\/[a-z0-9]+(-[a-z0-9]+)*$/.test(value.trim())
    ? null
    : 'Use a type, a slash and small words with dashes, like feat/search-items.';

export const commitMessage: Check = (value) =>
  /^(feat|fix|docs|test|chore|refactor)(\([\w-]+\))?: \S.{9,}$/.test(value.trim())
    ? null
    : 'Start with a type and say what changed, like "feat: add search to the list".';
