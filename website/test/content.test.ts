import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import {CHAPTERS, warmUps} from '../src/game/content/chapters';
import {branchName, commitMessage, realObstacle, specificUser} from '../src/game/content/checks';
import {PROJECTS} from '../src/game/content/projects';
import type {Challenge} from '../src/game/types';

const challenges: Challenge[] = CHAPTERS.flatMap((c) => [...c.learn.map((l) => l.challenge), c.practise, ...c.boss]);

describe('every challenge can be solved', () => {
  it('has nine chapters in order, with unique ids', () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(new Set(challenges.map((c) => c.id)).size).toBe(challenges.length);
  });

  it.each(challenges.map((c) => [c.id, c] as const))('%s', (_, c) => {
    const unique = (texts: string[]) => expect(new Set(texts).size).toBe(texts.length);
    switch (c.kind) {
      case 'choice':
        unique(c.options.map((o) => o.text));
        expect(c.options.filter((o) => o.ok)).toHaveLength(1);
        break;
      case 'sort':
        unique(c.items.map((i) => i.text));
        c.buckets.forEach((_name, b) => expect(c.items.some((i) => i.bucket === b)).toBe(true));
        expect(c.items.every((i) => i.bucket < c.buckets.length)).toBe(true);
        break;
      case 'order':
        unique(c.items);
        break;
      case 'spot':
        unique(c.lines.map((l) => l.text));
        expect(c.lines.some((l) => l.bad)).toBe(true);
        break;
      case 'terminal':
        c.steps.forEach((step) => expect(step.answer).toMatch(step.accept));
    }
  });

  it('gives every boss three rounds, each with a consequence', () => {
    for (const c of CHAPTERS) {
      expect(c.boss).toHaveLength(3);
      expect(c.boss.every((b) => b.crash && b.says)).toBe(true);
    }
  });

  it('offers a warm-up as soon as one chapter is done', () => {
    expect(warmUps([])).toEqual([]);
    expect(warmUps([1]).length).toBeGreaterThan(0);
  });
});

describe('missions', () => {
  const guided = PROJECTS[0].seed;

  it('accepts the guided example everywhere except links a learner must supply', () => {
    for (const field of CHAPTERS.flatMap((c) => c.mission.fields)) {
      if (field.id === 'repo' || field.id === 'liveUrl') continue;
      expect([field.id, field.check(guided[field.id] ?? '', guided)]).toEqual([field.id, null]);
    }
  });

  it('never writes "undefined" into a file', () => {
    const answers = {...guided, repo: 'github.com/me/app', liveUrl: 'https://a.example.com'};
    for (const c of CHAPTERS) expect(c.mission.toMarkdown(answers)).not.toContain('undefined');
  });

  it('pushes back on vague or hidden-solution answers', () => {
    expect(specificUser('Everyone', {})).not.toBeNull();
    expect(specificUser('Hostel students who lose keys', {})).toBeNull();
    expect(realObstacle('there is no app for this yet', {})).not.toBeNull();
    expect(realObstacle('details are spread over four different apps', {})).toBeNull();
    expect(branchName('New Feature', {})).not.toBeNull();
    expect(commitMessage('fixed stuff', {})).not.toBeNull();
  });
});

it('links only to handbook lessons that exist', () => {
  const root = join(__dirname, '../../curriculum');
  const strip = (name: string) => name.replace(/^\d+-/, '').replace(/\.md$/, '');
  const real = readdirSync(root, {withFileTypes: true})
    .filter((d) => d.isDirectory())
    .flatMap((d) => readdirSync(join(root, d.name)).map((f) => `/docs/curriculum/${strip(d.name)}/${strip(f)}`));
  const linked = CHAPTERS.flatMap((c) => c.lessons.map((l) => l.path));
  expect([...linked].sort()).toEqual(real.sort());
});
