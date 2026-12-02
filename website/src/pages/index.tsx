import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Bug,
  Compass,
  FileText,
  FolderKanban,
  GitBranch,
  Layers,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TerminalSquare,
} from 'lucide-react';
import heroJourneyUrl from '@site/../assets/hero-journey.png';
import styles from './index.module.css';

interface PhaseCardItem {
  phase: string;
  stage: string;
  stageClass: string;
  title: string;
  summary: string;
  links: Array<{label: string; to: string}>;
}

const PHASES: PhaseCardItem[] = [
  {
    phase: 'Phase 01',
    stage: 'Discover & Design',
    stageClass: styles.phaseStage1,
    title: 'Idea & Product Thinking',
    summary:
      'Identify a real-world frustration, define your specific target user, challenge AI assumptions, and lock a tight MVP.',
    links: [
      {label: '1.1 Problems & Users', to: '/docs/curriculum/idea-and-product-thinking/problem-and-users'},
      {label: '1.2 Brainstorming & MVP', to: '/docs/curriculum/idea-and-product-thinking/brainstorming-and-mvp'},
    ],
  },
  {
    phase: 'Phase 02',
    stage: 'Discover & Design',
    stageClass: styles.phaseStage1,
    title: 'Requirements & Planning',
    summary:
      'Convert ideas into functional and non-functional requirements, user stories, acceptance criteria, and small tasks.',
    links: [
      {label: '2.1 Requirements & Stories', to: '/docs/curriculum/requirements-and-planning/requirements-and-user-stories'},
      {label: '2.2 Development Plan', to: '/docs/curriculum/requirements-and-planning/development-plan-and-task-breakdown'},
    ],
  },
  {
    phase: 'Phase 03',
    stage: 'Discover & Design',
    stageClass: styles.phaseStage1,
    title: 'UI/UX & Design',
    summary:
      'Map user journeys, sketch rough wireframes, establish intentional visual rules, and avoid generic AI dashboards.',
    links: [
      {label: '3.1 Journeys & Wireframes', to: '/docs/curriculum/ui-ux-and-design/user-journeys-and-wireframes'},
      {label: '3.2 Design Direction', to: '/docs/curriculum/ui-ux-and-design/design-direction-and-ai-design'},
    ],
  },
  {
    phase: 'Phase 04',
    stage: 'Architect & Build',
    stageClass: styles.phaseStage2,
    title: 'System Design & Architecture',
    summary:
      'Understand frontend, backend, APIs, and databases, select a boring reliable stack, and separate auth vs. ownership.',
    links: [
      {label: '4.1 Apps & Tech Stacks', to: '/docs/curriculum/system-design-and-architecture/how-apps-work-and-tech-stack'},
      {label: '4.2 Structure, Auth & ADRs', to: '/docs/curriculum/system-design-and-architecture/project-structure-auth-and-adrs'},
    ],
  },
  {
    phase: 'Phase 05',
    stage: 'Architect & Build',
    stageClass: styles.phaseStage2,
    title: 'Project Setup',
    summary:
      'Set up your IDE, terminal, packages, .env secrets, Git & GitHub repository, and SQLite or PostgreSQL database.',
    links: [
      {label: '5.1 Env, Terminal & Packages', to: '/docs/curriculum/project-setup/dev-environment-terminal-and-packages'},
      {label: '5.2 Git & Creating the Project', to: '/docs/curriculum/project-setup/git-github-and-creating-the-project'},
      {label: '5.3 Setting Up Your Database', to: '/docs/curriculum/project-setup/setting-up-your-database'},
    ],
  },
  {
    phase: 'Phase 06',
    stage: 'Architect & Build',
    stageClass: styles.phaseStage2,
    title: 'AI-Assisted Implementation',
    summary:
      'Direct coding agents with inspect-first prompts, build one vertical slice at a time, and review every changed line.',
    links: [
      {label: '6.1 Inspect, Plan & Scope', to: '/docs/curriculum/ai-assisted-implementation/inspect-plan-and-scope'},
      {label: '6.2 Vertical Slices & Review', to: '/docs/curriculum/ai-assisted-implementation/vertical-slices-and-code-review'},
    ],
  },
  {
    phase: 'Phase 07',
    stage: 'Verify & Ship',
    stageClass: styles.phaseStage3,
    title: 'Debugging & Quality',
    summary:
      'Read logs and stack traces, reproduce bugs, investigate root causes, write automated tests, and audit security.',
    links: [
      {label: '7.1 Root-Cause Debugging', to: '/docs/curriculum/debugging-and-quality/errors-logs-and-root-cause-debugging'},
      {label: '7.2 Testing & Security Basics', to: '/docs/curriculum/debugging-and-quality/testing-code-review-and-security-basics'},
    ],
  },
  {
    phase: 'Phase 08',
    stage: 'Verify & Ship',
    stageClass: styles.phaseStage3,
    title: 'Git & Collaboration',
    summary:
      'Work safely on feature branches, write meaningful commit messages, and review small Pull Request diffs.',
    links: [
      {label: '8.1 Branches, Commits & PRs', to: '/docs/curriculum/git-and-collaboration/branches-commits-and-pull-requests'},
    ],
  },
  {
    phase: 'Phase 09',
    stage: 'Verify & Ship',
    stageClass: styles.phaseStage3,
    title: 'Production Deployment',
    summary:
      'Configure production databases and environment variables, run incognito smoke tests, and maintain live apps safely.',
    links: [
      {label: '9.1 Deploying to Production', to: '/docs/curriculum/deployment/production-environments-and-deploying'},
      {label: '9.2 Verifying & Maintaining Apps', to: '/docs/curriculum/deployment/verifying-and-maintaining-live-apps'},
    ],
  },
];

const CAPABILITIES = [
  {
    icon: Lightbulb,
    title: 'Product thinking',
    desc: 'Frame real user pain points and challenge weak AI assumptions before writing a line of code.',
  },
  {
    icon: ListChecks,
    title: 'Requirements & MVP definition',
    desc: 'Turn fuzzy ideas into clear user stories, acceptance criteria, and ruthless v1 boundaries.',
  },
  {
    icon: LayoutTemplate,
    title: 'UX and design',
    desc: 'Map user journeys, sketch wireframes, and avoid cluttered, generic AI-generated templates.',
  },
  {
    icon: Layers,
    title: 'Software architecture',
    desc: 'Connect frontend, backend, APIs, databases, and server-side authorization cleanly.',
  },
  {
    icon: Bot,
    title: 'AI agent workflows',
    desc: 'Keep context in Markdown docs and enforce inspect-before-edit rules across any AI tool.',
  },
  {
    icon: TerminalSquare,
    title: 'Incremental development',
    desc: 'Ship one complete vertical slice at a time—backend, UI integration, and verification.',
  },
  {
    icon: Bug,
    title: 'Testing and debugging',
    desc: 'Diagnose stack traces and logs, prevent regressions with tests, and enforce security basics.',
  },
  {
    icon: GitBranch,
    title: 'Git and deployment',
    desc: 'Use branches, PR reviews, production databases, env vars, and live smoke testing.',
  },
];

const RESOURCES = [
  {
    icon: Sparkles,
    title: 'AI Prompts',
    desc: '19 contextual prompts with clear objectives, boundaries, and verification steps.',
    to: '/docs/prompts',
    action: 'Browse prompts →',
  },
  {
    icon: FileText,
    title: 'Templates',
    desc: 'Copy-ready Markdown PRDs, feature plans, architecture docs, bug reports, and test plans.',
    to: '/docs/templates',
    action: 'Use templates →',
  },
  {
    icon: FolderKanban,
    title: 'Practical Projects',
    desc: 'Three progressive walkthroughs from a single-user habit tracker to real-time WebSocket chat.',
    to: '/docs/practical-projects',
    action: 'View projects →',
  },
  {
    icon: Compass,
    title: 'Resources',
    desc: 'Curated official docs and short targeted guides for web fundamentals, Git, SQL, and security.',
    to: '/docs/resources',
    action: 'Explore links →',
  },
  {
    icon: BookOpen,
    title: 'Glossary',
    desc: 'Plain-English explanations for 45+ engineering terms whenever AI introduces unfamiliar jargon.',
    to: '/docs/GLOSSARY',
    action: 'Look up terms →',
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Beyond Vibe Coding"
      description="From prompting AI to building real products. A structured developer-learning handbook for building real software with AI coding agents."
    >
      <main className={styles.pageWrap}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.eyebrow}>
                  <span>Beyond Vibe Coding</span>
                </div>
                <p className={styles.tagline}>From prompting AI to building real products.</p>
                <h1 className={styles.heroTitle}>Stop prompting. Start building.</h1>
                <p className={styles.heroLead}>
                  We don&apos;t teach people to simply ask AI to build applications. We teach you
                  how to think, plan, design, direct AI coding agents, build, verify, and ship real
                  products—without blindly trusting generated code.
                </p>
                <div className={styles.heroActions}>
                  <Link className={styles.primaryBtn} to="/docs/START-HERE">
                    Start learning <ArrowRight size={17} />
                  </Link>
                  <Link className={styles.secondaryBtn} to="/docs/curriculum">
                    Explore the curriculum
                  </Link>
                  <a
                    className={styles.starBtn}
                    href="https://github.com/syedanasquadri/Beyond-Vibe-Coding"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Star Beyond Vibe Coding on GitHub to bookmark it and support the project"
                  >
                    <Star size={16} className={styles.starIcon} /> Star on GitHub
                  </a>
                </div>
                <div className={styles.heroStats}>
                  <span>
                    <ShieldCheck size={16} /> 9 Engineering Phases
                  </span>
                  <span>
                    <BookOpen size={16} /> 18 Guided Lessons
                  </span>
                  <span>
                    <Rocket size={16} /> 3 End-to-End Projects
                  </span>
                </div>
              </div>

              <div className={styles.heroVisual}>
                <img
                  src={heroJourneyUrl}
                  alt="Comparison between blind vibe coding and structured AI software engineering across 3 stages"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9-Phase Learning Journey */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div className={styles.sectionEyebrow}>Structured Curriculum</div>
              <h2 className={styles.sectionTitle}>The 9-Phase Learning Journey</h2>
              <p className={styles.sectionDesc}>
                Follow the complete lifecycle used by software engineers—from validating a problem
                on paper to verifying a live HTTPS deployment.
              </p>
            </div>

            <div className={styles.phaseGrid}>
              {PHASES.map((item) => (
                <article key={item.phase} className={`${styles.phaseCard} ${item.stageClass}`}>
                  <div>
                    <div className={styles.phaseTop}>
                      <span className={styles.phaseBadge}>{item.phase}</span>
                      <span className={styles.stageTag}>{item.stage}</span>
                    </div>
                    <h3 className={styles.phaseTitle}>{item.title}</h3>
                    <p className={styles.phaseSummary}>{item.summary}</p>
                  </div>
                  <div className={styles.phaseLinks}>
                    {item.links.map((lnk) => (
                      <Link key={lnk.to} to={lnk.to} className={styles.phaseLink}>
                        {lnk.label} →
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Operating Model Preview */}
        <section className={styles.sectionAlt}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div className={styles.sectionEyebrow}>Core Operating Model</div>
              <h2 className={styles.sectionTitle}>How You Direct AI Coding Agents</h2>
              <p className={styles.sectionDesc}>
                AI is your implementation assistant; you remain the product owner and engineering
                decision-maker. Every feature follows the same disciplined loop.
              </p>
            </div>

            <div className={styles.workflowBox}>
              <Tabs>
                <TabItem value="plan" label="1. Plan Before Coding" default>
                  <p>
                    Store your product scope and architecture in plain Markdown docs inside{' '}
                    <code>docs/</code> so any AI assistant shares the exact same source of truth—no
                    vendor lock-in.
                  </p>
                  <CodeBlock language="markdown" title="docs/prd.md (Excerpt)">
{`### Story 1: Private Account & Data Isolation
As a registered user, I want to log into my vault so only I can view or edit my saved links.
- [ ] Unauthenticated requests to /api/bookmarks return 401 Unauthorized
- [ ] User B cannot read or delete User A's bookmark even by guessing its ID`}
                  </CodeBlock>
                </TabItem>
                <TabItem value="direct" label="2. Direct AI With Context">
                  <p>
                    Never ask an agent to &ldquo;build everything.&rdquo; Require it to inspect
                    existing files first, propose a scoped plan, and wait for your approval before
                    modifying code.
                  </p>
                  <CodeBlock language="text" title="Inspect-Before-Edit Prompt">
{`Context: Working on Task 2.1 from docs/development-plan.md.
Read docs/prd.md and docs/architecture.md first.

Objective: Inspect src/ and propose an implementation plan for ONLY this task.
Boundaries: Do NOT edit files yet. Do NOT touch unrelated styling or modules.
Expected Output: Files to modify, edge cases handled, and verification steps.`}
                  </CodeBlock>
                </TabItem>
                <TabItem value="verify" label="3. Verify Before Shipping">
                  <p>
                    Never take an agent&apos;s word that something works. Inspect the diff, check
                    server-side authorization, run automated tests, and test live flows yourself.
                  </p>
                  <CodeBlock language="bash" title="Verify Diff & Run Tests">
{`git status && git diff
npm test
# Confirm every assertion ran and passed before opening your Pull Request`}
                  </CodeBlock>
                </TabItem>
              </Tabs>
            </div>
          </div>
        </section>

        {/* What You Will Learn */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div className={styles.sectionEyebrow}>Core Capabilities</div>
              <h2 className={styles.sectionTitle}>What You Will Learn</h2>
              <p className={styles.sectionDesc}>
                Practical engineering judgment across every stage of building modern software—no
                prior programming background required.
              </p>
            </div>

            <div className={styles.capGrid}>
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className={styles.capCard}>
                    <div className={styles.capIcon}>
                      <Icon size={20} />
                    </div>
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Practical Resources */}
        <section className={styles.sectionAlt}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div className={styles.sectionEyebrow}>Builder Toolkit</div>
              <h2 className={styles.sectionTitle}>Practical Resources Ready to Reuse</h2>
              <p className={styles.sectionDesc}>
                Every lesson connects directly to reusable prompts, Markdown templates, guided
                projects, and plain-English references.
              </p>
            </div>

            <div className={styles.resourceGrid}>
              {RESOURCES.map((res) => {
                const Icon = res.icon;
                return (
                  <Link key={res.title} to={res.to} className={styles.resourceCard}>
                    <div>
                      <div className={styles.capIcon}>
                        <Icon size={20} />
                      </div>
                      <h3>{res.title}</h3>
                      <p>{res.desc}</p>
                    </div>
                    <span className={styles.resourceAction}>{res.action}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.ctaBanner}>
              <h2>Ready to go beyond vibe coding?</h2>
              <p>
                Start with the beginner orientation, pick an AI coding setup without vendor lock-in,
                and build your first real product step by step.
              </p>
              <div className={styles.ctaActions}>
                <Link className={styles.primaryBtn} to="/docs/START-HERE">
                  Start learning now <ArrowRight size={17} />
                </Link>
                <Link className={styles.ctaSecondary} to="/docs/practical-projects">
                  Walk through the 3 projects
                </Link>
                <a
                  className={styles.ctaSecondary}
                  href="https://github.com/syedanasquadri/Beyond-Vibe-Coding"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Star size={16} className={styles.starIcon} /> Star on GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
