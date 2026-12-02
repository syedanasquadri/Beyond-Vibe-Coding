[Handbook Home](../../README.md) · [Curriculum](../README.md) · **Phase 03: UI/UX & Design** · Lesson 3.1

# Lesson 3.1: User Journeys, Screen Inventory, and Wireframes

![Phase 03](https://img.shields.io/badge/Phase%2003-UI%2FUX%20%26%20Design-7C3AED?style=flat-square) ![Stage](https://img.shields.io/badge/Stage%201%20%C2%B7%20Discover%20%26%20Design-0F172A?style=flat-square)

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
- Map a clear **user journey** from start to finish.
- List the exact **screens** (pages or views) your MVP needs.
- Sketch rough **wireframes** before touching colors, fonts, or code.

---

## 2. Why Does It Matter?

> [!IMPORTANT]
> If you jump straight into asking an AI agent to build your interface, it will invent extra sidebars, unnecessary pop-ups, and confusing navigation menus. Mapping the user journey and sketching wireframes first forces you to see your app through a first-time user's eyes—while changes still cost 30 seconds on paper instead of 3 hours of rewritten code.

---

## 3. Simple Explanation for a Complete Beginner

- **A User Journey** is the step-by-step story of someone accomplishing one goal in your app (e.g., *"Opens app -> sees empty state -> adds first habit -> checks it off -> sees progress"*).
- **A Screen Inventory** is simply a numbered list of every distinct screen or view in your MVP. Most simple MVPs only need **1 to 4 screens**!
- **A Wireframe** is a rough, black-and-white box sketch showing *what goes where* on each screen—headings, inputs, buttons, lists—without worrying about colors, icons, or fancy styling. You can draw it on paper, in a simple drawing tool, or even using plain text boxes (ASCII diagrams).

---

## 4. Practical Example

For our **Daily Habit Tracker**:

**User Journey (First-Time Visit):**
1. User opens the app at `/`.
2. Sees a friendly **empty state**: *"No habits yet. Add one small habit to track today."*
3. Types `"Read 10 pages"` into the input box and clicks **Add**.
4. Sees `"Read 10 pages"` appear in Today's List (`0 / 1 completed`).
5. Clicks the checkbox next to it -> it marks complete (`1 / 1 completed`).

**Screen Inventory (MVP):**
1. **Today Screen (`/`):** Header with today's date + progress count, quick "Add habit" input, list of today's habits with check/delete controls.
*(Notice we do NOT need a separate "Settings", "Profile", or "Analytics" screen for MVP!)*

**Text Wireframe of Today Screen (`/`):**
```text
+----------------------------------------------------+
|  Daily Focus                     Tue, Dec 2   [1/3]|
+----------------------------------------------------+
|  [ Add a daily habit...              ] [ + Add ]   |
+----------------------------------------------------+
|  [x] Read 10 pages                          [Del]  |
|  [ ] Walk 20 minutes                        [Del]  |
|  [ ] Drink 2L water                         [Del]  |
+----------------------------------------------------+
|  (Empty state when 0 items:                        |
|   "Start with 1-3 simple habits for today.")       |
+----------------------------------------------------+
```

---

## 5. Step-by-Step Instructions

1. **Walk through each User Story** from Phase 2 and write down the numbered steps a user clicks/types from opening the app to completing the goal.
2. **Include "non-ideal" states** in your journey:
   - What does the screen look like when there is **no data yet** (empty state)?
   - What happens **while data is loading** (loading state)?
   - What happens when **something goes wrong** (error state)?
3. **Create a Screen Inventory**: list every unique screen and which user stories live on each screen. Combine screens wherever possible.
4. **Sketch a low-fidelity wireframe** for each screen on paper, a whiteboard, or text boxes. Focus strictly on layout hierarchy and clarity.
5. **Ask AI to critique the flow** using the prompt below to catch missing buttons, dead ends, or confusing steps.

---

## 6. Ready-to-Use AI Prompt

```text
Context:
I am designing the user experience for my MVP before writing code.
Here are my MVP User Stories and my draft User Journey + Screen Inventory:
[Paste your user stories, user journey steps, and screen list or text wireframes]

Objective:
Review my user journey and wireframes for clarity, missing steps, and unnecessary complexity.

Boundaries:
- Do NOT generate HTML, CSS, React code, or visual color themes yet.
- Do NOT suggest extra features outside my MVP.

Expected Output:
1. Any dead ends, missing buttons (like "Cancel", "Back", or "Delete"), or confusing transitions in my user journey.
2. Missing UI states I forgot to plan (empty state, loading state, validation error state).
3. Suggestions to merge or simplify screens if there are too many.
```

---

## 7. What to Expect from the AI Agent

| Good Response | Warning Sign |
| :--- | :--- |
| The AI spots missing practical details—like *"Where does the user go if they accidentally add a typo?"* or *"You have a separate 'Add Item' page, which adds an extra click; put that form inline at the top of the main screen."* | The AI immediately outputs Tailwind/React code or suggests adding a multi-tab navigation bar when you only have two screens. Ignore the code and stick to the layout critique. |

---

## 8. What You Must Personally Verify

- [ ] **Can a complete stranger tell what to click first in 3 seconds?**
- [ ] **Have you planned all four screen states** (Normal, Empty, Loading, Error)?
- [ ] **Is every screen strictly necessary?** If a screen only holds two fields, consider putting it inline or in a simple panel instead of a whole new page.

---

## 9. Common Mistakes

1. **Designing only the "full" screen:** Beginners design a list with 10 fake items, forgetting that a real new user starts with **zero** items!
2. **Too many screens too early:** Extra pages mean extra routing, extra back buttons, and extra places for users to get lost.
3. **Focusing on colors before structure:** Pretty colors cannot rescue a confusing layout. Fix the wireframe first.

---

## 10. Small Practical Exercise

1. Write out the primary **User Journey** (numbered steps) for your own MVP.
2. Create a **Screen Inventory** (aim for 1–4 screens max).
3. Sketch a quick **wireframe** (on paper or as text boxes) for your main screen, explicitly showing both the **Normal state** and the **Empty state**.
4. Run the prompt above and refine your sketch based on any gaps the AI caught.

---

<details>
<summary><strong>Completed the exercise? Track your progress</strong></summary>

Check off this lesson in [PROGRESS-CHECKLIST.md](../../PROGRESS-CHECKLIST.md) once you have verified every step in Section 8.

</details>

| Previous | Curriculum | Next |
| :--- | :---: | ---: |
| [← Previous: 2.2 Creating a Development Plan and Breaking Down Tasks](../02-requirements-and-planning/02-development-plan-and-task-breakdown.md) | [Curriculum Index](../README.md) | [Next: 3.2 Design Direction, AI Design Tools, and Avoiding Generic UI →](./02-design-direction-and-ai-design.md) |
