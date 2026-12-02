import React, {useEffect, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {RotateCcw} from 'lucide-react';
import {
  clearAllProgress,
  getCompletedDocs,
  getCompletedMilestones,
  PROGRESS_EVENT,
  setDocCompleted,
  setMilestoneCompleted,
} from './progressStorage';
import styles from './InteractiveChecklist.module.css';

interface ChecklistItem {
  id: string;
  label: string;
  docId?: string;
  to?: string;
  linkLabel?: string;
}

interface ChecklistSection {
  title: string;
  items: ChecklistItem[];
}

const SECTIONS: ChecklistSection[] = [
  {
    title: 'Before You Begin',
    items: [
      {
        id: 'pre-read-start',
        label: 'Read the Handbook Overview and Start Here orientation',
        docId: 'START-HERE',
        to: '/docs/START-HERE',
        linkLabel: 'Open Start Here →',
      },
      {
        id: 'pre-read-agents',
        label: 'Read Choosing & Using AI Coding Agents and pick your starting setup',
        docId: 'AI-CODING-AGENTS',
        to: '/docs/AI-CODING-AGENTS',
        linkLabel: 'Open Guide →',
      },
      {
        id: 'pre-pick-idea',
        label: 'Pick a small real-world project idea (or choose one from Practical Projects)',
        to: '/docs/practical-projects',
        linkLabel: 'View Projects →',
      },
    ],
  },
  {
    title: 'Phase 1: Idea and Product Thinking',
    items: [
      {
        id: 'p1-1',
        label: 'Completed Lesson 1.1: Identifying Problems, Users, and Problem Statements',
        docId: 'curriculum/idea-and-product-thinking/problem-and-users',
        to: '/docs/curriculum/idea-and-product-thinking/problem-and-users',
        linkLabel: 'Lesson 1.1 →',
      },
      {
        id: 'p1-problem-stmt',
        label: 'Written a clear problem statement and target user summary',
      },
      {
        id: 'p1-2',
        label: 'Completed Lesson 1.2: Brainstorming Solutions, Challenging AI, and Defining the MVP',
        docId: 'curriculum/idea-and-product-thinking/brainstorming-and-mvp',
        to: '/docs/curriculum/idea-and-product-thinking/brainstorming-and-mvp',
        linkLabel: 'Lesson 1.2 →',
      },
      {
        id: 'p1-mvp-scope',
        label: 'Separated "Must-Have for MVP" from "Later / Out of Scope"',
      },
    ],
  },
  {
    title: 'Phase 2: Requirements and Planning',
    items: [
      {
        id: 'p2-1',
        label: 'Completed Lesson 2.1: Requirements, User Stories, and Acceptance Criteria',
        docId: 'curriculum/requirements-and-planning/requirements-and-user-stories',
        to: '/docs/curriculum/requirements-and-planning/requirements-and-user-stories',
        linkLabel: 'Lesson 2.1 →',
      },
      {
        id: 'p2-prd',
        label: 'Created a filled-in PRD using the PRD Template',
        to: '/docs/templates/prd-template',
        linkLabel: 'PRD Template →',
      },
      {
        id: 'p2-2',
        label: 'Completed Lesson 2.2: Development Plan and Task Breakdown',
        docId: 'curriculum/requirements-and-planning/development-plan-and-task-breakdown',
        to: '/docs/curriculum/requirements-and-planning/development-plan-and-task-breakdown',
        linkLabel: 'Lesson 2.2 →',
      },
      {
        id: 'p2-tasks',
        label: 'Broken the MVP into small, sequential, testable tasks',
      },
    ],
  },
  {
    title: 'Phase 3: UI/UX and Design',
    items: [
      {
        id: 'p3-1',
        label: 'Completed Lesson 3.1: User Journeys, Screen Inventory, and Wireframes',
        docId: 'curriculum/ui-ux-and-design/user-journeys-and-wireframes',
        to: '/docs/curriculum/ui-ux-and-design/user-journeys-and-wireframes',
        linkLabel: 'Lesson 3.1 →',
      },
      {
        id: 'p3-wireframes',
        label: 'Sketched rough wireframes for every MVP screen',
      },
      {
        id: 'p3-2',
        label: 'Completed Lesson 3.2: Design Direction, AI Design Tools, and Avoiding Generic UI',
        docId: 'curriculum/ui-ux-and-design/design-direction-and-ai-design',
        to: '/docs/curriculum/ui-ux-and-design/design-direction-and-ai-design',
        linkLabel: 'Lesson 3.2 →',
      },
      {
        id: 'p3-direction',
        label: 'Defined a clear visual direction and avoided generic AI dashboard clutter',
      },
    ],
  },
  {
    title: 'Phase 4: System Design and Architecture',
    items: [
      {
        id: 'p4-1',
        label: 'Completed Lesson 4.1: How Apps Work and Selecting a Tech Stack',
        docId: 'curriculum/system-design-and-architecture/how-apps-work-and-tech-stack',
        to: '/docs/curriculum/system-design-and-architecture/how-apps-work-and-tech-stack',
        linkLabel: 'Lesson 4.1 →',
      },
      {
        id: 'p4-2',
        label: 'Completed Lesson 4.2: Project Structure, Auth Basics, and Technical Decisions',
        docId: 'curriculum/system-design-and-architecture/project-structure-auth-and-adrs',
        to: '/docs/curriculum/system-design-and-architecture/project-structure-auth-and-adrs',
        linkLabel: 'Lesson 4.2 →',
      },
      {
        id: 'p4-arch',
        label: 'Written an initial Architecture Doc using the Architecture Doc Template',
        to: '/docs/templates/architecture-doc-template',
        linkLabel: 'Arch Template →',
      },
    ],
  },
  {
    title: 'Phase 5: Project Setup',
    items: [
      {
        id: 'p5-1',
        label: 'Completed Lesson 5.1: Dev Environment, Terminal, Packages, and Env Variables',
        docId: 'curriculum/project-setup/dev-environment-terminal-and-packages',
        to: '/docs/curriculum/project-setup/dev-environment-terminal-and-packages',
        linkLabel: 'Lesson 5.1 →',
      },
      {
        id: 'p5-2',
        label: 'Completed Lesson 5.2: Git, GitHub, and Creating Your Project',
        docId: 'curriculum/project-setup/git-github-and-creating-the-project',
        to: '/docs/curriculum/project-setup/git-github-and-creating-the-project',
        linkLabel: 'Lesson 5.2 →',
      },
      {
        id: 'p5-3',
        label: 'Completed Lesson 5.3: Setting Up Your Database',
        docId: 'curriculum/project-setup/setting-up-your-database',
        to: '/docs/curriculum/project-setup/setting-up-your-database',
        linkLabel: 'Lesson 5.3 →',
      },
      {
        id: 'p5-verify',
        label: 'Verified .gitignore blocks .env and *.db, database tables exist, and starter app runs locally',
      },
    ],
  },
  {
    title: 'Phase 6: AI-Assisted Implementation',
    items: [
      {
        id: 'p6-1',
        label: 'Completed Lesson 6.1: Communicating with Coding Agents — Inspect, Plan, and Scope',
        docId: 'curriculum/ai-assisted-implementation/inspect-plan-and-scope',
        to: '/docs/curriculum/ai-assisted-implementation/inspect-plan-and-scope',
        linkLabel: 'Lesson 6.1 →',
      },
      {
        id: 'p6-2',
        label: 'Completed Lesson 6.2: Building One Feature at a Time and Reviewing Code',
        docId: 'curriculum/ai-assisted-implementation/vertical-slices-and-code-review',
        to: '/docs/curriculum/ai-assisted-implementation/vertical-slices-and-code-review',
        linkLabel: 'Lesson 6.2 →',
      },
      {
        id: 'p6-slice',
        label: 'Implemented at least one complete feature (backend -> frontend -> test) and reviewed every changed line',
      },
    ],
  },
  {
    title: 'Phase 7: Debugging and Quality',
    items: [
      {
        id: 'p7-1',
        label: 'Completed Lesson 7.1: Errors, Logs, Reproduction, and Root-Cause Debugging',
        docId: 'curriculum/debugging-and-quality/errors-logs-and-root-cause-debugging',
        to: '/docs/curriculum/debugging-and-quality/errors-logs-and-root-cause-debugging',
        linkLabel: 'Lesson 7.1 →',
      },
      {
        id: 'p7-2',
        label: 'Completed Lesson 7.2: Code Reviews, Testing, and Security Basics',
        docId: 'curriculum/debugging-and-quality/testing-code-review-and-security-basics',
        to: '/docs/curriculum/debugging-and-quality/testing-code-review-and-security-basics',
        linkLabel: 'Lesson 7.2 →',
      },
      {
        id: 'p7-testplan',
        label: 'Created and executed a test plan using the Test Plan Template',
        to: '/docs/templates/test-plan-template',
        linkLabel: 'Test Template →',
      },
    ],
  },
  {
    title: 'Phase 8: Git and Collaboration',
    items: [
      {
        id: 'p8-1',
        label: 'Completed Lesson 8.1: Branches, Meaningful Commits, and Pull Requests',
        docId: 'curriculum/git-and-collaboration/branches-commits-and-pull-requests',
        to: '/docs/curriculum/git-and-collaboration/branches-commits-and-pull-requests',
        linkLabel: 'Lesson 8.1 →',
      },
      {
        id: 'p8-pr',
        label: 'Created a feature branch, made clean commits, and opened and reviewed a Pull Request',
      },
    ],
  },
  {
    title: 'Phase 9: Deployment',
    items: [
      {
        id: 'p9-1',
        label: 'Completed Lesson 9.1: Production Environments, Databases, and Deploying',
        docId: 'curriculum/deployment/production-environments-and-deploying',
        to: '/docs/curriculum/deployment/production-environments-and-deploying',
        linkLabel: 'Lesson 9.1 →',
      },
      {
        id: 'p9-2',
        label: 'Completed Lesson 9.2: Verifying Deployed Applications and Basic Maintenance',
        docId: 'curriculum/deployment/verifying-and-maintaining-live-apps',
        to: '/docs/curriculum/deployment/verifying-and-maintaining-live-apps',
        linkLabel: 'Lesson 9.2 →',
      },
      {
        id: 'p9-smoke',
        label: 'Verified your deployed application live with a full smoke test',
      },
    ],
  },
  {
    title: 'Practical Projects',
    items: [
      {
        id: 'proj-1',
        label: 'Walked through Project 1: Daily Focus & Habit Tracker',
        docId: 'practical-projects/habit-and-focus-tracker',
        to: '/docs/practical-projects/habit-and-focus-tracker',
        linkLabel: 'Project 1 →',
      },
      {
        id: 'proj-2',
        label: 'Walked through Project 2: Personal Bookmark & Reading Vault',
        docId: 'practical-projects/bookmark-and-reading-vault',
        to: '/docs/practical-projects/bookmark-and-reading-vault',
        linkLabel: 'Project 2 →',
      },
      {
        id: 'proj-3',
        label: 'Walked through Project 3: RoomPulse — Real-Time Group Chat',
        docId: 'practical-projects/realtime-group-chat',
        to: '/docs/practical-projects/realtime-group-chat',
        linkLabel: 'Project 3 →',
      },
      {
        id: 'proj-own',
        label: 'Built and deployed your own original MVP using the 9-phase workflow!',
      },
    ],
  },
];

type FilterMode = 'all' | 'remaining' | 'completed';

function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

export default function InteractiveChecklist(): React.ReactElement {
  const [docsMap, setDocsMap] = useState<Record<string, boolean>>({});
  const [milestonesMap, setMilestonesMap] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<FilterMode>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const sync = () => {
      setDocsMap(getCompletedDocs());
      setMilestonesMap(getCompletedMilestones());
    };
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const isChecked = (item: ChecklistItem): boolean =>
    item.docId ? Boolean(docsMap[item.docId]) : Boolean(milestonesMap[item.id]);

  const toggleItem = (item: ChecklistItem) => {
    const next = !isChecked(item);
    if (item.docId) {
      setDocsMap(setDocCompleted(item.docId, next));
    } else {
      setMilestonesMap(setMilestoneCompleted(item.id, next));
    }
  };

  const {totalCount, doneCount} = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const sec of SECTIONS) {
      for (const item of sec.items) {
        total += 1;
        if (isChecked(item)) done += 1;
      }
    }
    return {totalCount: total, doneCount: done};
  }, [docsMap, milestonesMap]);

  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    clearAllProgress();
    setDocsMap({});
    setMilestonesMap({});
    setConfirmReset(false);
  };

  return (
    <div className={styles.wrap}>
      <h1>Learning Progress Checklist</h1>

      <div className={styles.summaryCard}>
        <div className={styles.summaryTop}>
          <div>
            <div className={styles.summaryEyebrow}>Interactive Handbook Tracker</div>
            <p className={styles.summaryCount}>
              {doneCount} of {totalCount} milestones completed ({pct}%)
            </p>
            <p className={styles.summaryNote}>
              Saved automatically in this browser and synced with the &ldquo;Mark as
              completed&rdquo; button inside every lesson and project.
            </p>
          </div>
        </div>

        <div className={styles.barTrack} aria-label={`Progress ${pct}%`}>
          <div className={styles.barFill} style={{width: `${pct}%`}} />
        </div>

        <div className={styles.controls}>
          <div className={styles.filterGroup} role="group" aria-label="Filter milestones">
            {(['all', 'remaining', 'completed'] as FilterMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`${styles.filterBtn} ${filter === mode ? styles.filterBtnActive : ''}`}
              >
                {mode === 'all' ? 'All' : mode === 'remaining' ? 'Remaining' : 'Completed'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className={`${styles.resetBtn} ${confirmReset ? styles.resetBtnConfirm : ''}`}
          >
            <RotateCcw size={13} />
            {confirmReset ? 'Click again to confirm reset' : 'Reset progress'}
          </button>
        </div>
      </div>

      {SECTIONS.map((sec) => {
        const secDone = sec.items.filter(isChecked).length;
        const visibleItems = sec.items.filter((item) => {
          const checked = isChecked(item);
          if (filter === 'remaining') return !checked;
          if (filter === 'completed') return checked;
          return true;
        });

        if (visibleItems.length === 0) return null;

        return (
          <section key={sec.title} className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <Heading as="h2" id={slugifyHeading(sec.title)} className={styles.sectionTitle}>
                {sec.title}
              </Heading>
              <span className={styles.sectionBadge}>
                {secDone}/{sec.items.length}
              </span>
            </div>

            <ul className={styles.itemList}>
              {visibleItems.map((item) => {
                const checked = isChecked(item);
                return (
                  <li key={item.id} className={styles.itemRow}>
                    <label className={styles.itemLabel}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={checked}
                        onChange={() => toggleItem(item)}
                      />
                      <span className={checked ? styles.itemDoneText : undefined}>
                        {item.label}
                      </span>
                    </label>
                    {item.to && (
                      <Link to={item.to} className={styles.itemLink}>
                        {item.linkLabel || 'Open →'}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {filter !== 'all' &&
        SECTIONS.every(
          (sec) =>
            sec.items.filter((item) =>
              filter === 'remaining' ? !isChecked(item) : isChecked(item),
            ).length === 0,
        ) && (
          <div className={styles.emptyState}>
            {filter === 'completed'
              ? 'No milestones checked off yet—start with Lesson 1.1 or check an item above!'
              : 'All milestones completed!'}
          </div>
        )}
    </div>
  );
}

