import React, {type ReactNode} from 'react';
import s from './game.module.css';

type Mood = 'happy' | 'oops' | 'proud';

/** Patch, the cheerful AI helper who is always sure and often wrong. */
export function PatchFace({mood = 'happy'}: {mood?: Mood}): ReactNode {
  return (
    <svg className={s.patch} viewBox="0 0 96 96" aria-hidden="true">
      <path d="M48 20V9" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48" cy="8" r="5" fill={mood === 'oops' ? '#e5383b' : 'var(--sun)'} />
      <rect x="7" y="42" width="10" height="20" rx="5" fill="#c94f0f" />
      <rect x="79" y="42" width="10" height="20" rx="5" fill="#c94f0f" />
      <path d="M26 20h44q14 0 14 15v33q0 16-16 16H28Q12 84 12 68V35q0-15 14-15Z" fill="#ff6b1a" />
      <path d="M12 62v6q0 16 16 16h40q16 0 16-16v-6q-4 12-18 12H30q-14 0-18-12Z" fill="#dd540c" />
      <path d="M24 26q-5 2-6 9" stroke="#ffb583" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="22" y="36" width="52" height="30" rx="13" fill="#0d2137" />
      {mood === 'oops' ? (
        <g stroke="#9be3ff" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M32 44l7 7m0-7l-7 7M57 44l7 7m0-7l-7 7" />
          <path d="M42 60q6-5 12 0" strokeWidth="3" />
        </g>
      ) : mood === 'proud' ? (
        <g stroke="#9be3ff" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M31 50q5-7 10 0M55 50q5-7 10 0" />
          <path d="M41 57q7 6 14 0" strokeWidth="3" />
        </g>
      ) : (
        <g fill="#9be3ff">
          <circle cx="36" cy="49" r="5" />
          <circle cx="60" cy="49" r="5" />
          <path d="M42 57q6 5 12 0" stroke="#9be3ff" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  );
}

export function PatchSays({children, mood}: {children: ReactNode; mood?: Mood}): ReactNode {
  return (
    <div className={s.says}>
      <PatchFace mood={mood} />
      <p>
        <span className={s.srOnly}>Patch says: </span>
        {children}
      </p>
    </div>
  );
}
