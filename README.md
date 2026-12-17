<div align="center">

<img src="./assets/hero-banner.png" alt="Beyond Vibe Coding — From prompting AI to building real products." width="100%" />

<br />

# Beyond Vibe Coding

### *From prompting AI to building real products.*

<p>
  <a href="#the-9-phase-engineering-roadmap"><img src="https://img.shields.io/badge/Curriculum-9%20Phases%20%C2%B7%2018%20Lessons-C5A03F?style=for-the-badge" alt="9 Phases, 18 Lessons" /></a>
  <a href="./practical-projects/README.md"><img src="https://img.shields.io/badge/Projects-3%20Walkthroughs-18181B?style=for-the-badge" alt="3 Project Walkthroughs" /></a>
  <a href="./START-HERE.md"><img src="https://img.shields.io/badge/Level-Complete%20Beginner-111111?style=for-the-badge" alt="Complete Beginner" /></a>
  <a href="./AI-CODING-AGENTS.md"><img src="https://img.shields.io/badge/AI%20Agents-Vendor%20Neutral-C5A03F?style=for-the-badge" alt="Vendor Neutral" /></a>
  <a href="https://github.com/syedanasquadri/Beyond-Vibe-Coding"><img src="https://img.shields.io/github/stars/syedanasquadri/Beyond-Vibe-Coding?style=for-the-badge&logo=github&label=Star%20on%20GitHub&color=C5A03F&labelColor=111111" alt="Star on GitHub" /></a>
</p>

**Beyond Vibe Coding** is a free, self-paced developer handbook that teaches beginners how to turn real ideas into working, tested, and deployed software using AI coding agents—while thinking and working like an actual software engineer.

> [!TIP]
> Finding this handbook helpful? Click **★ Star** at the top-right of [this repository](https://github.com/syedanasquadri/Beyond-Vibe-Coding) to save it to your GitHub library and support future updates.

[Get Started →](./START-HERE.md) · [Explore the Curriculum](./curriculum/README.md) · [Browse Prompts](./prompts/README.md) · [Practical Projects](./practical-projects/README.md)

</div>

---

## Play It

The fastest way in is the game: **[play Beyond Vibe Coding](https://syedanasquadri.github.io/Beyond-Vibe-Coding/play)**.

You take one app from idea to live in nine chapters. Each chapter has short lessons, a challenge, a mission for your own app and a boss round against Patch, an AI helper who is always sure and often wrong. It is free, needs no account and saves your progress in your browser.

The 18 lessons below are the handbook behind the game.

<details>
<summary><strong>Run the site locally</strong></summary>

```bash
cd website
npm ci
npm start      # local site
npm test       # checks the game rules and that every challenge can be solved
```

The game lives in `website/src/game`. Its questions and missions are plain data in `website/src/game/content`.

</details>

---

## Getting Started

New to GitHub, terminals, or building software with AI? Start here—you do **not** need prior programming experience to begin.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. Read the Beginner Orientation</h3>
      <p>Learn how this handbook works, how to avoid getting stuck in endless tutorial loops, and how to use screenshots and AI breakdowns to unblock yourself fast.</p>
      <p><a href="./START-HERE.md"><strong>Open START-HERE.md →</strong></a></p>
    </td>
    <td width="50%" valign="top">
      <h3>2. Pick Your AI Tooling Setup</h3>
      <p>Understand the differences between chat assistants, AI IDEs, and terminal coding agents—and learn how to keep your project portable without vendor lock-in.</p>
      <p><a href="./AI-CODING-AGENTS.md"><strong>Read AI-CODING-AGENTS.md →</strong></a></p>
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
    subgraph S1["Stage 1 · Discover & Design"]
        direction LR
        P1["1. Idea & Product Thinking"] --> P2["2. Requirements & Planning"] --> P3["3. UI/UX & Design"]
    end

    subgraph S2["Stage 2 · Architect & Build"]
        direction LR
        P4["4. System Architecture"] --> P5["5. Project Setup & DB"] --> P6["6. AI Implementation"]
    end

    subgraph S3["Stage 3 · Verify & Ship"]
        direction LR
        P7["7. Debugging & Quality"] --> P8["8. Git & Collaboration"] --> P9["9. Production Deployment"]
    end

    S1 --> S2 --> S3

    classDef stageNode fill:#141416,stroke:#C5A03F,stroke-width:2px,color:#FAFAFA
    classDef midNode fill:#141416,stroke:#FFFFFF,stroke-width:2px,color:#FAFAFA

    class P1,P2,P3,P7,P8,P9 stageNode
    class P4,P5,P6 midNode

    style S1 fill:#09090B,stroke:#C5A03F,stroke-width:1.5px,color:#C5A03F
    style S2 fill:#09090B,stroke:#52525B,stroke-width:1.5px,color:#FAFAFA
    style S3 fill:#09090B,stroke:#C5A03F,stroke-width:1.5px,color:#C5A03F
```

### Curriculum Phase Navigator

| Stage | Phase | Focus & Core Skills | Lessons |
| :--- | :---: | :--- | :--- |
| **Discover & Design** | **01** | **Idea & Product Thinking** — Problems, users, challenging AI, MVP scope | [1.1 Problems & Users](./curriculum/01-idea-and-product-thinking/01-problem-and-users.md) · [1.2 Brainstorming & MVP](./curriculum/01-idea-and-product-thinking/02-brainstorming-and-mvp.md) |
| **Discover & Design** | **02** | **Requirements & Planning** — User stories, acceptance criteria, task breakdown | [2.1 Requirements & Stories](./curriculum/02-requirements-and-planning/01-requirements-and-user-stories.md) · [2.2 Development Plan](./curriculum/02-requirements-and-planning/02-development-plan-and-task-breakdown.md) |
| **Discover & Design** | **03** | **UI/UX & Design** — User journeys, wireframes, avoiding generic AI UI | [3.1 Journeys & Wireframes](./curriculum/03-ui-ux-and-design/01-user-journeys-and-wireframes.md) · [3.2 Design Direction](./curriculum/03-ui-ux-and-design/02-design-direction-and-ai-design.md) |
| **Architect & Build** | **04** | **System Design & Architecture** — Tech stacks, folders, auth vs. authorization | [4.1 Apps & Tech Stacks](./curriculum/04-system-design-and-architecture/01-how-apps-work-and-tech-stack.md) · [4.2 Structure, Auth & ADRs](./curriculum/04-system-design-and-architecture/02-project-structure-auth-and-adrs.md) |
| **Architect & Build** | **05** | **Project Setup** — Terminal, packages, `.env`, Git/GitHub, SQLite & Postgres | [5.1 Env & Packages](./curriculum/05-project-setup/01-dev-environment-terminal-and-packages.md) · [5.2 Git & Project Init](./curriculum/05-project-setup/02-git-github-and-creating-the-project.md) · [5.3 Database Setup](./curriculum/05-project-setup/03-setting-up-your-database.md) |
| **Architect & Build** | **06** | **AI-Assisted Implementation** — Inspect first, vertical slices, code review | [6.1 Inspect, Plan & Scope](./curriculum/06-ai-assisted-implementation/01-inspect-plan-and-scope.md) · [6.2 Vertical Slices & Review](./curriculum/06-ai-assisted-implementation/02-vertical-slices-and-code-review.md) |
| **Verify & Ship** | **07** | **Debugging & Quality** — Stack traces, logs, root cause, tests & security | [7.1 Root-Cause Debugging](./curriculum/07-debugging-and-quality/01-errors-logs-and-root-cause-debugging.md) · [7.2 Testing & Security](./curriculum/07-debugging-and-quality/02-testing-code-review-and-security-basics.md) |
| **Verify & Ship** | **08** | **Git & Collaboration** — Feature branches, meaningful commits, small PRs | [8.1 Branches, Commits & PRs](./curriculum/08-git-and-collaboration/01-branches-commits-and-pull-requests.md) |
| **Verify & Ship** | **09** | **Deployment** — Production DBs, env vars, live verification & maintenance | [9.1 Production & Deploying](./curriculum/09-deployment/01-production-environments-and-deploying.md) · [9.2 Live Smoke Tests](./curriculum/09-deployment/02-verifying-and-maintaining-live-apps.md) |

---

## Prompts, Templates & Practical Projects

Beyond the 18 lessons, this handbook includes reusable engineering tools you copy directly into your own projects:

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Contextual Prompts</h3>
      <p>19 structured prompts across all 9 phases—enforcing context, boundaries, inspect-first habits, screen breakdowns, and verification.</p>
      <p><a href="./prompts/README.md"><strong>Open Prompt Library →</strong></a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Document Templates</h3>
      <p>Copy-ready Markdown templates for PRDs, Architecture Docs, Feature Plans, Bug Reports, and Test Plans stored right inside your repo.</p>
      <p><a href="./templates/README.md"><strong>Browse Templates →</strong></a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Practical Projects</h3>
      <p>Three progressive 9-phase walkthroughs: a single-user Habit Tracker, a multi-user Bookmark Vault, and a real-time WebSocket Chat app.</p>
      <p><a href="./practical-projects/README.md"><strong>Explore Walkthroughs →</strong></a></p>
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

</details>

---

## Mandatory Rules vs. Recommended Practices

Throughout **Beyond Vibe Coding**, you will see two clear levels of guidance:

> [!CAUTION]
> **Mandatory Rules** are non-negotiable engineering safeguards: never paste passwords or API keys into public code or AI prompts, never accept AI changes without inspecting diffs and testing behavior, and always enforce authentication and ownership checks on the server.

> [!TIP]
> **Recommended Practices** are proven habits and conventions that keep projects clean and easy to maintain—such as specific folder structures, Architecture Decision Records, vertical slices, or hosting choices. Adapt recommended practices as you gain experience.
