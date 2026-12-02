[Handbook Home](../README.md) · [Start Here](../START-HERE.md) · [Curriculum](../curriculum/README.md) · [Prompts](../prompts/README.md) · [Templates](../templates/README.md) · **Projects** · [Glossary](../GLOSSARY.md)

---

# Practical Project Walkthroughs

![Walkthroughs](https://img.shields.io/badge/Projects-3%20Progressive%20Apps-4F46E5?style=flat-square)
![Vendor Neutral](https://img.shields.io/badge/Stack-Flexible%20%26%20Portable-0D9488?style=flat-square)

Reading lessons gives you the concepts; walking through real projects shows how all **9 phases** fit together from a blank folder to a live deployed URL.

> [!NOTE]
> Each walkthrough is **stack-flexible** and **vendor-neutral**—you can follow along using any standard AI coding agent and mainstream web stack (such as Node.js/Express or Python/FastAPI with simple HTML/JS or React).

---

## Progression Path

```mermaid
flowchart LR
    P1["Project 1 · Habit Tracker<br/>Single-User · SQLite · Basic CRUD"] --> P2["Project 2 · Reading Vault<br/>Multi-User Auth · PostgreSQL · Isolation"] --> P3["Project 3 · RoomPulse Chat<br/>WebSockets · Presence · wss:// Hosting"]

    classDef p1 fill:#1E1B4B,stroke:#8B5CF6,stroke-width:2px,color:#F8FAFC
    classDef p2 fill:#0F172A,stroke:#38BDF8,stroke-width:2px,color:#F8FAFC
    classDef p3 fill:#0B1F24,stroke:#2DD4BF,stroke-width:2px,color:#F8FAFC

    class P1 p1
    class P2 p2
    class P3 p3
```

---

## Included Walkthroughs

| Project | Difficulty | Key Concepts Practiced | Walkthrough |
| :--- | :--- | :--- | :--- |
| **Project 1: Daily Focus & Habit Tracker** | Beginner | Tight MVP scoping, wireframing, single-user persistence, date/timezone bug debugging, clean Git commits, simple deployment | [01-habit-and-focus-tracker.md](./01-habit-and-focus-tracker.md) |
| **Project 2: Personal Bookmark & Reading Vault** | Beginner → Intermediate | User accounts, authentication vs. server-side authorization, relational data model, URL validation, integration tests, production database & env vars | [02-bookmark-and-reading-vault.md](./02-bookmark-and-reading-vault.md) |
| **Project 3: RoomPulse — Real-Time Group Chat** | Intermediate | WebSockets vs. HTTP, authenticating live sockets, rooms & broadcasting, online presence, reconnect recovery, XSS/rate-limit guards, `wss://` hosting | [03-realtime-group-chat.md](./03-realtime-group-chat.md) |

---

## How to Use These Walkthroughs

1. **Recommended order:** Start with **Project 1** if this is your very first app, move to **Project 2** for multi-user login & database authorization, and tackle **Project 3** when you are ready for live real-time WebSocket apps.
2. **Don't copy blindly:** At each phase, compare the walkthrough's decisions with what *you* would ask the AI agent, and perform every **What You Must Verify** check yourself.
3. **Use the templates:** Copy [`templates/prd-template.md`](../templates/prd-template.md) and [`templates/architecture-doc-template.md`](../templates/architecture-doc-template.md) into your own project repo as you follow along.
