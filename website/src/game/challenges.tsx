import React, {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {shuffled} from './logic';
import {PatchSays} from './Patch';
import type {
  Challenge,
  ChoiceChallenge,
  OrderChallenge,
  SortChallenge,
  SpotChallenge,
  TerminalChallenge,
} from './types';
import s from './game.module.css';

interface PlayProps<T> {
  challenge: T;
  onMiss: () => void;
  onSolved: () => void;
}

function Note({good, children}: {good: boolean; children: ReactNode}) {
  return (
    <p className={good ? s.noteGood : s.noteBad}>
      <b>{good ? 'Yes. ' : 'Not quite. '}</b>
      {children}
    </p>
  );
}

function Choice({challenge, onMiss, onSolved}: PlayProps<ChoiceChallenge>) {
  const [tried, setTried] = useState<string[]>([]);
  const options = shuffled(challenge.options, challenge.id);
  const last = options.find((o) => o.text === tried[tried.length - 1]);
  const solved = Boolean(last?.ok);
  return (
    <>
      {challenge.code && <pre className={s.code}>{challenge.code}</pre>}
      <div className={s.options}>
        {options.map((option) => {
          const used = tried.includes(option.text);
          return (
            <button
              key={option.text}
              type="button"
              disabled={solved || used}
              data-state={used ? (option.ok ? 'good' : 'bad') : undefined}
              onClick={() => {
                setTried([...tried, option.text]);
                if (option.ok) onSolved();
                else onMiss();
              }}
            >
              {option.text}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">{last && <Note good={solved}>{last.why}</Note>}</div>
    </>
  );
}

function Sort({challenge, onMiss, onSolved}: PlayProps<SortChallenge>) {
  const [items] = useState(() => shuffled(challenge.items, challenge.id));
  const [at, setAt] = useState(0);
  const [note, setNote] = useState<{good: boolean; why: string; item: string} | null>(null);
  const current = items[at];

  const place = (bucket: number) => {
    if (bucket === current.bucket) {
      setNote({good: true, why: current.why, item: current.text});
      setAt(at + 1);
      if (at + 1 === items.length) onSolved();
    } else {
      setNote({good: false, why: current.why, item: current.text});
      onMiss();
    }
  };

  return (
    <>
      <div className={s.sortCard} aria-live="polite">
        {current ? (
          <>
            <small>
              {at + 1} of {items.length}
            </small>
            <strong key={current.text}>{current.text}</strong>
          </>
        ) : (
          <strong>All sorted</strong>
        )}
      </div>
      {current && (
        <div className={s.bucketButtons}>
          {challenge.buckets.map((name, i) => (
            <button key={name} type="button" onClick={() => place(i)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite">
        {note && (
          <Note good={note.good}>
            {note.good ? `${note.item}: ` : ''}
            {note.why}
          </Note>
        )}
      </div>
      {at > 0 && (
        <div className={s.buckets}>
          {challenge.buckets.map((name, i) => (
            <div key={name}>
              <b>{name}</b>
              <ul>
                {items.slice(0, at).filter((x) => x.bucket === i).map((x) => (
                  <li key={x.text}>{x.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Order({challenge, onMiss, onSolved}: PlayProps<OrderChallenge>) {
  const [pool] = useState(() => {
    const mixed = shuffled(challenge.items, challenge.id);
    // A shuffle can land on the right answer. Rotate it if so.
    return mixed.every((x, i) => x === challenge.items[i]) ? [...mixed.slice(1), mixed[0]] : mixed;
  });
  const [count, setCount] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const solved = count === challenge.items.length;
  return (
    <>
      {count > 0 && (
        <ol className={s.ordered}>
          {challenge.items.slice(0, count).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )}
      {!solved && <p className={s.hint}>{count === 0 ? 'Tap what comes first.' : 'Tap what comes next.'}</p>}
      <div className={s.options}>
        {pool
          .filter((item) => challenge.items.indexOf(item) >= count)
          .map((item) => (
            <button
              key={item}
              type="button"
              data-state={wrong === item ? 'bad' : undefined}
              onClick={() => {
                if (item === challenge.items[count]) {
                  setWrong(null);
                  setCount(count + 1);
                  if (count + 1 === challenge.items.length) onSolved();
                } else {
                  setWrong(item);
                  onMiss();
                }
              }}
            >
              {item}
            </button>
          ))}
      </div>
      <div aria-live="polite">
        {wrong && <Note good={false}>Something has to happen before “{wrong}”.</Note>}
        {solved && <Note good>{challenge.why}</Note>}
      </div>
    </>
  );
}

function Spot({challenge, onMiss, onSolved}: PlayProps<SpotChallenge>) {
  const [tapped, setTapped] = useState<number[]>([]);
  const total = challenge.lines.filter((l) => l.bad).length;
  const found = tapped.filter((i) => challenge.lines[i].bad).length;
  const last = tapped.length ? challenge.lines[tapped[tapped.length - 1]] : null;
  const solved = found === total;
  return (
    <>
      <div className={s.file}>
        <div className={s.fileBar}>
          <span>{challenge.file}</span>
          <span>
            {found} of {total} found
          </span>
        </div>
        <div className={s.fileBody}>
          {challenge.lines.map((line, i) => (
            <button
              key={line.text}
              type="button"
              disabled={solved || tapped.includes(i)}
              data-state={tapped.includes(i) ? (line.bad ? 'found' : 'fine') : undefined}
              data-diff={line.text.startsWith('+ ') ? 'add' : line.text.startsWith('- ') ? 'cut' : undefined}
              onClick={() => {
                setTapped([...tapped, i]);
                if (!line.bad) onMiss();
                else if (found + 1 === total) onSolved();
              }}
            >
              {line.text}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {last && <Note good={Boolean(last.bad)}>{last.bad ?? 'That line is fine. Keep looking.'}</Note>}
        {solved && <p className={s.why}>{challenge.why}</p>}
      </div>
    </>
  );
}

function Terminal({challenge, onMiss, onSolved}: PlayProps<TerminalChallenge>) {
  const [at, setAt] = useState(0);
  const [value, setValue] = useState('');
  const [log, setLog] = useState<Array<{command: string; output: string}>>([]);
  const [misses, setMisses] = useState(0);
  const step = challenge.steps[at];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const command = value.trim().replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    if (!command) return;
    if (step.accept.test(command)) {
      setLog([...log, {command, output: step.output}]);
      setValue('');
      setMisses(0);
      setAt(at + 1);
      if (at + 1 === challenge.steps.length) onSolved();
    } else {
      setMisses(misses + 1);
      onMiss();
    }
  };

  return (
    <>
      {step && (
        <p className={s.hint}>
          Step {at + 1} of {challenge.steps.length}: <b>{step.goal}</b>
        </p>
      )}
      <div className={s.terminal}>
        {log.map((entry) => (
          <div key={entry.command}>
            <div>$ {entry.command}</div>
            {entry.output && <pre>{entry.output}</pre>}
          </div>
        ))}
        {step && (
          <form onSubmit={submit}>
            <label htmlFor={`${challenge.id}-command`}>$</label>
            <input
              id={`${challenge.id}-command`}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label={step.goal}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Type the command"
            />
            <button type="submit">Run</button>
          </form>
        )}
      </div>
      <div aria-live="polite">
        {misses > 0 && step && (
          <Note good={false}>
            Try <code>{step.answer}</code>
          </Note>
        )}
        {!step && <Note good>{challenge.why}</Note>}
      </div>
    </>
  );
}

interface Props {
  challenge: Challenge;
  onMiss: () => void;
  onNext: () => void;
  onWake?: () => void;
  nextLabel?: string;
}

export default function ChallengeView({challenge, onMiss, onNext, onWake, nextLabel = 'Continue'}: Props): ReactNode {
  const [solved, setSolved] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const play = {
    onMiss,
    onSolved: () => {
      setSolved(true);
      onWake?.();
    },
  };

  useEffect(() => {
    if (solved) next.current?.focus({preventScroll: true});
  }, [solved]);

  return (
    <section className={s.challenge}>
      {challenge.says && <PatchSays mood={solved ? 'proud' : 'happy'}>{challenge.says}</PatchSays>}
      <h3>{challenge.prompt}</h3>
      {challenge.kind === 'choice' && <Choice challenge={challenge} {...play} />}
      {challenge.kind === 'sort' && <Sort challenge={challenge} {...play} />}
      {challenge.kind === 'order' && <Order challenge={challenge} {...play} />}
      {challenge.kind === 'spot' && <Spot challenge={challenge} {...play} />}
      {challenge.kind === 'terminal' && <Terminal challenge={challenge} {...play} />}
      {solved && (
        <button ref={next} type="button" className={s.primary} onClick={onNext}>
          {nextLabel}
        </button>
      )}
    </section>
  );
}
