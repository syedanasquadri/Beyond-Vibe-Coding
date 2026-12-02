[Handbook Home](../../README.md) · [Curriculum](../README.md) · **Phase 01: Idea & Product Thinking** · Lesson 1.2

# Lesson 1.2: Brainstorming Solutions, Challenging AI, and Defining the MVP

![Phase 01](https://img.shields.io/badge/Phase%2001-Idea%20%26%20Product%20Thinking-7C3AED?style=flat-square) ![Stage](https://img.shields.io/badge/Stage%201%20%C2%B7%20Discover%20%26%20Design-0F172A?style=flat-square)

<details>
<summary><strong>Lesson Quick-Jump (10 Sections)</strong></summary>

- [1. What Are We Learning?](#1-what-are-we-learning)
- [2. Why Does It Matter?](#2-why-does-it-matter)
- [3. Simple Explanation for a Complete Beginner](#3-simple-explanation-for-a-complete-beginner)
- [4. Practical Example](#4-practical-example)
- [5. Step-by-Step Instructions](#5-step-by-step-instructions)
- [6. Ready-to-Use AI Prompt](#6-ready-to-use-ai-prompt)
- [7. What to Expect from the AI Agent](#7-what-to-expect-from-the-ai-agent)
- [8. What You Must Personally Verify](#8-what-you-must-personally-verify)
- [9. Common Mistakes](#9-common-mistakes)
- [10. Small Practical Exercise](#10-small-practical-exercise)

</details>

## 1. What Are We Learning?

In this lesson, you will learn how to:
- Brainstorm practical solutions to your problem statement with AI.
- Challenge AI's assumptions instead of accepting its first idea.
- Define an **MVP (Minimum Viable Product)**.
- Clearly separate **essential features** from **optional "nice-to-have" features**.

---

## 2. Why Does It Matter?

> [!IMPORTANT]
> The #1 reason beginner AI projects fail is trying to build version 5.0 on day one. When you ask AI to brainstorm, it enthusiastically lists logins, notifications, dark mode, social sharing, analytics charts, payment billing, and mobile apps—all at once.
>
> Building too much at once creates complex code that is hard to understand, hard to debug, and almost impossible to finish. Defining a tight **MVP** gives you a small, realistic first version you can actually build, test, and use.

---

## 3. Simple Explanation for a Complete Beginner

An **MVP (Minimum Viable Product)** is **not** a broken or ugly toy. It is the **smallest complete version** of your product that genuinely solves the user's core problem.

Think of transportation:
- If someone needs to get across town faster than walking, a **skateboard or bicycle** is an MVP—it solves the core problem right away.
- Building four separate car wheels without an engine is *not* an MVP; it does not work at all until everything is finished.

To define your MVP, you sort every possible feature into two buckets:
1. **Essential (Must-Have Now):** Without this, the app does not solve the core problem.
2. **Optional / Later (Out of Scope for MVP):** Helpful, fun, or impressive, but the user can still solve their main problem without it today.

---

## 4. Practical Example

Continuing our **Weeknight Dinner Planner** problem:

**AI's first bloated brainstorm:**
- User accounts + social login
- Fridge photo scanning with computer vision
- Grocery delivery API integration
- Calorie & macro nutrition tracker
- Weekly budget graphs and family voting

**Challenging AI's assumptions:**
- *Question to AI:* "Do busy parents really want to take photos of every item in their fridge every Sunday, or is typing 5–8 leftover ingredients faster?"
- *Result:* Typing a short list is faster, less error-prone, and requires zero complex image-recognition setup.

**Final MVP Scope:**
- **Essential (In MVP):**
  1. Enter ingredients on hand (comma-separated text).
  2. Generate 5 simple 30-minute dinner ideas using those ingredients.
  3. Produce one combined missing-ingredients grocery checklist.
- **Out of Scope (Later):**
  - User accounts / login (store locally in the browser for v1).
  - Photo scanning, calorie tracking, grocery delivery, family voting.

---

## 5. Step-by-Step Instructions

1. **Paste your Problem Statement** from Lesson 1.1 into your AI assistant.
2. **Ask for 3 *different* solution approaches**, from ultra-simple to more automated—not just one.
3. **Challenge AI's assumptions** on each option: ask *"What could go wrong with this approach for a real user? What assumes too much effort from the user?"*
4. **Pick the simplest approach** that directly solves the problem.
5. **List all features you imagine**, then ruthlessly cut at least half of them into an **Out of Scope / Later** list. Keep only 3–5 core capabilities for your MVP.

---

## 6. Ready-to-Use AI Prompt

```text
Context:
Here is my validated problem statement:
"[Paste your problem statement from Lesson 1.1]"

Objective:
Help me explore 3 different solution approaches and narrow down a realistic Minimum Viable Product (MVP) that a beginner can build in small steps.

Boundaries:
- Do NOT write code or suggest specific programming frameworks yet.
- Keep the MVP focused on solving the single core problem—avoid logins, payments, analytics, or notifications unless strictly required by the problem statement.

Expected Output:
1. 3 distinct solution options (ranging from simplest/manual-assisted to fuller software) with pros and cons for the user.
2. Challenge your own favorite option: list 3 hidden assumptions that might fail in real life.
3. A proposed MVP split into two clear lists:
   - Essential Features (max 3-5 items)
   - Out of Scope for v1 (Deferred Features)
```

---

## 7. What to Expect from the AI Agent

| Good Response | Warning Sign |
| :--- | :--- |
| The AI presents genuinely different ways to solve the problem (e.g., a simple single-page calculator vs. a saved tracker) and openly points out weak assumptions. | Even when you ask for an MVP, AI frequently sneaks "User authentication and admin dashboard" into the Essential list. Push back immediately if your v1 does not strictly require accounts yet. |

---

## 8. What You Must Personally Verify

- [ ] **Does every "Essential" feature directly serve the Problem Statement?** If you delete an item, does the core solution actually break? If not, move it to "Later."
- [ ] **Did you challenge at least two assumptions?** Never accept AI's favorite idea without asking *"Why might a user quit using this on day two?"*
- [ ] **Is the MVP small enough to explain in 30 seconds?** If it takes three paragraphs to explain what v1 does, it is still too big.

---

## 9. Common Mistakes

1. **Confusing "MVP" with "every feature, just badly built":** A tiny app that works cleanly beats a giant app with 12 half-broken screens.
2. **Adding user login by default:** Accounts, passwords, password resets, and permissions add real complexity. Only include accounts in v1 if multi-device sync or private multi-user data is essential to the problem.
3. **Never writing down what is Out of Scope:** If you don't write down what you are *skipping*, you will accidentally build it anyway in Phase 6 (**scope creep**).

---

## 10. Small Practical Exercise

Take your `problem-statement.md` from Lesson 1.1:
1. Run the prompt above.
2. Challenge one assumption the AI did *not* catch—reply with *"Wait, what happens if the user is offline / on their phone / in a hurry?"*
3. Write a final **MVP Scope** section with **at most 4 Essential Features** and **at least 5 Out-of-Scope Features** saved alongside your problem statement.

---

<details>
<summary><strong>Completed the exercise? Track your progress</strong></summary>

Check off this lesson in [PROGRESS-CHECKLIST.md](../../PROGRESS-CHECKLIST.md) once you have verified every step in Section 8.

</details>

| Previous | Curriculum | Next |
| :--- | :---: | ---: |
| [← Previous: 1.1 Identifying Problems and Users](./01-problem-and-users.md) | [Curriculum Index](../README.md) | [Next: 2.1 Requirements, User Stories, and Acceptance Criteria →](../02-requirements-and-planning/01-requirements-and-user-stories.md) |
