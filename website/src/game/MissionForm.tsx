import React, {useState, type ReactNode} from 'react';
import {parseRepo} from './logic';
import type {Answers, Field, Mission} from './types';
import s from './game.module.css';

const SWATCH_NAMES: Record<string, string> = {
  '#ff6b1a': 'Orange',
  '#e5383b': 'Red',
  '#1769e0': 'Blue',
  '#0b8457': 'Green',
  '#b5179e': 'Magenta',
  '#1c2733': 'Charcoal',
};

/** Asks GitHub's public API. Any failure is a shrug, never a blocker. */
function RepoCheck({value}: {value: string}) {
  const [result, setResult] = useState<string | null>(null);
  const repo = parseRepo(value);

  const check = async () => {
    if (!repo) return;
    setResult('Looking...');
    try {
      const response = await fetch(`https://api.github.com/repos/${repo.owner}/${repo.repo}`);
      if (!response.ok) throw new Error(String(response.status));
      const data: {pushed_at: string} = await response.json();
      const pushed = new Date(data.pushed_at).toLocaleDateString(undefined, {day: 'numeric', month: 'long', year: 'numeric'});
      setResult(`Found it on GitHub. Last push: ${pushed}.`);
    } catch {
      setResult('Couldn\'t see it. That is normal for a private project. If it is public, check the link.');
    }
  };

  return (
    <div className={s.repoCheck}>
      <button type="button" className={s.quiet} disabled={!repo} onClick={check}>
        Check it on GitHub
      </button>
      <span aria-live="polite">{result}</span>
    </div>
  );
}

function Input({field, value, error, onChange}: {field: Field; value: string; error: string | null; onChange: (value: string) => void}) {
  const id = `field-${field.id}`;
  const describedBy = [field.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = {id, value, placeholder: field.placeholder, 'aria-describedby': describedBy, 'aria-invalid': Boolean(error)};

  if (field.type === 'pick' || field.type === 'swatch') {
    return (
      <div className={field.type === 'pick' ? s.picks : s.swatches} role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={describedBy}>
        {field.options?.map((option) => (
          <label key={option} style={field.type === 'swatch' ? {background: option} : undefined}>
            <input type="radio" name={id} value={option} checked={value === option} onChange={() => onChange(option)} />
            <span>{field.type === 'swatch' ? SWATCH_NAMES[option] : option}</span>
          </label>
        ))}
      </div>
    );
  }
  if (field.type === 'lines' || field.type === 'area') {
    return <textarea {...common} rows={field.type === 'lines' ? 5 : 3} onChange={(e) => onChange(e.target.value)} />;
  }
  return <input {...common} type="text" inputMode={field.type === 'text' ? undefined : 'url'} onChange={(e) => onChange(e.target.value)} />;
}

interface Props {
  chapterId: number;
  mission: Mission;
  answers: Answers;
  ticks: Record<string, boolean>;
  seed: Answers;
  onAnswer: (id: string, value: string) => void;
  onTick: (id: string, done: boolean) => void;
  onDone: () => void;
}

export default function MissionForm({chapterId, mission, answers, ticks, seed, onAnswer, onTick, onDone}: Props): ReactNode {
  const [showErrors, setShowErrors] = useState(false);
  const todo = mission.todo ?? [];
  const errors = Object.fromEntries(mission.fields.map((f) => [f.id, f.check(answers[f.id] ?? '', answers)]));
  const tickId = (i: number) => `${chapterId}-${i}`;
  const unticked = todo.filter((_, i) => !ticks[tickId(i)]).length;
  const problems = Object.values(errors).filter(Boolean).length;
  const examples = mission.fields.filter((f) => seed[f.id] && !answers[f.id]);

  const submit = () => {
    if (!problems && !unticked) {
      onDone();
      return;
    }
    setShowErrors(true);
    const first = mission.fields.find((f) => errors[f.id]);
    const target = first ? `field-${first.id}` : `todo-${todo.findIndex((_, i) => !ticks[tickId(i)])}`;
    const element = document.getElementById(target) ?? document.querySelector<HTMLElement>(`[name="${target}"]`);
    element?.focus();
  };

  return (
    <form
      className={s.mission}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {examples.length > 0 && (
        <button type="button" className={s.quiet} onClick={() => examples.forEach((f) => onAnswer(f.id, seed[f.id]))}>
          Fill the empty boxes with an example
        </button>
      )}
      {mission.fields.map((field) => {
        const value = answers[field.id] ?? '';
        const error = showErrors ? errors[field.id] : null;
        const grouped = field.type === 'pick' || field.type === 'swatch';
        return (
          <div key={field.id} className={s.field}>
            {grouped ? (
              <b id={`field-${field.id}-label`}>{field.label}</b>
            ) : (
              <label htmlFor={`field-${field.id}`}>{field.label}</label>
            )}
            {field.help && <small id={`field-${field.id}-help`}>{field.help}</small>}
            <Input field={field} value={value} error={error} onChange={(next) => onAnswer(field.id, next)} />
            {field.type === 'repo' && <RepoCheck value={value} />}
            {error && (
              <p id={`field-${field.id}-error`} className={s.fieldError}>
                {error}
              </p>
            )}
          </div>
        );
      })}
      {todo.length > 0 && (
        <fieldset className={s.todo}>
          <legend>Do these for real</legend>
          <small>Nobody checks this but you. Your place is saved, so take the time you need.</small>
          {todo.map((item, i) => (
            <label key={item} htmlFor={`todo-${i}`}>
              <input id={`todo-${i}`} type="checkbox" checked={Boolean(ticks[tickId(i)])} onChange={(e) => onTick(tickId(i), e.target.checked)} />
              {item}
            </label>
          ))}
        </fieldset>
      )}
      <div aria-live="polite">
        {showErrors && problems + unticked > 0 && (
          <p className={s.noteBad}>
            {problems > 0 ? `${problems} ${problems === 1 ? 'answer needs' : 'answers need'} a little more. ` : ''}
            {unticked > 0 ? `${unticked} ${unticked === 1 ? 'task is' : 'tasks are'} still open.` : ''}
          </p>
        )}
      </div>
      <button type="submit" className={s.primary}>
        Save and face Patch
      </button>
    </form>
  );
}
