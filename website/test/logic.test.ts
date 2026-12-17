import {describe, expect, it} from 'vitest';
import {EMPTY, isLiveUrl, isUnlocked, lines, parseProgress, parseRepo, starsFor, streak} from '../src/game/logic';

const today = new Date(2026, 2, 10); // 10 March 2026, local time
const day = (n: number) => `2026-03-${String(n).padStart(2, '0')}`;

describe('streak', () => {
  it('is zero with no activity', () => expect(streak([], today)).toBe(0));
  it('counts days in a row, including today', () => expect(streak([day(8), day(9), day(10)], today)).toBe(3));
  it('is not broken by today still being empty', () => expect(streak([day(8), day(9)], today)).toBe(2));
  it('forgives one missed day', () => expect(streak([day(7), day(8), day(10)], today)).toBe(3));
  it('does not forgive two missed days in a row', () => expect(streak([day(7), day(10)], today)).toBe(1));
  it('does not forgive a second miss in the same week', () =>
    expect(streak([day(5), day(7), day(8), day(10)], today)).toBe(3));
  it('works across a month boundary', () =>
    expect(streak(['2026-02-27', '2026-02-28', day(1)], new Date(2026, 2, 1))).toBe(3));
});

describe('progress', () => {
  it('survives missing, broken and foreign data', () => {
    for (const raw of [null, '', '{oops', 'null', '[]', '{"version":99}']) expect(parseProgress(raw)).toEqual(EMPTY);
    expect(parseProgress('{"version":1,"days":[1,"2026-03-01"],"answers":[]}')).toEqual({...EMPTY, days: ['2026-03-01']});
  });
  it('unlocks chapters one at a time, unless exploring', () => {
    const done = {...EMPTY, chapters: {1: {step: 5, mistakes: 0, stars: 3, done: true}}};
    expect([1, 2, 3].map((id) => isUnlocked(done, id))).toEqual([true, true, false]);
    expect(isUnlocked({...EMPTY, explore: true}, 9)).toBe(true);
  });
  it('gives fewer stars for more mistakes', () => expect([0, 1, 2, 4, 5].map(starsFor)).toEqual([3, 3, 2, 2, 1]));
});

describe('reading answers', () => {
  it('strips bullets, numbers and blank lines', () =>
    expect(lines('- one\n\n 2. two \n* three')).toEqual(['one', 'two', 'three']));
  it('understands the usual GitHub links', () => {
    const want = {owner: 'me', repo: 'my.app'};
    for (const url of ['github.com/me/my.app', 'https://github.com/me/my.app.git', 'https://www.github.com/me/my.app/'])
      expect(parseRepo(url)).toEqual(want);
    for (const url of ['github.com/me', 'https://evil.com/github.com/me/app', 'hello']) expect(parseRepo(url)).toBeNull();
  });
  it('accepts only public https links', () => {
    expect(isLiveUrl('https://found-it.example.com')).toBe(true);
    for (const url of ['http://found-it.com', 'https://localhost:3000', 'https://127.0.0.1', 'found-it.com'])
      expect(isLiveUrl(url)).toBe(false);
  });
});
