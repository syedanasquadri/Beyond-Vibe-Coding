# Practical Project Walkthroughs

Reading lessons gives you the concepts; walking through real projects shows how all **9 phases** fit together from a blank folder to a live deployed URL.

Each walkthrough below is **stack-flexible** and **vendor-neutral**—you can follow along using any standard AI coding agent and mainstream web stack (such as Node.js/Express or Python/FastAPI with simple HTML/JS or React).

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

