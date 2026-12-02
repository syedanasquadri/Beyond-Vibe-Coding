# Product & Planning Prompts (Phases 1–2)

Use these prompts while clarifying the problem, narrowing your MVP, writing your PRD, and breaking work into small tasks.

---

## Prompt 1: Stress-Test Problem Statement & Target User

```text
Context:
I am exploring an application idea before choosing features or technology.
- Target user: [who experiences the problem]
- Situation: [when and where the pain happens]
- Current workaround: [what they do today without my app]
- Draft problem statement: [2-3 sentences]

Objective:
Act as a critical product reviewer and challenge weak assumptions in my problem definition.

Boundaries:
- Do NOT suggest UI screens, features, or code yet.
- Do NOT flatter the idea—be honest about unclear assumptions.

Expected Output:
1. 3 specific weaknesses or blind spots in my target user or problem statement.
2. 3 real-world validation questions I should answer (or ask potential users).
3. One sharper, narrower rewrite of my problem statement.
```

---

## Prompt 2: Challenge Solutions & Lock MVP Scope

```text
Context:
Validated problem statement: "[paste problem statement]"

Objective:
Compare 3 distinct ways to solve this problem and help me define a tight Minimum Viable Product (MVP).

Boundaries:
- Keep v1 small enough for a beginner to build incrementally.
- Exclude logins, payments, analytics dashboards, and notifications unless strictly required to solve the core problem.
- Do NOT suggest programming languages or frameworks yet.

Expected Output:
1. 3 solution approaches (simplest to fuller) with user pros/cons.
2. 3 hidden assumptions in the recommended option that might fail in real use.
3. MVP Scope split strictly into:
   - Essential Features (max 3-5)
   - Explicitly Out of Scope for v1
```

---

## Prompt 3: Refine PRD, User Stories & Acceptance Criteria

```text
Context:
Here is my Problem Statement, MVP Scope, and initial User Stories:
[paste draft PRD]

Objective:
Convert these into clear Functional Requirements, Non-Functional Requirements, and testable Acceptance Criteria.

Boundaries:
- Do NOT add features outside the MVP Scope.
- Replace vague words ("fast", "intuitive", "easy") with observable yes/no checks.
- Do NOT write code or database schemas yet.

Expected Output:
1. Refined User Stories with 3-5 yes/no Acceptance Criteria each (including empty/invalid input and page-refresh behavior).
2. 4-5 practical Non-Functional Requirements (mobile layout, responsiveness, clear errors, basic privacy).
3. Missing edge cases I forgot to specify.
```

---

## Prompt 4: Break PRD into Small Vertical-Slice Tasks

```text
Context:
Here is my approved PRD (`docs/prd.md`):
[paste PRD]

Objective:
Break the MVP into an ordered Development Plan with small, sequential Milestones and Tasks.

Boundaries:
- Prefer vertical slices (one complete feature end-to-end) over building all backend first and all frontend last.
- Each task must be small enough to implement, inspect, and verify independently.
- Do NOT write code yet.

Expected Output:
A Markdown checklist grouped into Milestones. Each task must list:
- Task ID & title
- Scope (what gets built)
- Dependencies (prior tasks required)
- Verification check (how I will confirm it works)
```

---

**Navigation:** [Prompts Index](./README.md) | [Next: Design & Architecture Prompts →](./02-design-and-architecture-prompts.md)

