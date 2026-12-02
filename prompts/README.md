# Reusable Contextual Prompts Library

These prompts are designed for real software engineering workflows—never generic one-liners like *"Build me an app."*

---

## The Contextual Prompting Anatomy

Every strong prompt in this library follows **7 core principles**:

1. **Context:** Tell the agent what project this is and point it to your Markdown docs (`docs/prd.md`, `docs/architecture.md`).
2. **Objective:** State the single task or decision you need right now.
3. **Boundaries:** Tell the agent what *not* to touch, add, or invent (prevent scope creep and unwanted refactoring).
4. **Inspect First:** Require the agent to read relevant files before proposing or editing code.
5. **Expected Output:** Define the exact format you want back (plan, diff summary, test list, or diagnosis).
6. **Verification:** Ask the agent how *you* can independently verify the result works.
7. **Review Before Continuing:** Never chain 5 tasks blindly—review each output before moving on.

---

## Prompt Collections

| Collection | Phases Covered | File |
| :--- | :--- | :--- |
| **Product & Planning** | Phases 1–2 | [01-product-and-planning-prompts.md](./01-product-and-planning-prompts.md) |
| **Design & Architecture** | Phases 3–4 | [02-design-and-architecture-prompts.md](./02-design-and-architecture-prompts.md) |
| **Implementation & Understanding** | Phases 5–6 (includes Unblock & Screen Breakdown) | [03-implementation-prompts.md](./03-implementation-prompts.md) |
| **Debugging, Testing, Git & Deploy** | Phases 7–9 | [04-debugging-testing-and-review-prompts.md](./04-debugging-testing-and-review-prompts.md) |

---

## Mandatory Safety Reminders

- **Never paste real passwords, API keys, `.env` contents, or private user data** into prompts.
- **Keep prompts vendor-neutral:** Store your project context in repo Markdown files so any AI assistant or coding agent can pick up cleanly.

