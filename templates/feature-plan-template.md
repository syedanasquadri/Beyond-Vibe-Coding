# Feature Implementation Plan: [Task / Feature Name]

**Related User Story / Task ID:** [e.g., Story 2 / Task 2.1]  
**Branch Name:** `feat/[short-kebab-name]`  
**Status:** Proposed | Approved | Completed

---

## 1. Goal (1–2 Sentences)
*What exact behavior does this feature add, and which Acceptance Criteria does it satisfy?*

- [Describe goal]

---

## 2. Existing Files Inspected
*List the files read BEFORE planning edits so nothing relies on guesses.*

- `[path/to/existing/file]` — [What it currently does]
- `[path/to/existing/file2]` — [What it currently does]

---

## 3. Planned File Changes (Scoped Only to This Task)

| File Path | Action (Create / Modify) | Purpose |
| :--- | :--- | :--- |
| `[src/...]` | Create / Modify | [Specific change] |
| `[tests/...]` | Create / Modify | [Specific test coverage] |

**Out of Scope (Will NOT Touch):**
- [Unrelated files, styles, or modules explicitly left untouched]

---

## 4. Step-by-Step Changes

### Step A: Backend & Data Changes (if applicable)
- Data model / migration changes: [None or describe fields]
- Endpoint / service logic: [Method, path, validation rules, authorization check]

### Step B: Frontend Integration (if applicable)
- UI changes (matching `docs/design-direction.md`): [Components/forms updated]
- States handled:
  - [ ] Empty state
  - [ ] Loading state
  - [ ] Validation / server error state

---

## 5. Edge Cases & Security Checks
- [ ] Empty or whitespace-only input rejected cleanly
- [ ] Unexpected server/network failure displays user-friendly message
- [ ] Server-side ownership/authorization verified (if multi-user)

---

## 6. Verification Plan (How We Confirm It Works)
1. Automated test command(s): `[e.g., npm test]`
2. Manual browser / API checks:
   - [ ] Happy path works end-to-end
   - [ ] Invalid input check shows proper error
   - [ ] Refreshing the page preserves expected state

