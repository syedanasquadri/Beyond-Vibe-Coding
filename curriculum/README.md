[Handbook Home](../README.md) · [Start Here](../START-HERE.md) · **Curriculum** · [Prompts](../prompts/README.md) · [Templates](../templates/README.md) · [Projects](../practical-projects/README.md) · [Glossary](../GLOSSARY.md)

---

# Curriculum Index

![Curriculum](https://img.shields.io/badge/Curriculum-9%20Phases%20%C2%B7%2018%20Lessons-C5A03F?style=flat-square)
![Order](https://img.shields.io/badge/Approach-Step%20by%20Step-C5A03F?style=flat-square)

This curriculum walks you through all **9 phases** of turning a raw idea into a working, verified, and deployed software application using AI coding agents.

<div align="center">
  <img src="../assets/nine-phase-journey.png" alt="The 9-Phase Software Engineering Journey" width="100%" />
</div>

> [!TIP]
> **Recommended practice:** Go in order from Phase 1 to Phase 9. Each phase builds the foundation that prevents confusion and broken code in later phases.

---

## Every Lesson's 10-Part Structure

<details>
<summary><strong>See the 10 sections included in every lesson</strong></summary>

1. What are we learning?
2. Why does it matter?
3. Simple explanation for a complete beginner
4. Practical example
5. Step-by-step instructions
6. Ready-to-use AI prompt
7. What to expect from the AI agent
8. What you must personally verify
9. Common mistakes
10. Small practical exercise

</details>

---

## Stage 1 · Discover & Design (Phases 1–3)

### Phase 1: Idea and Product Thinking
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [1.1 Identifying Problems, Users, and Problem Statements](./01-idea-and-product-thinking/01-problem-and-users.md) | Spot real pain points and define a specific target user | `problem-statement.md` |
| [1.2 Brainstorming Solutions, Challenging AI, and Defining the MVP](./01-idea-and-product-thinking/02-brainstorming-and-mvp.md) | Stress-test AI suggestions and lock essential vs. out-of-scope features | Tight v1 MVP scope |

### Phase 2: Requirements and Planning
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [2.1 Converting Ideas into Requirements, User Stories, and Acceptance Criteria](./02-requirements-and-planning/01-requirements-and-user-stories.md) | Functional vs. non-functional requirements and yes/no checks | `docs/prd.md` |
| [2.2 Creating a Development Plan and Breaking Down Tasks](./02-requirements-and-planning/02-development-plan-and-task-breakdown.md) | Sequence work into small, independently verifiable tasks | `docs/development-plan.md` |

### Phase 3: UI/UX and Design
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [3.1 User Journeys, Screen Inventory, and Wireframes](./03-ui-ux-and-design/01-user-journeys-and-wireframes.md) | Map user flows, empty/loading/error states, and rough layouts | Screen list + wireframes |
| [3.2 Design Direction, AI Design Tools, and Avoiding Generic UI](./03-ui-ux-and-design/02-design-direction-and-ai-design.md) | Set clear palette, typography, and contrast rules before coding | `docs/design-direction.md` |

---

## Stage 2 · Architect & Build (Phases 4–6)

### Phase 4: System Design and Architecture
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [4.1 How Apps Work (Frontend, Backend, APIs, Databases) and Tech Stacks](./04-system-design-and-architecture/01-how-apps-work-and-tech-stack.md) | Understand core app layers and choose the simplest reliable stack | Selected tech stack |
| [4.2 Project Structure, Authentication vs. Authorization, and Technical Decisions](./04-system-design-and-architecture/02-project-structure-auth-and-adrs.md) | Organize folders, design entities, enforce ownership, log decisions | `docs/architecture.md` |

### Phase 5: Project Setup
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [5.1 Development Environment, IDEs, Terminal, Packages, and Environment Variables](./05-project-setup/01-dev-environment-terminal-and-packages.md) | Terminal basics, package managers, `.gitignore`, and `.env` safety | Verified local tools |
| [5.2 Setting Up Git, GitHub, and Creating the Project](./05-project-setup/02-git-github-and-creating-the-project.md) | Initialize minimal skeleton, connect GitHub, confirm local boot | Clean `main` baseline |
| [5.3 Setting Up Your Database (SQLite, PostgreSQL, Schemas & Migrations)](./05-project-setup/03-setting-up-your-database.md) | Provision SQLite or Postgres, run migrations, verify `/api/health` | Live local/dev database |

### Phase 6: AI-Assisted Implementation
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [6.1 Communicating with Coding Agents: Inspect, Plan, and Scope](./06-ai-assisted-implementation/01-inspect-plan-and-scope.md) | Enforce inspect-before-edit and approve scoped plans first | Scoped feature plans |
| [6.2 Building One Feature at a Time and Reviewing Generated Code](./06-ai-assisted-implementation/02-vertical-slices-and-code-review.md) | Backend -> Frontend -> Verify loop, diff review, explaining code | Working vertical slices |

---

## Stage 3 · Verify & Ship (Phases 7–9)

### Phase 7: Debugging and Quality
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [7.1 Errors, Stack Traces, Logs, Reproduction, and Root-Cause Debugging](./07-debugging-and-quality/01-errors-logs-and-root-cause-debugging.md) | Reproduce reliably, read browser/server logs, fix root causes | Verified bug fixes |
| [7.2 Code Reviews, Testing (Unit, Integration, E2E), and Security Basics](./07-debugging-and-quality/02-testing-code-review-and-security-basics.md) | Automated test layers, security checklists, avoiding over-mocking | `docs/test-plan.md` + tests |

### Phase 8: Git and Collaboration
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [8.1 Branches, Meaningful Commits, Pull Requests, and Small Changes](./08-git-and-collaboration/01-branches-commits-and-pull-requests.md) | Feature branches, meaningful commits, and self-reviewing PR diffs | Clean merged PRs |

### Phase 9: Deployment
| Lesson | Focus | Output |
| :--- | :--- | :--- |
| [9.1 Production Environments, Deploying, Databases, and Environment Variables](./09-deployment/01-production-environments-and-deploying.md) | Cloud hosting, persistent databases, migrations, production secrets | Live `https://` deploy |
| [9.2 Verifying Deployed Applications and Basic Maintenance](./09-deployment/02-verifying-and-maintaining-live-apps.md) | Incognito smoke tests, mobile checks, backups, and safe updates | Verified live product |

---

**Next Stop:** Begin at [Lesson 1.1: Identifying Problems and Users](./01-idea-and-product-thinking/01-problem-and-users.md) or browse [Practical Projects](../practical-projects/README.md).
