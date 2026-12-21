import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import styles from './index.module.css';

const REPO_URL = 'https://github.com/syedanasquadri/Beyond-Vibe-Coding';

interface Lesson {
  label: string;
  to: string;
}

interface Phase {
  num: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

interface Part {
  name: string;
  phases: Phase[];
}

const PARTS: Part[] = [
  {
    name: 'Part one: Discover and design',
    phases: [
      {
        num: '1',
        title: 'Idea and product thinking',
        summary:
          'Find a real frustration, pick one specific user, question what the AI assumes, and cut the idea down to a small first version.',
        lessons: [
          {label: 'Problems, users and statements', to: '/docs/curriculum/idea-and-product-thinking/problem-and-users'},
          {label: 'Brainstorming and MVP scope', to: '/docs/curriculum/idea-and-product-thinking/brainstorming-and-mvp'},
        ],
      },
      {
        num: '2',
        title: 'Requirements and planning',
        summary:
          'Turn the idea into user stories with clear acceptance criteria, then break the work into tasks small enough to review.',
        lessons: [
          {label: 'Requirements and user stories', to: '/docs/curriculum/requirements-and-planning/requirements-and-user-stories'},
          {label: 'Development plan and tasks', to: '/docs/curriculum/requirements-and-planning/development-plan-and-task-breakdown'},
        ],
      },
      {
        num: '3',
        title: 'UI, UX and design',
        summary:
          'Map how people move through the app, sketch rough wireframes, and set visual rules before any AI draws a dashboard for you.',
        lessons: [
          {label: 'Journeys and wireframes', to: '/docs/curriculum/ui-ux-and-design/user-journeys-and-wireframes'},
          {label: 'Design direction and AI tools', to: '/docs/curriculum/ui-ux-and-design/design-direction-and-ai-design'},
        ],
      },
    ],
  },
  {
    name: 'Part two: Architect and build',
    phases: [
      {
        num: '4',
        title: 'System design and architecture',
        summary:
          'Learn how the frontend, backend, API and database fit together, choose a boring and reliable stack, and keep login separate from permissions.',
        lessons: [
          {label: 'How apps work and tech stacks', to: '/docs/curriculum/system-design-and-architecture/how-apps-work-and-tech-stack'},
          {label: 'Structure, auth and ADRs', to: '/docs/curriculum/system-design-and-architecture/project-structure-auth-and-adrs'},
        ],
      },
      {
        num: '5',
        title: 'Project setup',
        summary:
          'Set up your editor, terminal, packages and secrets, create the GitHub repository, and get a real database running.',
        lessons: [
          {label: 'Environment, terminal and packages', to: '/docs/curriculum/project-setup/dev-environment-terminal-and-packages'},
          {label: 'Git, GitHub and the starter repo', to: '/docs/curriculum/project-setup/git-github-and-creating-the-project'},
          {label: 'Setting up your database', to: '/docs/curriculum/project-setup/setting-up-your-database'},
        ],
      },
      {
        num: '6',
        title: 'AI-assisted implementation',
        summary:
          'Make the agent read before it edits, build one complete slice of a feature at a time, and review every line it changes.',
        lessons: [
          {label: 'Inspect, plan and scope', to: '/docs/curriculum/ai-assisted-implementation/inspect-plan-and-scope'},
          {label: 'Vertical slices and code review', to: '/docs/curriculum/ai-assisted-implementation/vertical-slices-and-code-review'},
        ],
      },
    ],
  },
  {
    name: 'Part three: Verify and ship',
    phases: [
      {
        num: '7',
        title: 'Debugging and quality',
        summary:
          'Read logs and stack traces, reproduce the bug before fixing it, write tests that catch regressions, and check the security basics.',
        lessons: [
          {label: 'Logs and root-cause debugging', to: '/docs/curriculum/debugging-and-quality/errors-logs-and-root-cause-debugging'},
          {label: 'Testing, reviews and security', to: '/docs/curriculum/debugging-and-quality/testing-code-review-and-security-basics'},
        ],
      },
      {
        num: '8',
        title: 'Git and collaboration',
        summary:
          'Work on branches, write commit messages that explain why, and keep pull requests small enough that someone can actually review them.',
        lessons: [
          {label: 'Branches, commits and pull requests', to: '/docs/curriculum/git-and-collaboration/branches-commits-and-pull-requests'},
        ],
      },
      {
        num: '9',
        title: 'Production deployment',
        summary:
          'Configure the production database and environment variables, smoke-test the live app in a private window, and keep it healthy.',
        lessons: [
          {label: 'Production and deploying', to: '/docs/curriculum/deployment/production-environments-and-deploying'},
          {label: 'Live checks and maintenance', to: '/docs/curriculum/deployment/verifying-and-maintaining-live-apps'},
        ],
      },
    ],
  },
];

const LOOP = [
  {
    title: 'Write the plan down',
    body: 'Scope and architecture live as Markdown in docs/, so every AI tool you use works from the same source of truth.',
    language: 'markdown',
    file: 'docs/prd.md',
    code: `### Story 1: Private vault
As a signed-in user, only I can see or edit my links.
- [ ] Signed-out requests to /api/bookmarks get 401
- [ ] User B can't read User A's bookmark by guessing its ID`,
  },
  {
    title: 'Give the agent one task',
    body: 'Never ask for "everything". Ask it to read the code, propose a plan for one task, and wait for your go-ahead.',
    language: 'text',
    file: 'prompt',
    code: `Read docs/prd.md and docs/architecture.md.
Plan Task 2.1 only. Don't edit files yet.
List the files you'd change, the edge cases,
and how we'll check it works.`,
  },
  {
    title: 'Check it yourself',
    body: "Don't take the agent's word for it. Read the diff, run the tests, and click through the flow before you open a pull request.",
    language: 'bash',
    file: 'terminal',
    code: `git diff
npm test
# every assertion ran, and every one passed`,
  },
];

const APPENDIX = [
  {title: 'Prompt library', desc: '19 prompts with a goal, limits and a way to check the result, sorted by phase.', to: '/docs/prompts'},
  {title: 'Templates', desc: 'PRD, architecture doc, feature plan, bug report and test plan, ready to copy into your repo.', to: '/docs/templates'},
  {title: 'Practical projects', desc: 'Three builds that get harder: a habit tracker, a reading vault with accounts, and a real-time group chat.', to: '/docs/practical-projects'},
  {title: 'Choosing an AI coding agent', desc: 'How the main agents differ, and how to set any of them up without getting locked in.', to: '/docs/AI-CODING-AGENTS'},
  {title: 'Glossary', desc: 'Plain-English meanings for the 45+ terms an AI will throw at you.', to: '/docs/GLOSSARY'},
  {title: 'Progress checklist', desc: 'Tick off each step as you go. It saves in your browser.', to: '/docs/PROGRESS-CHECKLIST'},
];

function ReviewedPrompt(): React.ReactElement {
  return (
    <figure className={styles.review} aria-label="A vague prompt, reviewed and rewritten">
      <div className={styles.reviewHead}>
        <span className={styles.reviewFile}>prompt.md</span>
        <span className={styles.reviewStatus}>Changes requested</span>
      </div>

      <div className={styles.reviewBody}>
        <div className={`${styles.line} ${styles.lineDel}`}>
          <span className={styles.sign} aria-hidden="true">−</span>
          <span><span className={styles.strike}>Build me a full app with login and payments.</span></span>
          <span className={styles.pin} aria-hidden="true">1</span>
        </div>
        <div className={`${styles.line} ${styles.lineAdd}`} style={{'--i': 0} as React.CSSProperties}>
          <span className={styles.sign} aria-hidden="true">+</span>
          <span>Read docs/prd.md first.</span>
        </div>
        <div className={`${styles.line} ${styles.lineAdd}`} style={{'--i': 1} as React.CSSProperties}>
          <span className={styles.sign} aria-hidden="true">+</span>
          <span>Plan Task 2.1 only: email sign-in with a server session.</span>
          <span className={styles.pin} aria-hidden="true">2</span>
        </div>
        <div className={`${styles.line} ${styles.lineAdd}`} style={{'--i': 2} as React.CSSProperties}>
          <span className={styles.sign} aria-hidden="true">+</span>
          <span>Don&apos;t edit any files yet.</span>
          <span className={styles.pin} aria-hidden="true">3</span>
        </div>
        <div className={`${styles.line} ${styles.lineAdd}`} style={{'--i': 3} as React.CSSProperties}>
          <span className={styles.sign} aria-hidden="true">+</span>
          <span>List the files you&apos;d change and how we&apos;ll test it.</span>
        </div>
      </div>

      <ol className={styles.notes}>
        <li>Too big for one prompt. Who is the user, and what does done look like?</li>
        <li>One slice at a time, so you can review all of it.</li>
        <li>Ask for a plan before code. You approve, then it builds.</li>
      </ol>
    </figure>
  );
}

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="From prompting AI to building real products"
      description="A free handbook for building real software with AI coding agents: plan, design, direct the agent, check its work and ship."
    >
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>Stop prompting. Start building.</h1>
            <p className={styles.heroLead}>
              A free handbook for people who build with AI coding agents. Learn to plan the
              product, direct the agent, check its work and ship it, so you understand every
              line that goes live.
            </p>
            <div className={styles.actions}>
              <Link className={styles.btnPrimary} to="/docs/START-HERE">
                Start learning
              </Link>
              <Link className={styles.btnQuiet} to="/docs/curriculum">
                See the curriculum
              </Link>
            </div>
            <p className={styles.heroMeta}>9 phases, 18 lessons and 3 full projects. No sign-up.</p>
          </div>
          <div className={styles.heroFigure}>
            <ReviewedPrompt />
          </div>
        </header>

        <section className={styles.section} aria-labelledby="contents">
          <div className={styles.sectionHead}>
            <h2 id="contents" className={styles.sectionTitle}>Contents</h2>
            <p className={styles.sectionLead}>
              Nine phases, in the order engineers actually build things: from a problem on paper to
              a live app you have tested yourself.
            </p>
          </div>

          {PARTS.map((part) => (
            <div key={part.name} className={styles.part}>
              <h3 className={styles.partName}>{part.name}</h3>
              <ol className={styles.phases}>
                {part.phases.map((phase) => (
                  <li key={phase.num} className={styles.phase}>
                    <span className={styles.phaseNum} aria-hidden="true">{phase.num}</span>
                    <div className={styles.phaseMain}>
                      <h4 className={styles.phaseTitle}>
                        <Link to={phase.lessons[0].to}>
                          <span className={styles.srOnly}>Phase {phase.num}: </span>
                          {phase.title}
                        </Link>
                      </h4>
                      <p className={styles.phaseSummary}>{phase.summary}</p>
                    </div>
                    <ul className={styles.lessons}>
                      {phase.lessons.map((lesson, i) => (
                        <li key={lesson.to}>
                          <Link to={lesson.to}>
                            <span className={styles.lessonNum}>{phase.num}.{i + 1}</span>
                            {lesson.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section className={styles.section} aria-labelledby="loop">
          <div className={styles.sectionHead}>
            <h2 id="loop" className={styles.sectionTitle}>The loop behind every feature</h2>
            <p className={styles.sectionLead}>
              The AI writes the code. You stay the one who decides what gets built and whether it
              works. Each feature goes round the same three steps.
            </p>
          </div>
          <ol className={styles.loop}>
            {LOOP.map((step, i) => (
              <li key={step.title} className={styles.loopStep}>
                <span className={styles.loopNum}>{i + 1}</span>
                <h3 className={styles.loopTitle}>{step.title}</h3>
                <p className={styles.loopBody}>{step.body}</p>
                <CodeBlock language={step.language} title={step.file}>
                  {step.code}
                </CodeBlock>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="appendix">
          <div className={styles.sectionHead}>
            <h2 id="appendix" className={styles.sectionTitle}>Also in the handbook</h2>
            <p className={styles.sectionLead}>Tools you can reuse on any project, linked from the lessons that need them.</p>
          </div>
          <ul className={styles.appendix}>
            {APPENDIX.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.appendixRow}>
                  <span className={styles.appendixTitle}>{item.title}</span>
                  <span className={styles.appendixDesc}>{item.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>Begin with Start Here.</h2>
          <p className={styles.closingLead}>
            It&apos;s a five-minute read. You&apos;ll pick an AI coding setup and see the path ahead
            before you write any code.
          </p>
          <div className={styles.actions}>
            <Link className={styles.btnPrimary} to="/docs/START-HERE">
              Open Start Here
            </Link>
            <a className={styles.btnQuiet} href={REPO_URL} target="_blank" rel="noopener noreferrer">
              Star it on GitHub
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
