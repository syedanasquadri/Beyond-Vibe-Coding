# Build With AI

> **Build real-world software applications using AI coding agents—while thinking and working like an actual software engineer.**

[![Self-Paced](https://img.shields.io/badge/Format-Self--Paced%20Guide-2ea44f)](#how-to-use-this-repository)
[![Beginner Friendly](https://img.shields.io/badge/Level-Complete%20Beginner-0969da)](#who-this-is-for)
[![Vendor Neutral](https://img.shields.io/badge/AI%20Tools-Vendor%20Neutral-6f42c1)](./AI-CODING-AGENTS.md)

**Build With AI** is a free, self-paced, practical learning repository for people who want to turn real ideas into working software using AI coding agents—without blindly copying and pasting code they do not understand.

---

## Table of Contents

- [Who This Is For](#who-this-is-for)
- [What This Repository Is (and Is Not)](#what-this-repository-is-and-is-not)
- [Core Teaching Philosophy](#core-teaching-philosophy)
- [The 9-Phase Engineering Roadmap](#the-9-phase-engineering-roadmap)
- [Repository Map](#repository-map)
- [How to Use This Repository](#how-to-use-this-repository)
- [Mandatory Rules vs. Recommended Practices](#mandatory-rules-vs-recommended-practices)

---

## Who This Is For

This resource is built for you if you:

- Have little or no prior programming experience.
- Have concrete ideas for applications you want to build.
- Want to use AI coding agents (like IDE agents, terminal agents, or chat assistants) to write the code.
- Want to **understand what the AI is building**, make sound product and engineering decisions, and ship software that actually works reliably.

---

## What This Repository Is (and Is Not)

| This Repository **IS** | This Repository **IS NOT** |
| :--- | :--- |
| A practical, step-by-step engineering workflow for building real apps with AI | A traditional programming syntax or computer science theory course |
| A structured curriculum from raw idea to live, deployed application | A random collection of "magic" one-line AI prompts |
| Focused on understanding, reviewing, testing, and owning your software | A no-code drag-and-drop tool tutorial |
| A free, self-paced learning resource | An open-source software project seeking community pull requests |

---

## Core Teaching Philosophy

**AI is your implementation assistant. You are the product owner and engineering decision-maker.**

An AI coding agent can type code much faster than a human, but it does not understand your users, your business goals, or the real-world consequences of a broken feature or leaked password. When you hand over decision-making to AI, projects collapse into tangled code that breaks every time you add a feature.

Throughout every lesson, you will practice six core habits:

1. **Think before prompting** — Clarify the problem and user need before asking AI to write anything.
2. **Understand before implementing** — Know what a feature is supposed to do and how the pieces connect.
3. **Plan before coding** — Break work into small, reviewable steps instead of asking for an entire app at once.
4. **Review before accepting** — Read what the AI changed and ask it to explain anything unclear.
5. **Test before shipping** — Verify behavior yourself with real inputs, edge cases, and automated checks.
6. **Never blindly trust AI-generated code** — AI sounds confident even when it makes mistakes, invents features, or introduces security bugs.

---

## The 9-Phase Engineering Roadmap

```text
[1. Idea & Product] ──▶ [2. Requirements & Plan] ──▶ [3. UI/UX & Design]
                                                             │
[6. AI Implementation] ◀── [5. Project Setup] ◀── [4. System Architecture]
        │
        ▼
[7. Debugging & Quality] ──▶ [8. Git & Collaboration] ──▶ [9. Deployment]
```

| Phase | Focus | Lessons |
| :--- | :--- | :--- |
| **Phase 1** | **Idea & Product Thinking** | [01: Problems & Users](./curriculum/01-idea-and-product-thinking/01-problem-and-users.md) · [02: Brainstorming & MVP](./curriculum/01-idea-and-product-thinking/02-brainstorming-and-mvp.md) |
| **Phase 2** | **Requirements & Planning** | [01: Requirements & User Stories](./curriculum/02-requirements-and-planning/01-requirements-and-user-stories.md) · [02: Development Plans & Task Breakdown](./curriculum/02-requirements-and-planning/02-development-plan-and-task-breakdown.md) |
| **Phase 3** | **UI/UX & Design** | [01: User Journeys & Wireframes](./curriculum/03-ui-ux-and-design/01-user-journeys-and-wireframes.md) · [02: Design Direction & AI Design](./curriculum/03-ui-ux-and-design/02-design-direction-and-ai-design.md) |
| **Phase 4** | **System Design & Architecture** | [01: How Apps Work & Tech Stacks](./curriculum/04-system-design-and-architecture/01-how-apps-work-and-tech-stack.md) · [02: Structure, Auth & Decisions](./curriculum/04-system-design-and-architecture/02-project-structure-auth-and-adrs.md) |
| **Phase 5** | **Project Setup** | [01: Dev Environment, Terminal & Packages](./curriculum/05-project-setup/01-dev-environment-terminal-and-packages.md) · [02: Git, GitHub & Creating the Project](./curriculum/05-project-setup/02-git-github-and-creating-the-project.md) · [03: Setting Up Your Database](./curriculum/05-project-setup/03-setting-up-your-database.md) |
| **Phase 6** | **AI-Assisted Implementation** | [01: Inspect, Plan & Scope Tasks](./curriculum/06-ai-assisted-implementation/01-inspect-plan-and-scope.md) · [02: Vertical Slices & Code Review](./curriculum/06-ai-assisted-implementation/02-vertical-slices-and-code-review.md) |
| **Phase 7** | **Debugging & Quality** | [01: Errors, Logs & Root-Cause Debugging](./curriculum/07-debugging-and-quality/01-errors-logs-and-root-cause-debugging.md) · [02: Testing, Reviews & Security Basics](./curriculum/07-debugging-and-quality/02-testing-code-review-and-security-basics.md) |
| **Phase 8** | **Git & Collaboration** | [01: Branches, Commits & Pull Requests](./curriculum/08-git-and-collaboration/01-branches-commits-and-pull-requests.md) |
| **Phase 9** | **Deployment** | [01: Production Environments & Deploying](./curriculum/09-deployment/01-production-environments-and-deploying.md) · [02: Verifying & Maintaining Live Apps](./curriculum/09-deployment/02-verifying-and-maintaining-live-apps.md) |

---

## Repository Map

- **[START-HERE.md](./START-HERE.md)** — Your first stop if you have never built software or used GitHub before.
- **[curriculum/](./curriculum/README.md)** — All 18 numbered lessons across the 9 phases of building software.
- **[AI-CODING-AGENTS.md](./AI-CODING-AGENTS.md)** — How to choose, use, and switch between AI coding agents without vendor lock-in.
- **[prompts/](./prompts/README.md)** — Reusable, contextual prompt templates for planning, designing, coding, debugging, and reviewing.
- **[templates/](./templates/README.md)** — Ready-to-use Markdown templates for PRDs, feature plans, architecture docs, bug reports, and test plans.
- **[practical-projects/](./practical-projects/README.md)** — Three progressive end-to-end project walkthroughs (from single-user MVP to real-time WebSockets) applying all 9 phases.
- **[GLOSSARY.md](./GLOSSARY.md)** — Plain-English definitions of technical terms used across the curriculum.
- **[resources/](./resources/README.md)** — Carefully selected free external guides and official documentation.
- **[PROGRESS-CHECKLIST.md](./PROGRESS-CHECKLIST.md)** — A personal checklist to track your progress from Phase 1 to deployment.

---

## How to Use This Repository

1. **Read [START-HERE.md](./START-HERE.md)** to orient yourself and understand how to work through the lessons.
2. **Skim [AI-CODING-AGENTS.md](./AI-CODING-AGENTS.md)** so you know what tools are available without getting locked into one vendor.
3. **Follow the [curriculum](./curriculum/README.md) in order (Phases 1 to 9)** while working on either your own small idea or one of the [practical projects](./practical-projects/README.md).
4. **Keep the [templates](./templates/README.md) and [prompts](./prompts/README.md) open** as working tools—copy them into your own project folder as you build.
5. **Check off milestones in [PROGRESS-CHECKLIST.md](./PROGRESS-CHECKLIST.md)** and look up unfamiliar terms in [GLOSSARY.md](./GLOSSARY.md).

---

## Mandatory Rules vs. Recommended Practices

Throughout these lessons, you will see two categories of guidance:

- **Mandatory Rules** are non-negotiable engineering safeguards (for example: never paste passwords or API keys into public code, never accept AI changes without inspecting or testing them, and always verify authentication checks on the server).
- **Recommended Practices** are proven habits and conventions that make projects easier to manage (for example: using a specific folder layout, writing Architecture Decision Records, or picking a particular hosting provider). You can adapt recommended practices as you gain experience.

