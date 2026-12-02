import React, {useEffect, useState} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {CheckCircle2, Circle} from 'lucide-react';
import {
  getCompletedDocs,
  PROGRESS_EVENT,
  setDocCompleted,
} from './progressStorage';
import styles from './ReadingProgressBar.module.css';

export default function ReadingProgressBar(): React.ReactElement {
  const {metadata} = useDoc();
  const [scrollPct, setScrollPct] = useState(0);
  const [completed, setCompleted] = useState(false);

  const isLessonOrProject =
    metadata.id.startsWith('curriculum/') ||
    metadata.id.startsWith('practical-projects/');

  useEffect(() => {
    const updateScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) {
        setScrollPct(100);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, {passive: true});
    return () => window.removeEventListener('scroll', updateScroll);
  }, [metadata.id]);

  useEffect(() => {
    const sync = () => {
      const saved = getCompletedDocs();
      setCompleted(Boolean(saved[metadata.id]));
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [metadata.id]);

  const toggleComplete = () => {
    const next = !completed;
    setCompleted(next);
    setDocCompleted(metadata.id, next);
  };

  return (
    <>
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{width: `${scrollPct}%`}} />
      </div>
      {isLessonOrProject && (
        <div className={styles.lessonBar}>
          <span className={styles.lessonMeta}>
            Reading progress: <strong>{Math.round(scrollPct)}%</strong>
          </span>
          <button
            type="button"
            onClick={toggleComplete}
            className={`${styles.completeBtn} ${completed ? styles.completeBtnDone : ''}`}
          >
            {completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            {completed ? 'Completed' : 'Mark as completed'}
          </button>
        </div>
      )}
    </>
  );
}
