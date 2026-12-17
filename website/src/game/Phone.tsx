import React, {useState, type CSSProperties, type ReactNode} from 'react';
import {lines} from './logic';
import type {Answers} from './types';
import s from './game.module.css';

interface Props {
  /** How many chapters of work the app has behind it, 0 to 9. */
  stage: number;
  answers: Answers;
  items: string[];
  broken?: string | null;
}

const MOOD_RADIUS: Record<string, string> = {
  'Calm notebook': '6px',
  'Friendly and bright': '16px',
  'Serious and clear': '2px',
  Playful: '22px',
};

export const STAGE_NAMES = [
  'An idea',
  'A sketch',
  'A plan',
  'A design',
  'An architecture',
  'Running on your laptop',
  'Working',
  'Tested',
  'Versioned',
  'Live',
];

/** Near-black or white, whichever reads better on the learner's accent colour. */
function inkOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const luma = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return luma > 135 ? '#0d2137' : '#ffffff';
}

function Paper({stage, name, answers}: {stage: number; name: string; answers: Answers}) {
  const rows = lines(stage >= 2 && answers.criteria ? answers.criteria : answers.features).slice(0, 4);
  return (
    <div className={s.paper}>
      <strong>{stage === 0 && !answers.appName ? 'My app?' : name}</strong>
      {stage === 0 && rows.length === 0 ? (
        <p>Who is it for?</p>
      ) : (
        <ul>
          {rows.map((row) => (
            <li key={row} data-tick={stage >= 2}>
              {row}
            </li>
          ))}
        </ul>
      )}
      <svg viewBox="0 0 120 70" aria-hidden="true">
        <path
          d="M8 12q52-5 104-1 3 24 0 47-51 5-103 1-4-23-1-47ZM18 24q24-2 50 0M19 36q35-2 78 0M19 47q20-2 44 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Screen({stage, name, answers, items}: {stage: number; name: string; answers: Answers; items: string[]}) {
  const [added, setAdded] = useState(0);
  const works = stage >= 6;
  const list = Array.from({length: added}, (_, i) => `New item ${added - i}`).concat(items);
  return (
    <div className={s.app}>
      {stage >= 9 && <div className={s.address}>{answers.liveUrl?.replace(/^https:\/\//, '').replace(/\/$/, '') || 'your-app.live'}</div>}
      {stage >= 5 && stage < 9 && <div className={s.address}>localhost:3000</div>}
      <div className={s.appBar}>{name}</div>
      <div className={s.appSearch}>Search</div>
      {works ? (
        <ul>
          {list.slice(0, 4).map((item) => (
            <li key={item}>
              <i />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.appEmpty}>{answers.emptyText || 'Nothing yet. Add your first one here.'}</p>
      )}
      <button
        type="button"
        className={s.appButton}
        disabled={!works}
        onClick={() => setAdded((n) => Math.min(n + 1, 9))}
      >
        {works ? 'Add one' : 'Add'}
      </button>
    </div>
  );
}

function Extras({stage, answers}: {stage: number; answers: Answers}) {
  if (stage === 4) {
    return (
      <ol className={s.layers} aria-label="Parts of the app">
        <li>Frontend</li>
        <li>API</li>
        <li>Backend</li>
        <li>Database{answers.thing ? `: ${answers.thing.toLowerCase()}` : ''}</li>
      </ol>
    );
  }
  if (stage === 5) return <p className={s.term}>$ {answers.start || 'npm run dev'}<br />Ready</p>;
  if (stage === 7) return <p className={s.term}>3 passed<br />0 failed</p>;
  if (stage === 8) return <p className={s.term}>{answers.commit || 'feat: add search'}<br />Merged into main</p>;
  return null;
}

export default function Phone({stage, answers, items, broken}: Props): ReactNode {
  const accent = /^#[0-9a-f]{6}$/i.test(answers.accent ?? '') ? answers.accent : '#ff6b1a';
  const name = answers.appName?.trim() || 'Your app';
  const look = {
    '--app': accent,
    '--app-ink': inkOn(accent),
    '--app-radius': MOOD_RADIUS[answers.mood] ?? '12px',
  } as CSSProperties;

  return (
    <figure className={s.phoneWrap} style={look}>
      <div className={s.phone} data-broken={Boolean(broken)}>
        {broken ? (
          <div className={s.crash}>
            <b>{name} has stopped</b>
            <p>{broken}</p>
          </div>
        ) : stage < 3 ? (
          <Paper stage={stage} name={name} answers={answers} />
        ) : (
          <Screen stage={stage} name={name} answers={answers} items={items} />
        )}
      </div>
      {!broken && <Extras stage={stage} answers={answers} />}
      <figcaption>{broken ? 'Oops' : STAGE_NAMES[stage]}</figcaption>
    </figure>
  );
}
