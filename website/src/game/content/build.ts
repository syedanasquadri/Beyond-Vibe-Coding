import type {Chapter} from '../types';
import {lines} from '../logic';
import {atLeastWords, lineCount, picked, repoUrl} from './checks';

const bullets = (value: string) => lines(value).map((l) => `- ${l}`).join('\n');
const base = '/docs/curriculum';

export const BUILD_CHAPTERS: Chapter[] = [
  {
    id: 4,
    title: 'See how apps work inside',
    stage: 'Build',
    promise: 'Understand the four parts of every app, and who is allowed to touch what.',
    reward: 'You can see behind your app\'s screen.',
    lessons: [
      {title: 'How apps work and tech stacks', path: `${base}/system-design-and-architecture/how-apps-work-and-tech-stack`},
      {title: 'Structure, auth and decisions', path: `${base}/system-design-and-architecture/project-structure-auth-and-adrs`},
    ],
    learn: [
      {
        title: 'Your app is a restaurant',
        body: [
          'The frontend is the dining room: everything a visitor sees. The API is the waiter, carrying requests back and forth.',
          'The backend is the kitchen, where the rules are checked. The database is the pantry, where things stay overnight.',
        ],
        challenge: {
          kind: 'order',
          id: 'c4-l1',
          prompt: 'A student taps "Post". Follow the request from the screen to the place it is stored.',
          items: ['Frontend: the student taps Post', 'API: carries the item to the server', 'Backend: checks the name isn\'t empty', 'Database: stores the item'],
          why: 'Then the answer travels all the way back, and the new post appears on the screen.',
        },
      },
      {
        title: 'Who are you, and what may you touch?',
        body: [
          'Authentication checks who you are, like showing a ticket at the door of a concert.',
          'Authorization checks what you may do, like whether that ticket lets you go backstage. Your app needs both, and the server has to check them.',
        ],
        challenge: {
          kind: 'sort',
          id: 'c4-l2',
          prompt: 'Which question is each check answering?',
          buckets: ['Who are you?', 'What may you do?'],
          items: [
            {text: 'Entering your college email and password', bucket: 0, why: 'Authentication: proving who you are.'},
            {text: 'Only the finder can close this post', bucket: 1, why: 'Authorization: you are known, but is this post yours?'},
            {text: 'Signing in with Google', bucket: 0, why: 'Authentication: Google vouches for who you are.'},
            {text: 'Only admins can delete any post', bucket: 1, why: 'Authorization: the same login, with different rights.'},
          ],
        },
      },
      {
        title: 'Choose boring tools',
        body: [
          'Your tech stack is simply the tool you choose for each part.',
          'Popular tools that have been around for years have better docs and more answers online, and AI knows them better. Save your energy for your product.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c4-l3',
          prompt: 'You\'re building a notes app for yourself, on one laptop. Which setup fits?',
          options: [
            {text: 'One project with a small database file', ok: true, why: 'SQLite is one file. Nothing extra to install or pay for.'},
            {text: 'Separate servers for every part of it', why: 'That helps big teams with millions of users. You have one user: you.'},
            {text: 'The framework that launched last month', why: 'Few docs, few answers, and AI will guess because it has barely seen it.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'sort',
      id: 'c4-p',
      says: 'I put everything in the frontend. One place, so simple!',
      prompt: 'Anyone can open the browser tools and read the frontend. Where does each thing belong?',
      buckets: ['Frontend', 'Backend', 'Database'],
      items: [
        {text: 'The "Post" button', bucket: 0, why: 'Visitors see it and tap it.'},
        {text: 'Checking that this post is yours', bucket: 1, why: 'A check in the browser can be skipped. The server has the final word.'},
        {text: 'The list of every item ever posted', bucket: 2, why: 'It has to survive a restart.'},
        {text: 'The secret key for sending email', bucket: 1, why: 'In the frontend, anyone could copy it.'},
        {text: 'The "Nothing yet" message', bucket: 0, why: 'It is something the visitor reads.'},
        {text: 'Who posted which item', bucket: 2, why: 'A fact about the data, stored next to the item.'},
      ],
    },
    mission: {
      intro: 'Decide what your app stores and who may change it.',
      file: 'docs/architecture.md',
      fields: [
        {id: 'thing', label: 'What is the main thing your app stores?', type: 'text', placeholder: 'Found item', check: (v) => (v.trim().length >= 3 ? null : 'Name one thing, such as a note, a booking or an item.')},
        {id: 'columns', label: 'What do you need to know about each one?', help: 'One detail per line, 3 or more.', type: 'lines', placeholder: 'name\nplace\ndate\nposted by', check: lineCount(3, 15, 'details')},
        {id: 'rule', label: 'Who may change or delete one?', type: 'pick', options: ['Only the person who made it', 'The person who made it, and an admin', 'There is only one user, so no login'], check: picked},
        {id: 'decision', label: 'Where will you store it, and why?', help: 'A small file database suits one user. PostgreSQL suits many.', type: 'area', placeholder: 'SQLite, because only I use it', check: atLeastWords(5, 'Add your reason. Future you will want to know.')},
      ],
      toMarkdown: (a) =>
        `# Architecture\n\n## What we store: ${a.thing}\n\n${bullets(a.columns)}\n\n## Who may change it\n\n${a.rule}. The server checks this on every request, never only the screen.\n\n## Decision: storage\n\n${a.decision}\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c4-b1',
        says: 'I hid the delete button from other students. Perfectly secure!',
        prompt: 'Is it?',
        crash: 'All 212 posts deleted by one bored student.',
        options: [
          {text: 'Yes, nobody can click what they can\'t see', why: 'Requests can be sent without any button at all.'},
          {text: 'Yes, if the button is hidden on phones too', why: 'Hiding it in more places doesn\'t lock anything.'},
          {text: 'No, the server has to check who owns the post', ok: true, why: 'Hiding a button is politeness. A server check is a lock.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c4-b2',
        says: 'To load your posts, the browser just sends userId=123. Neat!',
        prompt: 'What happens if someone changes it to 124?',
        crash: 'You are now looking at someone else\'s account.',
        options: [
          {text: 'They see another student\'s private data', ok: true, why: 'So the server must take the user from the login session, not from the browser\'s word.'},
          {text: 'They get an error, because 124 isn\'t them', why: 'Only if the server checks. Here it just believes the number.'},
          {text: 'Nothing, because ids are hard to guess', why: '123, 124, 125. Not very hard.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c4-b3',
        says: 'I invented my own way to scramble passwords! Nobody has ever seen it before!',
        prompt: 'What should you use instead?',
        crash: 'Every password leaked. They were only backwards.',
        options: [
          {text: 'The same idea, with more scrambling on top', why: 'Homemade security fails in ways you can\'t see until it is too late.'},
          {text: 'A well-known login library or provider', ok: true, why: 'Experts have attacked it for years, so you don\'t have to find out the hard way.'},
          {text: 'Plain passwords, in a database nobody knows about', why: 'Databases leak. Passwords must never be stored as plain text.'},
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Set up your workshop',
    stage: 'Build',
    promise: 'Get an empty app running on your laptop and saved safely on GitHub.',
    reward: 'Your app runs for the first time.',
    lessons: [
      {title: 'Terminal and packages', path: `${base}/project-setup/dev-environment-terminal-and-packages`},
      {title: 'Git, GitHub and your project', path: `${base}/project-setup/git-github-and-creating-the-project`},
      {title: 'Setting up your database', path: `${base}/project-setup/setting-up-your-database`},
    ],
    learn: [
      {
        title: 'The black window is just a chat',
        body: [
          'The terminal is a text box for talking to your computer. Four commands cover most days.',
          'pwd means "where am I?", ls means "what is here?", cd means "go in there", and npm run dev starts many web apps.',
        ],
        challenge: {
          kind: 'terminal',
          id: 'c5-l1',
          prompt: 'Try it. This one is pretend, so you can\'t break anything.',
          steps: [
            {goal: 'Ask what is in this folder', accept: /^ls( -\w+)?$|^dir$/i, answer: 'ls', output: 'found-it   holiday-photos   notes.txt'},
            {goal: 'Go into the found-it folder', accept: /^cd \.?\/?found-it\/?$/i, answer: 'cd found-it', output: ''},
            {goal: 'Start the app', accept: /^npm (run dev|start)$/i, answer: 'npm run dev', output: 'Ready on http://localhost:3000'},
          ],
          why: 'localhost means "this computer". Only you can see it until chapter 9.',
        },
      },
      {
        title: 'Secrets live in .env',
        body: [
          'Passwords and keys go in a file called .env. It stays on your laptop and never goes to GitHub.',
          'You share .env.example instead. It has the same names, with fake values. A file called .gitignore tells Git what to leave behind.',
        ],
        challenge: {
          kind: 'sort',
          id: 'c5-l2',
          prompt: 'What goes to GitHub, and what stays home?',
          buckets: ['GitHub', 'Stays home'],
          items: [
            {text: '.env', bucket: 1, why: 'Your real passwords are in there.'},
            {text: '.env.example', bucket: 0, why: 'It only has names and fake values, so it helps the next person.'},
            {text: 'node_modules', bucket: 1, why: 'Thousands of files that anyone can download again.'},
            {text: 'README.md', bucket: 0, why: 'It tells people what your project is.'},
            {text: '.gitignore', bucket: 0, why: 'The whole project needs to follow the same list.'},
          ],
        },
      },
      {
        title: 'Git is your save button',
        body: [
          'A commit is like saving in a game. If the next level goes badly, you can go back to it.',
          'GitHub keeps a copy online, so a broken laptop doesn\'t end your project. Save the clean starter before you change anything.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c5-l3',
          prompt: 'Why commit the empty starter app before adding anything?',
          options: [
            {text: 'GitHub needs a commit before you can log in', why: 'Logging in has nothing to do with commits.'},
            {text: 'You get a working point you can always return to', ok: true, why: 'And if something breaks, you know your change caused it, not the setup.'},
            {text: 'It makes the app start faster', why: 'Commits don\'t change how your app runs.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'spot',
      id: 'c5-p',
      says: 'Everything is ready to upload! I\'ll just press the button...',
      prompt: 'Wait! Look at what Patch is about to send to GitHub. Tap every line that must not go.',
      file: 'git status',
      lines: [
        {text: 'Changes to be committed:'},
        {text: '  new file:   README.md'},
        {text: '  new file:   package.json'},
        {text: '  new file:   .env', bad: 'Your real database password. Once it is public, deleting it isn\'t enough. You have to change the password.'},
        {text: '  new file:   .env.example'},
        {text: '  new file:   docs/prd.md'},
        {text: '  new file:   data/app.db', bad: 'Your local test data. It belongs on your laptop.'},
        {text: '  new file:   src/index.js'},
      ],
      why: 'One look at git status before every commit takes three seconds. It is the cheapest safety check you will ever do.',
    },
    mission: {
      intro: 'Time to leave this page. Open your editor, set up your real project, then come back. Your place is saved.',
      file: 'docs/setup.md',
      fields: [
        {id: 'repo', label: 'Your GitHub repository', help: 'Public or private both work. Only public ones can be checked.', type: 'repo', placeholder: 'https://github.com/your-name/your-app', check: repoUrl},
        {id: 'start', label: 'Which command starts your app?', type: 'text', placeholder: 'npm run dev', check: (v) => (v.trim().length >= 3 ? null : 'Write the exact command you typed.')},
      ],
      todo: [
        'The starter page opens on localhost',
        '.env is listed in .gitignore',
        'My plan, design and architecture files are in a docs folder',
        'I ran git status before my first commit',
        'I can see my project on GitHub',
      ],
      toMarkdown: (a) =>
        `# Setup\n\n**Repository:** ${a.repo}\n\n1. Copy \`.env.example\` to \`.env\` and fill in your own values.\n2. Start the app with \`${a.start}\`.\n\nNever commit \`.env\`. Run \`git status\` before every commit.\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c5-b1',
        says: 'Oops, the password went to public GitHub. I deleted the file, so we\'re safe!',
        prompt: 'Are we?',
        crash: 'A stranger is using your database.',
        options: [
          {text: 'Yes, deleted means gone', why: 'Git remembers every version. That is its whole job.'},
          {text: 'No, change the password right away', ok: true, why: 'It is still in the history, and bots scan GitHub for keys all day. Treat it as stolen.'},
          {text: 'Yes, if nobody opened the page', why: 'You can\'t know that. Assume someone did.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c5-b2',
        says: 'The app won\'t start! I\'ll try the same command 14 more times.',
        prompt: 'What does this error tell you?',
        code: 'npm error code ENOENT\nnpm error Could not read package.json\nnpm error path /Users/you/package.json',
        crash: 'Attempt 14 failed too.',
        options: [
          {text: 'Node.js is broken and must be installed again', why: 'Node is fine. It even told you where it looked.'},
          {text: 'You are in the wrong folder', ok: true, why: 'It looked for package.json in your home folder. Use cd to go into the project first.'},
          {text: 'The internet connection is too slow', why: 'Nothing here mentions a network. Read the path.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c5-b3',
        says: 'I made the database tables by hand. It works on this laptop, so we\'re done!',
        prompt: 'What will go wrong later?',
        crash: 'relation "items" does not exist',
        options: [
          {text: 'Tables made by hand are slower', why: 'They run at the same speed. The problem shows up on another computer.'},
          {text: 'Nothing, because the tables are in GitHub now', why: 'GitHub stores your files, not your database.'},
          {text: 'The live database will be empty, with no recipe to rebuild it', ok: true, why: 'A migration file is that recipe. Keep it in Git, and any database can be built in seconds.'},
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Build with AI, stay in charge',
    stage: 'Build',
    promise: 'Direct AI to build one feature, and read what it did before you accept it.',
    reward: 'Your app starts working.',
    lessons: [
      {title: 'Inspect, plan and scope', path: `${base}/ai-assisted-implementation/inspect-plan-and-scope`},
      {title: 'Vertical slices and review', path: `${base}/ai-assisted-implementation/vertical-slices-and-code-review`},
    ],
    learn: [
      {
        title: 'Brief it like a contractor',
        body: [
          'You would not hand a builder a hammer and say "surprise me". You show the drawings, agree on the job and say what not to touch.',
          'A strong prompt has four parts: what to read, what to build, what to leave alone, and how you will check it.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c6-l1',
          prompt: 'Which prompt will give you the fewest surprises?',
          options: [
            {text: 'Build the item feature. Be very careful and write clean code', why: '"Careful" isn\'t a boundary. It can still change every file you have.'},
            {text: 'You are a senior engineer with 20 years of experience. Add items', why: 'A fancy title doesn\'t tell it what you want.'},
            {text: 'Read docs/prd.md. Add the item form only. Show me a plan first', ok: true, why: 'Context, a clear limit, and a pause before any code changes.'},
          ],
        },
      },
      {
        title: 'Ask for a plan before code',
        body: [
          'Reading a plan takes 30 seconds. Undoing a messy change can take an evening.',
          'Look for anything you didn\'t ask for: new libraries, renamed files or "small improvements".',
        ],
        challenge: {
          kind: 'spot',
          id: 'c6-l2',
          prompt: 'You asked only for the "post an item" form. Tap the steps that go too far.',
          file: 'Patch\'s plan',
          lines: [
            {text: '1. Add the item table to the schema'},
            {text: '2. Add an endpoint to create an item'},
            {text: '3. Replace the database with a newer one', bad: 'A huge change that nobody asked for.'},
            {text: '4. Build the form and connect it'},
            {text: '5. Redesign the home page while I\'m here', bad: 'Outside the job. It also makes the diff much harder to read.'},
            {text: '6. Show a message when the name is empty'},
          ],
          why: 'You caught both before a single line of code was written.',
        },
      },
      {
        title: 'You can review code before you can write it',
        body: [
          'A diff shows what changed: green lines were added, red lines were removed. You don\'t need to know every word.',
          'Ask five things. Were only the right files changed? Are the names clear? Any passwords or fake data? What if the input is empty? Was anything rewritten for no reason?',
        ],
        challenge: {
          kind: 'choice',
          id: 'c6-l3',
          prompt: 'You don\'t understand 15 lines in the diff. What now?',
          options: [
            {text: 'Accept it, since the app still runs', why: 'It runs today. When it breaks, nobody will know why, including you.'},
            {text: 'Ask for a plain English explanation, then decide', ok: true, why: 'That is how you learn your own app. Each time, there is a little less you don\'t know.'},
            {text: 'Reject it and ask for shorter code', why: 'Short code can be confusing too. Understand it first.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'spot',
      id: 'c6-p',
      says: 'Done! I tested everything and it works perfectly.',
      prompt: 'You asked for an endpoint that saves a found item. Tap the 3 lines you would not accept.',
      file: 'src/routes/items.js',
      lines: [
        {text: '+ app.post("/api/items", async (req, res) => {'},
        {text: '+   const { name, place } = req.body;'},
        {text: '+   if (!name) return res.status(400).json({ error: "Add a name" });', bad: 'A name made of spaces gets through. It needs name.trim().'},
        {text: '+   const key = "my-real-key-123";', bad: 'A secret key written in the code. It belongs in .env.'},
        {text: '+   const item = await db.items.create({ name, place });'},
        {text: '+   res.status(201).json(item);'},
        {text: '+ });'},
        {text: '  // src/components/Header.jsx'},
        {text: '- <header className="top">'},
        {text: '+ <header className="top rainbow">', bad: 'Nobody asked for a new header. Ask Patch to undo it.'},
      ],
      why: 'It said "works perfectly", and it had three problems. That is why you read the diff.',
    },
    mission: {
      intro: 'Write the prompt for your first real feature. Give it to your AI tool, then review what comes back.',
      file: 'docs/first-prompt.md',
      fields: [
        {id: 'objective', label: 'What should it build?', help: 'One feature from your plan.', type: 'text', placeholder: 'Add the form and endpoint to create an item', check: atLeastWords(5, 'Be a little more exact about the feature.')},
        {id: 'touch', label: 'What may it change?', type: 'text', placeholder: 'The item model, endpoint and form', check: atLeastWords(3, 'Name the parts it may touch.')},
        {id: 'avoid', label: 'What must it leave alone?', type: 'text', placeholder: 'Login and the home page', check: atLeastWords(2, 'Name at least one thing. This is your boundary.')},
        {id: 'proof', label: 'How will you check it yourself?', type: 'area', placeholder: 'Add one, refresh, and see it. Try an empty name too.', check: atLeastWords(8, 'Describe what you will click and what you should see.')},
      ],
      todo: [
        'I read the plan before any code was written',
        'I looked at every changed file',
        'My data is still there after a refresh',
        'I can explain how one new function works',
      ],
      toMarkdown: (a) =>
        `# First feature prompt\n\n\`\`\`text\nRead docs/prd.md, docs/design-direction.md and docs/architecture.md.\nLook at the existing code before you suggest anything.\n\nObjective:\n${a.objective}\n\nYou may change:\n${a.touch}\n\nDo NOT touch:\n${a.avoid}\nDo not add new libraries or leave fake data or secrets in the code.\n\nI will check it like this:\n${a.proof}\n\nFirst show me a short plan with the files you will change.\nWait for my approval before editing anything.\n\`\`\`\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c6-b1',
        says: 'There was a tiny bug, so I\'m switching the whole app to a new database!',
        prompt: 'How do you answer?',
        crash: 'Two databases. Neither has your data.',
        options: [
          {text: 'Stop. Show me the exact error first', ok: true, why: 'Most bugs are two wrong lines, not the wrong database.'},
          {text: 'Go ahead, the new one is probably better', why: 'You would swap one small bug for twenty new ones.'},
          {text: 'Do it, but keep the old one as well', why: 'Now you have two things to fix.'},
        ],
      },
      {
        kind: 'order',
        id: 'c6-b2',
        says: 'I can do all the steps at the same time. Watch!',
        prompt: 'Slow Patch down. Put one feature in a safe order.',
        crash: 'Something broke, and nobody knows which part.',
        items: ['Agree on the plan', 'Build and check the backend', 'Connect the screen to it', 'Read the diff and test it', 'Commit'],
        why: 'When something breaks, you only have one small step to look at.',
      },
      {
        kind: 'choice',
        id: 'c6-b3',
        says: 'We\'ve been chatting for 80 messages. What was the rule about the header again?',
        prompt: 'Patch is losing track. What helps most?',
        crash: 'The header is a rainbow again.',
        options: [
          {text: 'Repeat all the rules in capital letters', why: 'Louder isn\'t clearer. The chat is simply too long.'},
          {text: 'Keep going, since it knows the project by now', why: 'Long chats make AI forget the early rules first.'},
          {text: 'Start a fresh chat that reads your docs folder', ok: true, why: 'One chat per feature. Your docs are the memory.'},
        ],
      },
    ],
  },
];
