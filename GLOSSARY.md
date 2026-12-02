[Handbook Home](./README.md) · [Start Here](./START-HERE.md) · [Curriculum](./curriculum/README.md) · [Prompts](./prompts/README.md) · [Templates](./templates/README.md) · [Projects](./practical-projects/README.md) · **Glossary**

---

# Technical Glossary for Beginners

![Reference](https://img.shields.io/badge/Reference-Technical%20Glossary-18181B?style=flat-square) ![Audience](https://img.shields.io/badge/Level-Plain%20English-111111?style=flat-square)

Whenever you see an unfamiliar word in a lesson or an AI agent's response, look it up here. Terms are grouped alphabetically for quick scanning.

---

### A
- **Acceptance Criteria:** A checklist of specific, testable conditions that a feature must satisfy to be considered "done."
- **API (Application Programming Interface):** A structured set of rules and endpoints that allows two pieces of software (for example, your frontend and backend) to talk to each other.
- **ADR (Architecture Decision Record):** A short document explaining an important technical choice you made, what alternatives you considered, and why you chose that option.
- **Authentication:** Verifying *who* a user is (for example, logging in with an email and password).
- **Authorization:** Checking *what* an authenticated user is allowed to do (for example, ensuring User A cannot delete User B's notes).

### B
- **Backend:** The part of an application that runs on a server (out of sight of the user's browser). It handles business logic, authentication, security checks, and reading/writing to the database.
- **Branch (Git):** A separate, parallel line of work in your repository. You create a branch to build a feature or fix a bug safely without breaking the `main` working version.
- **Bug:** Unexpected or broken behavior where the application does not do what it was designed to do.

### C
- **CLI (Command-Line Interface):** A text-based way to interact with your computer or tools by typing commands into a terminal rather than clicking icons.
- **Client:** Any device or program (like a web browser or mobile app) that requests data or actions from a server.
- **Commit (Git):** A saved snapshot of changes in your project with a short message describing *what* changed and *why*.
- **CRUD:** The four basic operations on stored data: **C**reate, **R**ead, **U**pdate, and **D**elete.

### D
- **Database:** An organized system for storing data permanently so it does not disappear when the user closes the browser or restarts the server.
- **Dependency:** Pre-written code (a library or package) created by others that your project relies on so you do not have to build everything from scratch.
- **Deployment:** The process of putting your finished (or updated) application onto a live server on the internet so real users can access it.
- **Diff:** A side-by-side or line-by-line comparison showing exactly what lines were added, modified, or deleted in a file.

### E
- **End-to-End (E2E) Test:** An automated test that simulates a real user clicking through your whole application from start to finish (browser -> backend -> database).
- **Endpoint:** A specific URL path on a backend API where the frontend sends requests (for example, `POST /api/tasks` to create a task).
- **Environment Variable:** A configuration value stored outside your code (often in a local `.env` file or hosting dashboard), used for things that change per environment or must stay secret, like database URLs and API keys.

### F
- **Framework:** A structured toolkit (like React, Next.js, Django, or FastAPI) that provides common building blocks and conventions for building apps faster.
- **Frontend:** The visual part of an application that runs inside the user's browser or mobile device—buttons, forms, layouts, and colors.
- **Functional Requirement:** Something specific the system must *do* (for example, "Users can export their monthly expenses as a CSV file").

### G
- **Git:** A version control tool installed on your computer that tracks every change made to your project files over time.
- **GitHub:** An online platform that hosts Git repositories, making it easy to back up code, review changes, and collaborate.

### H
- **HTTP / HTTPS:** The communication protocol web browsers and servers use to exchange data. HTTPS encrypts the traffic so others on the network cannot read it.

### I
- **IDE (Integrated Development Environment):** A code editor with built-in features like a file explorer, terminal, error highlighting, and often AI coding assistants.
- **Integration Test:** An automated test that checks whether two or more parts of your app work together properly (for example, checking that an API endpoint actually saves a record to a test database).

### L
- **Local Environment (Localhost):** Your own computer running the app privately during development, usually accessed at an address like `http://localhost:3000`.
- **Log:** A chronological text record of events, warnings, or errors printed by your application while it runs.

### M
- **Migration (Database):** A versioned script that safely updates your database structure (for example, adding a new column to a table) without losing existing data.
- **MVP (Minimum Viable Product):** The smallest version of your product that still solves the user's core problem reliably, allowing you to learn from real use before building extras.

### N
- **Non-Functional Requirement:** How well the system must perform or behave (for example, page load speed, mobile responsiveness, security, or accessibility).

### P
- **Package Manager:** A tool (like `npm` for JavaScript or `pip` for Python) that installs, updates, and tracks your project's dependencies.
- **PRD (Product Requirements Document):** A clear written document describing what problem a product solves, who it is for, what features are included in the MVP, and what is out of scope.
- **Production Environment:** The live version of your application used by real people, running on cloud servers rather than your personal laptop.
- **Pull Request (PR):** A formal request on GitHub to merge changes from a feature branch into the `main` branch, allowing for diff inspection and review first.

### R
- **Regression:** When fixing one bug or adding a new feature accidentally breaks something that used to work.
- **Repository (Repo):** A project folder tracked by Git, containing all your files, documentation, and change history.
- **Root Cause:** The underlying reason a bug happens—not just the surface symptom.

### S
- **Schema:** The blueprint defining how data is structured in a database (tables, columns, data types, and relationships).
- **Scope Creep:** Gradually adding unplanned features during development, causing delays, confusion, and messy code.
- **Server:** A computer (often rented in a cloud data center) that stays online 24/7 to listen for requests and run your backend or serve your frontend.
- **Smoke Test:** A quick check after deploying an app to verify the main pages load, login works, and nothing is visibly broken.
- **Stack Trace:** A detailed error report showing the exact chain of files and line numbers your program was running when it crashed.

### T
- **Tech Stack:** The combination of programming languages, frameworks, and databases chosen to build an application.
- **Terminal:** A text window on your computer where you type commands to navigate folders, run scripts, use Git, and start servers.

### U
- **UI (User Interface):** The visual screens, buttons, typography, and controls a user interacts with.
- **Unit Test:** A small, fast automated test that checks a single function or isolated piece of logic (for example, testing a function that calculates a discount).
- **User Journey:** The step-by-step path a person takes through your app to accomplish a goal, from opening it to completing the task.
- **User Story:** A short, plain-language description of a feature written from the user's perspective (*"As a [user], I want [action], so that [benefit]"*).
- **UX (User Experience):** How easy, logical, clear, and pleasant the application feels to use overall.

### V
- **Validation:** Checking that incoming data (like a form submission or API request) matches expected rules before saving or processing it.
- **Vertical Slice:** Building one complete feature end-to-end (database -> backend -> frontend -> test) before moving on to the next feature, rather than building all of the backend first and all of the frontend later.

### W
- **Wireframe:** A rough, low-detail sketch of a screen's layout showing where content and buttons go, without worrying about colors or fonts yet.

