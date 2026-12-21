<div align="center">

<img src="./assets/hero-banner.png" alt="Beyond Vibe Coding: stop prompting, start building. A vague prompt is crossed out in a code review and rewritten as one small, testable task." width="100%" />

<br />

# Beyond Vibe Coding

### *From prompting AI to building real products.*

<p>
  <a href="https://syedanasquadri.github.io/Beyond-Vibe-Coding/"><img src="https://img.shields.io/badge/Read%20it%20online-14213D?style=flat-square" alt="Read it online" /></a>
  <a href="#the-9-phase-engineering-roadmap"><img src="https://img.shields.io/badge/curriculum-9%20phases%2C%2018%20lessons-14213D?style=flat-square" alt="9 phases, 18 lessons" /></a>
  <a href="./practical-projects/README.md"><img src="https://img.shields.io/badge/projects-3%20walkthroughs-1F7A4D?style=flat-square" alt="3 project walkthroughs" /></a>
  <a href="./START-HERE.md"><img src="https://img.shields.io/badge/level-complete%20beginner-1F7A4D?style=flat-square" alt="Complete beginner" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/licence-MIT-525C6B?style=flat-square" alt="MIT licence" /></a>
  <a href="https://github.com/syedanasquadri/Beyond-Vibe-Coding"><img src="https://img.shields.io/github/stars/syedanasquadri/Beyond-Vibe-Coding?style=flat-square&logo=github&label=stars&color=C8302C" alt="GitHub stars" /></a>
</p>

**Beyond Vibe Coding** is a free, self-paced handbook that teaches beginners to turn real ideas into working, tested and deployed software with AI coding agents, while thinking and working like a software engineer.

**[Read it as a website](https://syedanasquadri.github.io/Beyond-Vibe-Coding/)** with search, dark mode and a progress tracker, or read the Markdown files right here on GitHub.

[Start here](./START-HERE.md) &nbsp;|&nbsp; [Curriculum](./curriculum/README.md) &nbsp;|&nbsp; [Prompts](./prompts/README.md) &nbsp;|&nbsp; [Practical projects](./practical-projects/README.md)

> [!TIP]
> Finding this handbook useful? Star [the repository](https://github.com/syedanasquadri/Beyond-Vibe-Coding) to save it and to help other learners find it.

</div>

---

## Getting Started

New to GitHub, terminals, or building software with AI? Start here—you do **not** need prior programming experience to begin.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. Read the Beginner Orientation</h3>
      <p>Learn how this handbook works, how to avoid getting stuck in endless tutorial loops, and how to use screenshots and AI breakdowns to unblock yourself fast.</p>
      <p><a href="./START-HERE.md"><strong>Open START-HERE.md</strong></a></p>
    </td>
    <td width="50%" valign="top">
      <h3>2. Pick Your AI Tooling Setup</h3>
      <p>Understand the differences between chat assistants, AI IDEs, and terminal coding agents—and learn how to keep your project portable without vendor lock-in.</p>
      <p><a href="./AI-CODING-AGENTS.md"><strong>Read AI-CODING-AGENTS.md</strong></a></p>
    </td>
  </tr>
</table>

> [!IMPORTANT]
> **How to follow this handbook:** Work through [Phases 1 to 9](./curriculum/README.md) in order while building either your own small idea or one of the three [Practical Projects](./practical-projects/README.md), tracking milestones in [PROGRESS-CHECKLIST.md](./PROGRESS-CHECKLIST.md).

---

## Who This Is For & Scope

This resource is built for you if you:

- Have little or no prior programming experience.
- Have concrete ideas for applications you want to build.
- Want to use AI coding agents (like IDE agents, terminal agents, or chat assistants) to write the code.
- Want to **understand what the AI is building**, make sound product and engineering decisions, and ship software that actually works reliably.

| This Handbook **IS** | This Handbook **IS NOT** |
| :--- | :--- |
| A practical, step-by-step engineering workflow for building real apps with AI | A traditional programming syntax or computer science theory course |
| A structured curriculum from raw idea to live, deployed application | A random collection of "magic" one-line AI prompts |
| Focused on understanding, reviewing, testing, and owning your software | A no-code drag-and-drop tool tutorial |
| A free, self-paced learning resource | An open-source software project seeking community pull requests |

---

## Core Teaching Philosophy

> [!NOTE]
> **AI is your implementation assistant. You are the product owner and engineering decision-maker.**

An AI coding agent can type code much faster than a human, but it does not understand your users, your business goals, or the real-world consequences of a broken feature or leaked password. When you hand over decision-making to AI, projects collapse into tangled code that breaks every time you add a feature.

Throughout every lesson, you will practice six core habits:

| # | Core Habit | What It Prevents |
| :---: | :--- | :--- |
| **1** | **Think before prompting** — Clarify the problem and user need before asking AI to write anything. | Building bloated features nobody wants |
| **2** | **Understand before implementing** — Know what a feature is supposed to do and how the pieces connect. | Fragile black-box code you cannot maintain |
| **3** | **Plan before coding** — Break work into small, reviewable steps instead of asking for an entire app at once. | Tangled multi-file rewrites and half-working screens |
| **4** | **Review before accepting** — Read what the AI changed and ask it to explain anything unclear. | Silent regressions and unapproved architectural drift |
| **5** | **Test before shipping** — Verify behavior yourself with real inputs, edge cases, and automated checks. | Broken forms, data loss, and false "it works" claims |
| **6** | **Never blindly trust AI-generated code** — AI sounds confident even when it invents features or introduces security bugs. | Exposed secrets and missing permission checks |

---

## The 9-Phase Engineering Roadmap

```mermaid
flowchart TB
    subgraph S1["Stage 1: Discover & Design"]
        direction LR
        P1["1. Idea & Product Thinking"] --> P2["2. Requirements & Planning"] --> P3["3. UI/UX & Design"]
    end

    subgraph S2["Stage 2: Architect & Build"]
        direction LR
        P4["4. System Architecture"] --> P5["5. Project Setup & DB"] --> P6["6. AI Implementation"]
    end

    subgraph S3["Stage 3: Verify & Ship"]
        direction LR
        P7["7. Debugging & Quality"] --> P8["8. Git & Collaboration"] --> P9["9. Production Deployment"]
    end

    S1 --> S2 --> S3

    classDef phase fill:#FBFCFA,stroke:#14213D,stroke-width:1.5px,color:#14213D

    class P1,P2,P3,P4,P5,P6,P7,P8,P9 phase

    style S1 fill:#F3F5F2,stroke:#CFD5D3,stroke-width:1px,color:#14213D
    style S2 fill:#F3F5F2,stroke:#CFD5D3,stroke-width:1px,color:#14213D
    style S3 fill:#F3F5F2,stroke:#CFD5D3,stroke-width:1px,color:#14213D
```

### Curriculum Phase Navigator

| Stage | Phase | Focus & Core Skills | Lessons |
| :--- | :---: | :--- | :--- |
| **Discover & Design** | **01** | **Idea & Product Thinking** — Problems, users, challenging AI, MVP scope | [1.1 Problems & Users](./curriculum/01-idea-and-product-thinking/01-problem-and-users.md)<br>[1.2 Brainstorming & MVP](./curriculum/01-idea-and-product-thinking/02-brainstorming-and-mvp.md) |
| **Discover & Design** | **02** | **Requirements & Planning** — User stories, acceptance criteria, task breakdown | [2.1 Requirements & Stories](./curriculum/02-requirements-and-planning/01-requirements-and-user-stories.md)<br>[2.2 Development Plan](./curriculum/02-requirements-and-planning/02-development-plan-and-task-breakdown.md) |
| **Discover & Design** | **03** | **UI/UX & Design** — User journeys, wireframes, avoiding generic AI UI | [3.1 Journeys & Wireframes](./curriculum/03-ui-ux-and-design/01-user-journeys-and-wireframes.md)<br>[3.2 Design Direction](./curriculum/03-ui-ux-and-design/02-design-direction-and-ai-design.md) |
| **Architect & Build** | **04** | **System Design & Architecture** — Tech stacks, folders, auth vs. authorization | [4.1 Apps & Tech Stacks](./curriculum/04-system-design-and-architecture/01-how-apps-work-and-tech-stack.md)<br>[4.2 Structure, Auth & ADRs](./curriculum/04-system-design-and-architecture/02-project-structure-auth-and-adrs.md) |
| **Architect & Build** | **05** | **Project Setup** — Terminal, packages, `.env`, Git/GitHub, SQLite & Postgres | [5.1 Env & Packages](./curriculum/05-project-setup/01-dev-environment-terminal-and-packages.md)<br>[5.2 Git & Project Init](./curriculum/05-project-setup/02-git-github-and-creating-the-project.md)<br>[5.3 Database Setup](./curriculum/05-project-setup/03-setting-up-your-database.md) |
| **Architect & Build** | **06** | **AI-Assisted Implementation** — Inspect first, vertical slices, code review | [6.1 Inspect, Plan & Scope](./curriculum/06-ai-assisted-implementation/01-inspect-plan-and-scope.md)<br>[6.2 Vertical Slices & Review](./curriculum/06-ai-assisted-implementation/02-vertical-slices-and-code-review.md) |
| **Verify & Ship** | **07** | **Debugging & Quality** — Stack traces, logs, root cause, tests & security | [7.1 Root-Cause Debugging](./curriculum/07-debugging-and-quality/01-errors-logs-and-root-cause-debugging.md)<br>[7.2 Testing & Security](./curriculum/07-debugging-and-quality/02-testing-code-review-and-security-basics.md) |
| **Verify & Ship** | **08** | **Git & Collaboration** — Feature branches, meaningful commits, small PRs | [8.1 Branches, Commits & PRs](./curriculum/08-git-and-collaboration/01-branches-commits-and-pull-requests.md) |
| **Verify & Ship** | **09** | **Deployment** — Production DBs, env vars, live verification & maintenance | [9.1 Production & Deploying](./curriculum/09-deployment/01-production-environments-and-deploying.md)<br>[9.2 Live Smoke Tests](./curriculum/09-deployment/02-verifying-and-maintaining-live-apps.md) |

---

## Prompts, Templates & Practical Projects

Beyond the 18 lessons, this handbook includes reusable engineering tools you copy directly into your own projects:

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Contextual Prompts</h3>
      <p>19 structured prompts across all 9 phases—enforcing context, boundaries, inspect-first habits, screen breakdowns, and verification.</p>
      <p><a href="./prompts/README.md"><strong>Open the prompt library</strong></a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Document Templates</h3>
      <p>Copy-ready Markdown templates for PRDs, Architecture Docs, Feature Plans, Bug Reports, and Test Plans stored right inside your repo.</p>
      <p><a href="./templates/README.md"><strong>Browse the templates</strong></a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Practical Projects</h3>
      <p>Three progressive 9-phase walkthroughs: a single-user Habit Tracker, a multi-user Bookmark Vault, and a real-time WebSocket Chat app.</p>
      <p><a href="./practical-projects/README.md"><strong>Explore the walkthroughs</strong></a></p>
    </td>
  </tr>
</table>

---

## Complete Handbook Map

<details>
<summary><strong>Expand full directory & reference guide</strong></summary>

| Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Beginner Orientation** | How to navigate GitHub, unblock yourself fast, and work through lessons | [START-HERE.md](./START-HERE.md) |
| **AI Coding Agents Guide** | Choosing and switching between AI coding tools without vendor lock-in | [AI-CODING-AGENTS.md](./AI-CODING-AGENTS.md) |
| **Curriculum Index** | Full 9-phase map and 10-part lesson framework | [curriculum/README.md](./curriculum/README.md) |
| **Prompt Library** | Reusable contextual prompts for every phase | [prompts/README.md](./prompts/README.md) |
| **Document Templates** | PRDs, feature plans, architecture docs, bug reports, and test plans | [templates/README.md](./templates/README.md) |
| **Practical Projects** | Three progressive end-to-end project walkthroughs | [practical-projects/README.md](./practical-projects/README.md) |
| **Technical Glossary** | Plain-English definitions of engineering & AI-coding terms | [GLOSSARY.md](./GLOSSARY.md) |
| **External Resources** | Carefully selected free official docs and beginner references | [resources/README.md](./resources/README.md) |
| **Progress Checklist** | Track your journey from Phase 1 to live deployment | [PROGRESS-CHECKLIST.md](./PROGRESS-CHECKLIST.md) |
| **Website** | The same handbook as a searchable site, built from this repository | [website/](./website/) |

</details>

---

## Mandatory Rules vs. Recommended Practices

Throughout **Beyond Vibe Coding**, you will see two clear levels of guidance:

> [!CAUTION]
> **Mandatory Rules** are non-negotiable engineering safeguards: never paste passwords or API keys into public code or AI prompts, never accept AI changes without inspecting diffs and testing behavior, and always enforce authentication and ownership checks on the server.

> [!TIP]
> **Recommended Practices** are proven habits and conventions that keep projects clean and easy to maintain—such as specific folder structures, Architecture Decision Records, vertical slices, or hosting choices. Adapt recommended practices as you gain experience.

---

## Run the Website Locally

The [website](https://syedanasquadri.github.io/Beyond-Vibe-Coding/) is built with [Docusaurus](https://docusaurus.io/) from the Markdown files in this repository. Every push to `main` deploys it to GitHub Pages.

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
cd website
npm ci
npm start
```

This opens the site at `http://localhost:3000/Beyond-Vibe-Coding/` and reloads it as you edit. Run `npm run build` to check that the production build works.

---

## Licence

Beyond Vibe Coding is free to read, use and share under the [MIT licence](./LICENSE).
