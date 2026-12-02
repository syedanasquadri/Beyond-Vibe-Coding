export const DOCS_STORAGE_KEY = 'bvc_completed_docs_v1';
export const MILESTONES_STORAGE_KEY = 'bvc_checklist_milestones_v1';
export const PROGRESS_EVENT = 'bvc-progress-updated';

function readMap(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeMap(key: string, map: Record<string, boolean>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(map));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // ignore storage errors in restricted environments
  }
}

export function getCompletedDocs(): Record<string, boolean> {
  return readMap(DOCS_STORAGE_KEY);
}

export function setDocCompleted(docId: string, done: boolean): Record<string, boolean> {
  const next = {...readMap(DOCS_STORAGE_KEY), [docId]: done};
  writeMap(DOCS_STORAGE_KEY, next);
  return next;
}

export function getCompletedMilestones(): Record<string, boolean> {
  return readMap(MILESTONES_STORAGE_KEY);
}

export function setMilestoneCompleted(
  milestoneId: string,
  done: boolean,
): Record<string, boolean> {
  const next = {...readMap(MILESTONES_STORAGE_KEY), [milestoneId]: done};
  writeMap(MILESTONES_STORAGE_KEY, next);
  return next;
}

export function clearAllProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(DOCS_STORAGE_KEY);
    localStorage.removeItem(MILESTONES_STORAGE_KEY);
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // ignore storage errors
  }
}

