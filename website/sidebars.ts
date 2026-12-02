import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  handbookSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        {type: 'doc', id: 'START-HERE', label: 'Start Here'},
        {type: 'doc', id: 'AI-CODING-AGENTS', label: 'Choosing AI Coding Agents'},
        {type: 'doc', id: 'PROGRESS-CHECKLIST', label: 'Progress Checklist'},
        {type: 'doc', id: 'GLOSSARY', label: 'Technical Glossary'},
      ],
    },
    {
      type: 'category',
      label: '9-Phase Curriculum',
      collapsed: false,
      link: {type: 'doc', id: 'curriculum/README'},
      items: [
        {
          type: 'category',
          label: '01 · Idea & Product Thinking',
          items: [
            {
              type: 'doc',
              id: 'curriculum/idea-and-product-thinking/problem-and-users',
              label: '1.1 Problems, Users & Statements',
            },
            {
              type: 'doc',
              id: 'curriculum/idea-and-product-thinking/brainstorming-and-mvp',
              label: '1.2 Brainstorming & MVP Scope',
            },
          ],
        },
        {
          type: 'category',
          label: '02 · Requirements & Planning',
          items: [
            {
              type: 'doc',
              id: 'curriculum/requirements-and-planning/requirements-and-user-stories',
              label: '2.1 Requirements & User Stories',
            },
            {
              type: 'doc',
              id: 'curriculum/requirements-and-planning/development-plan-and-task-breakdown',
              label: '2.2 Development Plan & Tasks',
            },
          ],
        },
        {
          type: 'category',
          label: '03 · UI/UX & Design',
          items: [
            {
              type: 'doc',
              id: 'curriculum/ui-ux-and-design/user-journeys-and-wireframes',
              label: '3.1 Journeys & Wireframes',
            },
            {
              type: 'doc',
              id: 'curriculum/ui-ux-and-design/design-direction-and-ai-design',
              label: '3.2 Design Direction & AI Tools',
            },
          ],
        },
        {
          type: 'category',
          label: '04 · System Design & Architecture',
          items: [
            {
              type: 'doc',
              id: 'curriculum/system-design-and-architecture/how-apps-work-and-tech-stack',
              label: '4.1 How Apps Work & Tech Stacks',
            },
            {
              type: 'doc',
              id: 'curriculum/system-design-and-architecture/project-structure-auth-and-adrs',
              label: '4.2 Structure, Auth & ADRs',
            },
          ],
        },
        {
          type: 'category',
          label: '05 · Project Setup',
          items: [
            {
              type: 'doc',
              id: 'curriculum/project-setup/dev-environment-terminal-and-packages',
              label: '5.1 Environment, Terminal & Env',
            },
            {
              type: 'doc',
              id: 'curriculum/project-setup/git-github-and-creating-the-project',
              label: '5.2 Git, GitHub & Starter Repo',
            },
            {
              type: 'doc',
              id: 'curriculum/project-setup/setting-up-your-database',
              label: '5.3 Setting Up Your Database',
            },
          ],
        },
        {
          type: 'category',
          label: '06 · AI-Assisted Implementation',
          items: [
            {
              type: 'doc',
              id: 'curriculum/ai-assisted-implementation/inspect-plan-and-scope',
              label: '6.1 Inspect, Plan & Scope',
            },
            {
              type: 'doc',
              id: 'curriculum/ai-assisted-implementation/vertical-slices-and-code-review',
              label: '6.2 Vertical Slices & Code Review',
            },
          ],
        },
        {
          type: 'category',
          label: '07 · Debugging & Quality',
          items: [
            {
              type: 'doc',
              id: 'curriculum/debugging-and-quality/errors-logs-and-root-cause-debugging',
              label: '7.1 Logs & Root-Cause Debugging',
            },
            {
              type: 'doc',
              id: 'curriculum/debugging-and-quality/testing-code-review-and-security-basics',
              label: '7.2 Testing, Reviews & Security',
            },
          ],
        },
        {
          type: 'category',
          label: '08 · Git & Collaboration',
          items: [
            {
              type: 'doc',
              id: 'curriculum/git-and-collaboration/branches-commits-and-pull-requests',
              label: '8.1 Branches, Commits & PRs',
            },
          ],
        },
        {
          type: 'category',
          label: '09 · Production Deployment',
          items: [
            {
              type: 'doc',
              id: 'curriculum/deployment/production-environments-and-deploying',
              label: '9.1 Production & Deploying',
            },
            {
              type: 'doc',
              id: 'curriculum/deployment/verifying-and-maintaining-live-apps',
              label: '9.2 Live Smoke Tests & Maintenance',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Practical Projects',
      link: {type: 'doc', id: 'practical-projects/README'},
      items: [
        {
          type: 'doc',
          id: 'practical-projects/habit-and-focus-tracker',
          label: 'Project 1 · Habit Tracker',
        },
        {
          type: 'doc',
          id: 'practical-projects/bookmark-and-reading-vault',
          label: 'Project 2 · Reading Vault',
        },
        {
          type: 'doc',
          id: 'practical-projects/realtime-group-chat',
          label: 'Project 3 · RoomPulse Chat',
        },
      ],
    },
    {
      type: 'category',
      label: 'Prompt Library',
      link: {type: 'doc', id: 'prompts/README'},
      items: [
        {
          type: 'doc',
          id: 'prompts/product-and-planning-prompts',
          label: 'Phases 1–2 · Product & Planning',
        },
        {
          type: 'doc',
          id: 'prompts/design-and-architecture-prompts',
          label: 'Phases 3–4 · Design & Architecture',
        },
        {
          type: 'doc',
          id: 'prompts/implementation-prompts',
          label: 'Phases 5–6 · Implementation & Unblock',
        },
        {
          type: 'doc',
          id: 'prompts/debugging-testing-and-review-prompts',
          label: 'Phases 7–9 · Debug, Test & Deploy',
        },
      ],
    },
    {
      type: 'category',
      label: 'Templates',
      link: {type: 'doc', id: 'templates/README'},
      items: [
        {type: 'doc', id: 'templates/prd-template', label: 'PRD Template'},
        {
          type: 'doc',
          id: 'templates/architecture-doc-template',
          label: 'Architecture Doc Template',
        },
        {
          type: 'doc',
          id: 'templates/feature-plan-template',
          label: 'Feature Plan Template',
        },
        {
          type: 'doc',
          id: 'templates/bug-report-template',
          label: 'Bug Report Template',
        },
        {
          type: 'doc',
          id: 'templates/test-plan-template',
          label: 'Test Plan Template',
        },
      ],
    },
    {
      type: 'doc',
      id: 'resources/README',
      label: 'External Resources',
    },
  ],
};

export default sidebars;
