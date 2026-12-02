[Handbook Home](./README.md) · [Start Here](./START-HERE.md) · **AI Agents** · [Curriculum](./curriculum/README.md) · [Prompts](./prompts/README.md) · [Templates](./templates/README.md) · [Projects](./practical-projects/README.md) · [Glossary](./GLOSSARY.md)

---

# Choosing and Using AI Coding Agents (Without Vendor Lock-In)

![Vendor Neutral](https://img.shields.io/badge/Tooling-Vendor%20Neutral-C5A03F?style=flat-square) ![Portable](https://img.shields.io/badge/Context-Markdown%20Docs-C5A03F?style=flat-square)

<div align="center">
  <img src="./assets/ai-collaboration-loop.png" alt="How You and Your AI Coding Agent Work Together" width="100%" />
</div>

AI coding tools evolve rapidly. New models, editors, and terminal agents appear every few months. If you tie your entire workflow to one specific company's button clicks or proprietary format, you get stuck whenever pricing changes, limits hit, or a better tool arrives.

This guide teaches you how to choose an AI coding agent that fits your needs and how to keep your project **portable** across any tool.

---

## 1. The Three Categories of AI Coding Tools

Most AI coding tools fall into one of three categories. You do not need all three—often one primary tool plus an optional chat window is enough.

### Category A: Browser Chat Assistants
Examples of this category include general web chat interfaces from major AI providers.

- **How they work:** You type messages in a web browser, paste snippets or documents, and copy responses back into your files.
- **Best for:** Phases 1–4 (brainstorming, challenging assumptions, drafting PRDs, comparing tech stacks, reviewing architecture).
- **Limitations:** They cannot see your full project folder automatically, run terminal commands, or edit multiple files directly.

### Category B: AI-Powered Code Editors (IDEs)
An **IDE** (Integrated Development Environment) is a code editor with extra developer tools built in. AI-powered IDEs embed an agent directly into a sidebar inside the editor.

- **How they work:** The agent can read files in your open project folder, propose multi-file edits (showing you a visual diff of what changed), and often run terminal commands with your approval.
- **Best for:** Beginners in Phases 5–9 because you can visually see your files on the left, the code in the middle, and the agent conversation on the right.
- **Limitations:** Some editor features are tied to a specific subscription or built-in workspace layout.

### Category C: Terminal / CLI Coding Agents
A **CLI** (Command-Line Interface) agent runs inside your computer's terminal window.

- **How they work:** You launch the agent from your project directory. It reads files, searches code, runs tests, and edits files based on your text instructions.
- **Best for:** Developers comfortable with the terminal, focused bug fixing, automated test runs, and working alongside any plain editor.
- **Limitations:** Less visual at first for complete beginners because diffs and file trees appear as text in the terminal.

---

## 2. How to Choose Your Starting Setup

As a beginner, prioritize **clarity and visibility** over hype:

1. **Can you clearly see what files the agent wants to change before it saves them?**
   Look for tools that show a **diff** (highlighted additions and deletions) or ask for confirmation before running commands.
2. **Can it run inside your local project folder?**
   Avoid tools that lock your source code inside a proprietary cloud-only builder where you cannot easily export standard files or use Git.
3. **Does it have a free tier or predictable starter plan?**
   Start small. You do not need expensive enterprise plans to learn software engineering workflows.
4. **Does it let you choose or switch models when needed?**
   Flexibility helps you compare results if one model gets stuck on a bug.

**Recommended practice for beginners:** Start with one AI-powered IDE (or a standard code editor paired with a terminal coding agent) so you can watch files change in real time and review every edit.

---

## 3. How to Avoid Vendor Lock-In (4 Portable Habits)

Regardless of which AI agent you use today, follow these **recommended practices** so you can switch tools tomorrow in five minutes:

### Habit 1: Store Your Context in Plain Markdown Files
Do not leave your product specs, task lists, or architecture decisions trapped inside an AI chat history. Save them in your project repository:
- `docs/prd.md` (What you are building)
- `docs/architecture.md` (How the system is structured)
- `docs/plan.md` (Current tasks and status)

When you switch tools or start a fresh conversation, you simply tell the new agent: *"Read `docs/prd.md` and `docs/architecture.md` before proposing changes."*

### Habit 2: Keep Rules in Standard Project Instructions
Many tools support a plain Markdown instructions file in the project root (such as `AGENTS.md` or tool-specific rule files). Keep your core engineering rules—like *"inspect files before editing"*, *"never invent APIs"*, and *"write tests for new endpoints"*—in plain language you can copy anywhere.

### Habit 3: Use Git Early and Often
Your version history lives in **Git** and **GitHub**, not inside an AI tool's "undo" button. If an agent messes up a feature, `git diff` and `git checkout` work identically no matter which AI generated the code.

### Habit 4: Own Your Deployment and Hosting Accounts
Never let an AI platform host your database or production domain under an opaque wrapper you cannot access directly. Keep your code in your own GitHub repository and deploy to standard hosting providers you control.

---

## 4. Universal Safety Rules for Every AI Coding Agent

These are **mandatory rules** regardless of vendor:

1. **Never grant blind "auto-approve everything" permissions on destructive commands.** Always review terminal commands that delete files (`rm`), reset Git history (`git reset --hard`, `git push --force`), or modify production databases.
2. **Require "Inspect First" behavior.** Never let an agent edit files it has not read first.
3. **Keep tasks small.** Long, sprawling chat threads cause AI agents to forget earlier constraints ("context drift"). Start a fresh conversation for each distinct feature or bug, pointing back to your Markdown docs.
4. **Verify outside the agent's summary.** An agent saying *"Everything is working now"* is a hypothesis, not proof. Run the app or test suite yourself.

---

## Next Step

Ready to start building your engineering mindset? Head to [Phase 1, Lesson 1: Identifying Problems and Users](./curriculum/01-idea-and-product-thinking/01-problem-and-users.md).

