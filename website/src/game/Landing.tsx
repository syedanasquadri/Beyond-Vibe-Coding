import React, {useState, type ReactNode} from 'react';
import {CHAPTERS} from './content/chapters';
import {PROJECTS} from './content/projects';
import {PatchFace} from './Patch';
import Phone, {STAGE_NAMES} from './Phone';
import s from './game.module.css';

const DEMO = PROJECTS[0];

const LOOP = [
  {name: 'Learn', text: 'Three small ideas, each with something to try. About five minutes.'},
  {name: 'Practise', text: 'Patch the AI gets something wrong. You find it and fix it.'},
  {name: 'Build', text: 'Do the same thing for your own app, with your own answers.'},
  {name: 'Boss', text: 'Patch tries to ruin your project in three rounds. Stay in charge.'},
];

export default function Landing({playHref, bookBase}: {playHref: string; bookBase: string}): ReactNode {
  const [stage, setStage] = useState(6);
  return (
    <div className={s.root}>
      <header className={s.hero}>
        <svg className={s.clouds} viewBox="0 0 1200 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <g fill="var(--cloud)">
            <path d="M130 74q0-22 24-22 6-30 40-28 26 2 33 25 33-4 35 25z" />
            <path d="M560 78q2-22 26-22 8-28 40-26 26 2 32 24 32-2 34 24z" opacity=".7" />
            <path d="M940 190q0-34 36-34 10-46 60-42 38 4 48 38 48-6 50 38z" />
          </g>
        </svg>
        <div className={s.heroText}>
          <h1>Build your first real app, one chapter at a time</h1>
          <p>
            Bring an idea or borrow ours. In nine short chapters you plan it, build it with AI and put it online, and you
            understand every step.
          </p>
          <a className={s.primary} href={playHref}>
            Start building
          </a>
        </div>
        <div className={s.heroPhone}>
          <Phone stage={stage} answers={{...DEMO.seed, liveUrl: 'https://found-it.example.com'}} items={DEMO.items} />
          <label>
            <span className={s.srOnly}>Chapters finished</span>
            <input
              type="range"
              min={0}
              max={9}
              value={stage}
              aria-valuetext={STAGE_NAMES[stage]}
              onChange={(e) => setStage(Number(e.target.value))}
            />
            <small>Drag to watch an app grow</small>
          </label>
        </div>
      </header>

      <section className={s.band}>
        <div className={s.meet}>
          <PatchFace />
          <div>
            <h2>Meet Patch</h2>
            <p>
              Patch writes code very fast, never gets tired and is always sure it is right. It often isn't. Learning to
              work with Patch is learning to work with any AI tool.
            </p>
          </div>
        </div>
        <ol className={s.loop}>
          {LOOP.map((step) => (
            <li key={step.name}>
              <b>{step.name}</b>
              {step.text}
            </li>
          ))}
        </ol>
      </section>

      <section className={s.journey}>
        <h2>From an idea to a link you can send</h2>
        <ol>
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <i>{c.id}</i>
              <b>{c.title}</b>
              <span>{c.reward}</span>
            </li>
          ))}
        </ol>
        <a className={s.primary} href={playHref}>
          Start chapter 1
        </a>
      </section>

      <section className={s.band}>
        <h2>Good to know</h2>
        <dl className={s.facts}>
          <div>
            <dt>Do I need to know how to code?</dt>
            <dd>No. You start with a problem, not with code. From chapter 5 you work in a real project on your own computer.</dd>
          </div>
          <div>
            <dt>Which AI tool do I need?</dt>
            <dd>Any coding assistant works. Nothing here depends on one company.</dd>
          </div>
          <div>
            <dt>What does it cost?</dt>
            <dd>The game is free and needs no account. Your progress stays in your browser.</dd>
          </div>
          <div>
            <dt>Where is the handbook?</dt>
            <dd>
              All 18 lessons are still here. <a href={`${bookBase}/docs/curriculum`}>Read the handbook</a>.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
