import React, {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {CHAPTERS, warmUps} from './content/chapters';
import {PROJECTS, projectById} from './content/projects';
import ChallengeView from './challenges';
import {CHAPTER_COUNT, dayKey, doneCount, hash, isUnlocked, levelName, starsFor, streak} from './logic';
import MissionForm from './MissionForm';
import {PatchSays} from './Patch';
import Phone from './Phone';
import type {Chapter, ChapterProgress, Progress} from './types';
import {useProgress, type Update} from './useProgress';
import s from './game.module.css';

const NEW_CHAPTER: ChapterProgress = {step: 0, mistakes: 0, stars: 0, done: false};
const STAGES = [
  {name: 'Plan', text: 'Know what to build'},
  {name: 'Build', text: 'Make it with AI'},
  {name: 'Ship', text: 'Give it to people'},
] as const;

function go(view: string): void {
  window.location.hash = view;
}

function useView(): string {
  const read = () => window.location.hash.slice(1);
  const [view, setView] = useState(read);
  useEffect(() => {
    const onChange = () => setView(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return view;
}

function Stars({count}: {count: number}) {
  return (
    <span className={s.stars} role="img" aria-label={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 24 24" data-on={n <= count} aria-hidden="true">
          <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

function CopyButton({text, label}: {text: string; label: string}) {
  const [state, setState] = useState(label);
  return (
    <button
      type="button"
      className={s.quiet}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState('Copied');
        } catch {
          setState('Select the text and copy it');
        }
        window.setTimeout(() => setState(label), 2000);
      }}
    >
      {state}
    </button>
  );
}

function StartScreen({update}: {update: Update}) {
  const [picked, setPicked] = useState(PROJECTS[0].id);
  const project = projectById(picked);
  return (
    <div className={s.split}>
      <main className={s.work}>
        <h1 tabIndex={-1}>What will you build?</h1>
        <p className={s.lead}>You take one app from idea to live. You can change your mind later.</p>
        <div className={s.projects} role="radiogroup" aria-label="Choose a project">
          {PROJECTS.map((p) => (
            <label key={p.id}>
              <input type="radio" name="project" checked={picked === p.id} onChange={() => setPicked(p.id)} />
              <span>
                <small>{p.label}</small>
                <b>{p.name}</b>
                {p.pitch}
              </span>
            </label>
          ))}
        </div>
        <button
          type="button"
          className={s.primary}
          onClick={() => {
            update((p) => ({...p, project: picked}));
            go('chapter-1');
          }}
        >
          Start chapter 1
        </button>
      </main>
      <aside className={s.sky}>
        <Phone
          stage={picked === 'own' ? 0 : 1}
          answers={picked === 'own' ? {} : project.seed}
          items={project.items}
        />
      </aside>
    </div>
  );
}

function WarmUp({progress, update, touch}: {progress: Progress; update: Update; touch: () => void}) {
  const today = dayKey(new Date());
  const [open, setOpen] = useState(false);
  const done = Object.keys(progress.chapters).map(Number).filter((id) => progress.chapters[id].done);
  const pool = warmUps(done);
  if (pool.length === 0) return null;
  if (progress.daily === today) return <p className={s.warmDone}>Today's warm-up is done. See you tomorrow.</p>;
  if (!open) {
    return (
      <button type="button" className={s.warm} onClick={() => setOpen(true)}>
        <b>Today's warm-up</b>
        One quick question from a chapter you finished. It keeps your streak alive.
      </button>
    );
  }
  return (
    <ChallengeView
      challenge={pool[hash(today) % pool.length]}
      onMiss={() => undefined}
      nextLabel="Done for today"
      onWake={touch}
      onNext={() => update((p) => ({...p, daily: today}))}
    />
  );
}

function Settings({progress, update, reset, saved}: {progress: Progress; update: Update; reset: () => void; saved: boolean}) {
  const [sure, setSure] = useState(false);
  return (
    <details className={s.settings}>
      <summary>Settings</summary>
      <p>
        {saved
          ? 'Your progress is saved in this browser only. It will not appear on your other devices.'
          : 'This browser is blocking storage, so your progress will be lost when you close the page.'}
      </p>
      <label>
        <input type="checkbox" checked={progress.explore} onChange={(e) => update((p) => ({...p, explore: e.target.checked}))} />
        Unlock every chapter and step, to look around
      </label>
      <button type="button" className={s.quiet} onClick={() => update((p) => ({...p, project: null}))}>
        Change project
      </button>
      <button
        type="button"
        className={s.quiet}
        onClick={() => {
          if (!sure) {
            setSure(true);
            return;
          }
          reset();
          setSure(false);
        }}
      >
        {sure ? 'Tap again to delete all progress' : 'Start over'}
      </button>
    </details>
  );
}

interface GameState {
  progress: Progress;
  update: Update;
  touch: () => void;
  reset: () => void;
  saved: boolean;
}

function MapScreen({progress, update, touch, reset, saved}: GameState) {
  const done = doneCount(progress);
  const project = projectById(progress.project);
  const days = streak(progress.days, new Date());
  const next = CHAPTERS.find((c) => !progress.chapters[c.id]?.done);
  const started = next && (progress.chapters[next.id]?.step ?? 0) > 0;
  return (
    <div className={s.split}>
      <main className={s.work}>
        <h1 tabIndex={-1}>{progress.answers.appName?.trim() || project.name}</h1>
        <dl className={s.stats}>
          <div>
            <dt>Level</dt>
            <dd>{levelName(done)}</dd>
          </div>
          <div>
            <dt>Streak</dt>
            <dd>
              {days} {days === 1 ? 'day' : 'days'}
            </dd>
          </div>
          <div>
            <dt>Chapters</dt>
            <dd>
              {done} of {CHAPTER_COUNT}
            </dd>
          </div>
        </dl>
        {next ? (
          <button type="button" className={s.primary} onClick={() => go(`chapter-${next.id}`)}>
            {started ? 'Continue' : 'Start'} chapter {next.id}
          </button>
        ) : (
          <button type="button" className={s.primary} onClick={() => go('files')}>
            You shipped it. See everything you made
          </button>
        )}
        <WarmUp progress={progress} update={update} touch={touch} />
        {STAGES.map((stage) => (
          <section key={stage.name} className={s.stage}>
            <h2>
              {stage.name} <small>{stage.text}</small>
            </h2>
            <ol>
              {CHAPTERS.filter((c) => c.stage === stage.name).map((c) => {
                const state = progress.chapters[c.id];
                const open = isUnlocked(progress, c.id);
                return (
                  <li key={c.id} data-state={state?.done ? 'done' : open ? 'open' : 'locked'}>
                    <button type="button" disabled={!open} onClick={() => go(`chapter-${c.id}`)}>
                      <i>{c.id}</i>
                      <span>
                        <b>{c.title}</b>
                        {open ? c.promise : `Finish chapter ${c.id - 1} to open this`}
                      </span>
                      {state?.done && <Stars count={state.stars} />}
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
        <div className={s.row}>
          <button type="button" className={s.quiet} onClick={() => go('files')}>
            My project files
          </button>
        </div>
        <p className={s.small}>Miss a day? One rest day a week never breaks your streak.</p>
        <Settings progress={progress} update={update} reset={reset} saved={saved} />
      </main>
      <aside className={s.sky}>
        <Phone stage={done} answers={progress.answers} items={project.items} />
      </aside>
    </div>
  );
}

function FilesScreen({progress, bookBase}: {progress: Progress; bookBase: string}) {
  const ready = CHAPTERS.filter((c) => c.mission.fields.every((f) => !f.check(progress.answers[f.id] ?? '', progress.answers)));
  const all = ready.map((c) => `<!-- ${c.mission.file} -->\n${c.mission.toMarkdown(progress.answers)}`).join('\n');
  return (
    <main className={s.files}>
      <button type="button" className={s.back} onClick={() => go('map')}>
        Back to the map
      </button>
      <h1 tabIndex={-1}>Your project files</h1>
      <p className={s.lead}>
        {ready.length
          ? 'Put these in your project. Your AI tool can read them, so you never have to explain your app twice.'
          : 'Each mission you finish writes one file for your project. The first one comes from chapter 1.'}
      </p>
      {ready.length > 1 && <CopyButton text={all} label="Copy all files" />}
      {ready.map((c) => {
        const text = c.mission.toMarkdown(progress.answers);
        return (
          <section key={c.id}>
            <div className={s.fileBar}>
              <span>{c.mission.file}</span>
              <CopyButton text={text} label="Copy" />
            </div>
            <pre>{text}</pre>
          </section>
        );
      })}
      <p>
        Want to go deeper? <a href={`${bookBase}/docs/curriculum`}>Read the full handbook</a>.
      </p>
    </main>
  );
}

const STEP_NAMES = ['Learn', 'Practise', 'Build', 'Boss'];

function Boss({chapter, broken, onMiss, onWin, setBroken}: {chapter: Chapter; broken: string | null; onMiss: () => void; onWin: () => void; setBroken: (message: string | null) => void}) {
  const [round, setRound] = useState(0);
  const [trust, setTrust] = useState(3);
  const [attempt, setAttempt] = useState(0);
  const challenge = chapter.boss[round];

  if (trust === 0) {
    return (
      <section className={s.challenge}>
        <PatchSays mood="oops">Oops. Maybe I was a little too confident.</PatchSays>
        <h3>Your users lost trust in the app</h3>
        <p>It happens to every builder. You know the answers better now.</p>
        <button
          type="button"
          className={s.primary}
          onClick={() => {
            setRound(0);
            setTrust(3);
            setAttempt(attempt + 1);
            setBroken(null);
          }}
        >
          Try again
        </button>
      </section>
    );
  }

  return (
    <>
      <p className={s.trust}>
        <span>
          Round {round + 1} of {chapter.boss.length}
        </span>
        <span role="img" aria-label={`User trust: ${trust} of 3`}>
          User trust
          {[1, 2, 3].map((n) => (
            <i key={n} data-on={n <= trust} />
          ))}
        </span>
      </p>
      {broken && <p className={s.crashLine}>{broken}</p>}
      <ChallengeView
        key={`${attempt}-${challenge.id}`}
        challenge={challenge}
        onMiss={() => {
          onMiss();
          setTrust((t) => t - 1);
          setBroken(challenge.crash ?? 'Something broke.');
        }}
        onWake={() => setBroken(null)}
        nextLabel={round + 1 === chapter.boss.length ? 'Finish the chapter' : 'Next round'}
        onNext={() => (round + 1 === chapter.boss.length ? onWin() : setRound(round + 1))}
      />
    </>
  );
}

function Finished({chapter, progress}: {chapter: Chapter; progress: Progress}) {
  const done = doneCount(progress);
  const levelUp = levelName(done) !== levelName(done - 1);
  const text = chapter.mission.toMarkdown(progress.answers);
  const complete = chapter.mission.fields.every((f) => !f.check(progress.answers[f.id] ?? '', progress.answers));
  return (
    <section className={s.finished}>
      <div className={s.confetti} aria-hidden="true">
        {Array.from({length: 18}, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <Stars count={progress.chapters[chapter.id]?.stars ?? 1} />
      <h1 tabIndex={-1}>{chapter.id === CHAPTER_COUNT ? 'You shipped it' : `Chapter ${chapter.id} complete`}</h1>
      <p className={s.lead}>
        {chapter.reward} {levelUp && `You are now a ${levelName(done)}.`}
      </p>
      {chapter.id === CHAPTER_COUNT && <p>You started with a problem. Now other people can open your answer to it.</p>}
      {complete && (
        <details open>
          <summary>
            You wrote <code>{chapter.mission.file}</code>
          </summary>
          <pre>{text}</pre>
          <CopyButton text={text} label="Copy for my project" />
        </details>
      )}
      <div className={s.row}>
        {chapter.id < CHAPTER_COUNT && (
          <button type="button" className={s.primary} onClick={() => go(`chapter-${chapter.id + 1}`)}>
            Next: {CHAPTERS[chapter.id].title}
          </button>
        )}
        <button type="button" className={chapter.id < CHAPTER_COUNT ? s.quiet : s.primary} onClick={() => go('map')}>
          See the map
        </button>
      </div>
    </section>
  );
}

function ChapterScreen({chapter, progress, update, touch, bookBase}: GameState & {chapter: Chapter; bookBase: string}) {
  const saved = progress.chapters[chapter.id] ?? NEW_CHAPTER;
  const learnCount = chapter.learn.length;
  const bossStep = learnCount + 2;
  // A finished chapter opens from the start, so it can be played again.
  const [step, setStep] = useState(saved.done ? 0 : Math.min(saved.step, bossStep));
  const [finished, setFinished] = useState(false);
  const [broken, setBroken] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const furthest = saved.done || progress.explore ? bossStep : Math.max(saved.step, step);
  const project = projectById(progress.project);

  const patch = useCallback(
    (change: (c: ChapterProgress) => ChapterProgress) =>
      update((p) => ({...p, chapters: {...p.chapters, [chapter.id]: change(p.chapters[chapter.id] ?? NEW_CHAPTER)}})),
    [chapter.id, update],
  );

  const show = (next: number) => {
    setStep(next);
    setBroken(null);
  };
  const advance = () => {
    touch();
    patch((c) => ({...c, step: Math.max(c.step, step + 1)}));
    show(step + 1);
  };
  const miss = () => patch((c) => (c.done ? c : {...c, mistakes: c.mistakes + 1}));
  const win = () => {
    touch();
    patch((c) => ({...c, done: true, step: bossStep, stars: Math.max(c.stars, starsFor(c.mistakes))}));
    setFinished(true);
  };

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const heading = top.current?.querySelector<HTMLElement>('h1, h2');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({preventScroll: true});
    top.current?.scrollIntoView({block: 'start'});
  }, [step, finished]);

  const groups = [0, learnCount, learnCount + 1, bossStep];
  const group = step < learnCount ? 0 : step - learnCount + 1;
  const card = chapter.learn[step];
  const stage = finished || step > learnCount ? chapter.id : chapter.id - 1;

  return (
    <div className={s.split} ref={top}>
      <main className={s.work}>
        <button type="button" className={s.back} onClick={() => go('map')}>
          Back to the map
        </button>
        {finished ? (
          <Finished chapter={chapter} progress={progress} />
        ) : (
          <>
            <p className={s.chapterName}>
              Chapter {chapter.id}: {chapter.title}
            </p>
            <ol className={s.steps}>
              {STEP_NAMES.map((name, i) => (
                <li key={name}>
                  <button type="button" disabled={groups[i] > furthest} aria-current={i === group ? 'step' : undefined} data-done={i < group} onClick={() => show(groups[i])}>
                    {name}
                    {i === 0 && group === 0 ? ` ${step + 1}/${learnCount}` : ''}
                  </button>
                </li>
              ))}
            </ol>
            {card && (
              <div key={step}>
                <h2>{card.title}</h2>
                {card.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <ChallengeView challenge={card.challenge} onMiss={miss} onNext={advance} />
              </div>
            )}
            {step === learnCount && (
              <div key="practise">
                <h2>Practise with Patch</h2>
                <ChallengeView challenge={chapter.practise} onMiss={miss} onNext={advance} nextLabel="Now do it for my app" />
              </div>
            )}
            {step === learnCount + 1 && (
              <div key="build">
                <h2>Your turn</h2>
                <p>{chapter.mission.intro}</p>
                <MissionForm
                  chapterId={chapter.id}
                  mission={chapter.mission}
                  answers={progress.answers}
                  ticks={progress.ticks}
                  seed={project.seed}
                  onAnswer={(id, value) => update((p) => ({...p, answers: {...p.answers, [id]: value}}))}
                  onTick={(id, on) => update((p) => ({...p, ticks: {...p.ticks, [id]: on}}))}
                  onDone={advance}
                />
              </div>
            )}
            {step === bossStep && (
              <div key="boss">
                <h2>Boss round: stop Patch</h2>
                <Boss chapter={chapter} broken={broken} onMiss={miss} onWin={win} setBroken={setBroken} />
              </div>
            )}
            <p className={s.small}>
              From the handbook:{' '}
              {chapter.lessons.map((lesson, i) => (
                <React.Fragment key={lesson.path}>
                  {i > 0 && ', '}
                  <a href={`${bookBase}${lesson.path}`} target="_blank" rel="noreferrer">
                    {lesson.title}
                  </a>
                </React.Fragment>
              ))}
            </p>
          </>
        )}
      </main>
      <aside className={s.sky} data-compact={!finished && step <= learnCount}>
        <Phone stage={stage} answers={progress.answers} items={project.items} broken={broken} />
      </aside>
    </div>
  );
}

/** The whole game. `bookBase` is where the handbook pages live. */
export default function Game({bookBase}: {bookBase: string}): ReactNode {
  const state = useProgress();
  const view = useView();
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    root.current?.querySelector<HTMLElement>('h1')?.focus({preventScroll: true});
  }, [view]);

  const id = Number(/^chapter-([1-9])$/.exec(view)?.[1]);
  const chapter = CHAPTERS.find((c) => c.id === id);
  let screen: ReactNode;
  if (!state.progress.project) screen = <StartScreen update={state.update} />;
  else if (view === 'files') screen = <FilesScreen progress={state.progress} bookBase={bookBase} />;
  else if (chapter && isUnlocked(state.progress, chapter.id)) {
    screen = <ChapterScreen key={chapter.id} chapter={chapter} bookBase={bookBase} {...state} />;
  } else screen = <MapScreen {...state} />;

  return (
    <div className={s.root} ref={root}>
      {screen}
    </div>
  );
}
