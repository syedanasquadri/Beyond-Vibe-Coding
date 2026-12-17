import type {Chapter} from '../types';
import {atLeastWords, branchName, commitMessage, liveUrl} from './checks';

const base = '/docs/curriculum';

export const SHIP_CHAPTERS: Chapter[] = [
  {
    id: 7,
    title: 'Find bugs before users do',
    stage: 'Ship',
    promise: 'Find the real cause of a bug, and prove your app works.',
    reward: 'Your app passes its first tests.',
    lessons: [
      {title: 'Root-cause debugging', path: `${base}/debugging-and-quality/errors-logs-and-root-cause-debugging`},
      {title: 'Testing and security basics', path: `${base}/debugging-and-quality/testing-code-review-and-security-basics`},
    ],
    learn: [
      {
        title: 'Make it break on purpose',
        body: [
          'A mechanic can\'t fix a rattle they can\'t hear. First find the exact steps that cause the bug every time.',
          'Then you will also know when it is fixed, because the same steps stop causing it.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c7-l1',
          prompt: 'Which bug report can somebody act on?',
          options: [
            {text: 'Adding items doesn\'t work, please fix it soon', why: 'Which item, which page, what happened? AI will have to guess.'},
            {text: 'Type "Keys", tap Post, refresh: it is gone, every time', ok: true, why: 'Anyone can repeat it, so anyone can check the fix.'},
            {text: 'The app sometimes feels strange after posting', why: '"Sometimes" and "strange" are clues, not steps.'},
          ],
        },
      },
      {
        title: 'Scary red text is a map',
        body: [
          'A stack trace shows where the app was when it crashed. Most of its lines are from libraries, so you can skip them.',
          'Read the first line to learn what went wrong. Then find the first line with your own file in it.',
        ],
        challenge: {
          kind: 'spot',
          id: 'c7-l2',
          prompt: 'Tap the line that shows where to look in your own code.',
          file: 'Terminal',
          lines: [
            {text: 'TypeError: Cannot read properties of undefined (reading \'name\')'},
            {text: '    at createItem (src/routes/items.js:18:29)', bad: 'Your file, line 18. Start here.'},
            {text: '    at Layer.handle (node_modules/express/lib/router/layer.js:95:5)'},
            {text: '    at next (node_modules/express/lib/router/route.js:149:13)'},
            {text: '    at processTicksAndRejections (node:internal/process:95:5)'},
          ],
          why: 'The first line said "name" was read from something undefined. Now you know exactly where.',
        },
      },
      {
        title: 'Three sizes of test',
        body: [
          'Think of a bicycle. A unit test squeezes one brake. An integration test checks that the brake stops the wheel. An end-to-end test rides around the block.',
          'For a first app, test the tricky logic, the main endpoints and the one journey that must never break.',
        ],
        challenge: {
          kind: 'sort',
          id: 'c7-l3',
          prompt: 'Which size is each test?',
          buckets: ['Unit', 'Integration', 'End-to-end'],
          items: [
            {text: 'isBlank("   ") returns true', bucket: 0, why: 'One small function by itself.'},
            {text: 'Sending a blank name to the API returns 400', bucket: 1, why: 'The endpoint and its rules, working together.'},
            {text: 'A browser logs in, posts an item and refreshes', bucket: 2, why: 'The whole ride, like a real student.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'spot',
      id: 'c7-p',
      says: 'Closing a post works. I tested it with my own post!',
      prompt: 'Students say their posts keep disappearing. Tap the line that lets it happen.',
      file: 'src/routes/items.js',
      lines: [
        {text: 'app.delete("/api/items/:id", requireLogin, async (req, res) => {'},
        {text: '  const id = req.params.id;'},
        {text: '  await db.query("DELETE FROM items WHERE id = $1", [id]);', bad: 'It deletes any post with that id. It needs: AND user_id = the logged-in user.'},
        {text: '  res.status(204).end();'},
        {text: '});'},
      ],
      why: 'requireLogin asks who you are. Nothing asks whether the post is yours. This is one of the most common holes in AI-written apps.',
    },
    mission: {
      intro: 'Choose three things to test: one that should work, one with bad input, and one that should be refused.',
      file: 'docs/test-plan.md',
      fields: [
        {id: 'testGood', label: 'It works when...', type: 'text', placeholder: 'I add "Keys" and it appears in the list', check: atLeastWords(5, 'Say what you do and what you should see.')},
        {id: 'testBad', label: 'It handles bad input when...', type: 'text', placeholder: 'I add only spaces and get a message', check: atLeastWords(5, 'Try an empty, very long or strange value.')},
        {id: 'testOwner', label: 'It refuses when...', help: 'For a single-user app, test what happens when the server is off.', type: 'text', placeholder: 'Student B tries to delete student A\'s post', check: atLeastWords(5, 'Who tries what, and what should happen?')},
      ],
      todo: [
        'I ran the tests myself and read the number that passed',
        'I opened one test and checked that it tests something real',
        'I searched my code for passwords and keys',
      ],
      toMarkdown: (a) =>
        `# Test plan\n\n| Test | What should happen |\n| :--- | :--- |\n| Works | ${a.testGood} |\n| Bad input | ${a.testBad} |\n| Refused | ${a.testOwner} |\n\nRun every test after each change, and read the result yourself.\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c7-b1',
        says: 'All 12 tests pass! Here\'s one of them.',
        prompt: 'What do you notice?',
        code: 'test("deletes only your own post", () => {\n  expect(true).toBe(true);\n});',
        crash: '12 tests passed. The app is on fire.',
        options: [
          {text: 'It can never fail, so it proves nothing', ok: true, why: 'True is always true. Read what a test checks, not just its green tick.'},
          {text: 'The name is too long for a test', why: 'The name is good. The inside is empty.'},
          {text: 'It looks fine, since it passed', why: 'It would also pass if you deleted the whole app.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c7-b2',
        says: 'I fixed the crash! I just hide the error now.',
        prompt: 'The item still isn\'t saved. What did Patch fix?',
        crash: 'No errors. No data either.',
        options: [
          {text: 'The root cause, because the red text is gone', why: 'The item is still lost. Only the warning is gone.'},
          {text: 'The symptom, and now the real bug is harder to see', ok: true, why: 'Like taping over a warning light. Find out why it wasn\'t saved.'},
          {text: 'Half of it, and the rest will sort itself out', why: 'Bugs don\'t sort themselves out. They wait for launch day.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c7-b3',
        says: 'My first fix didn\'t work, so I added a second and a third on top!',
        prompt: 'What should happen after a fix fails?',
        crash: 'Fix 3 broke what fix 1 broke.',
        options: [
          {text: 'Undo it, then try the next idea on clean code', ok: true, why: 'Otherwise you are debugging your fixes instead of your bug.'},
          {text: 'Keep it, in case it helps a little', why: 'Leftover guesses make the next bug harder to find.'},
          {text: 'Ask for five fixes at once to save time', why: 'If it works, you won\'t know why. If it doesn\'t, good luck.'},
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Work like a team of one',
    stage: 'Ship',
    promise: 'Change your app without ever being scared of breaking it.',
    reward: 'Your app gets a clean history.',
    lessons: [
      {title: 'Branches, commits and pull requests', path: `${base}/git-and-collaboration/branches-commits-and-pull-requests`},
    ],
    learn: [
      {
        title: 'Never scribble on the final copy',
        body: [
          'The main branch is your clean copy, the one that always works. A feature branch is a draft.',
          'If an experiment goes wrong on a branch, you throw the branch away. Main never noticed.',
        ],
        challenge: {
          kind: 'terminal',
          id: 'c8-l1',
          prompt: 'Start a new branch for the search feature.',
          steps: [
            {goal: 'Go to the main branch', accept: /^git (checkout|switch) main$/i, answer: 'git checkout main', output: 'Switched to branch \'main\''},
            {goal: 'Get the latest version', accept: /^git pull( origin main)?$/i, answer: 'git pull', output: 'Already up to date.'},
            {goal: 'Create a branch called feat/search', accept: /^git (checkout -b|switch -c) feat\/search$/i, answer: 'git checkout -b feat/search', output: 'Switched to a new branch \'feat/search\''},
          ],
          why: 'Main first, then pull, then branch. That way you never build on old code.',
        },
      },
      {
        title: 'Leave notes for future you',
        body: [
          'In three months you will ask "why did I change this?" Your commit message is the answer.',
          'Start with a type, such as feat, fix or test, then say what changed. Keep each commit to one idea.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c8-l2',
          prompt: 'Which message will still make sense in three months?',
          options: [
            {text: 'final changes, everything works now', why: 'Which changes? And it is never the final one.'},
            {text: 'fix: refuse item names that are only spaces', ok: true, why: 'You know the type, the place and the reason without opening the code.'},
            {text: 'update items.js, index.js and app.js', why: 'Git already lists the files. It can\'t tell you why.'},
          ],
        },
      },
      {
        title: 'A pull request is a pause',
        body: [
          'A pull request shows everything your branch would change in main, on one page. Even alone, it gives you one calm look before merging.',
          'Keep it small. People read a small change carefully and scroll past a huge one.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c8-l3',
          prompt: 'Which pull request is easiest to check properly?',
          options: [
            {text: '42 files: search, login, new colours and some fixes', why: 'Four changes mixed together. Something will hide in there.'},
            {text: '1 file with 900 changed lines', why: 'One file, but far too much to read with care.'},
            {text: '3 files that add search, with a test', ok: true, why: 'One idea, and proof that it works.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'order',
      id: 'c8-p',
      says: 'I work straight on main. Living dangerously!',
      prompt: 'Show Patch the safe way to add a feature, from start to finish.',
      items: ['Create a branch from main', 'Build the feature and commit it', 'Push the branch to GitHub', 'Open a pull request', 'Read the changed files', 'Merge into main'],
      why: 'Reading comes before merging. That is the whole point of a pull request.',
    },
    mission: {
      intro: 'Choose the next small feature from your plan and take it through a real pull request.',
      file: 'docs/pull-request.md',
      fields: [
        {id: 'branch', label: 'Branch name', type: 'text', placeholder: 'feat/search-items', check: branchName},
        {id: 'commit', label: 'Commit message', type: 'text', placeholder: 'feat: add search to the item list', check: commitMessage},
        {id: 'prWhat', label: 'What does this change for your user?', type: 'text', placeholder: 'Students can search items by name', check: atLeastWords(5, 'Describe it from the user\'s side.')},
        {id: 'prTest', label: 'How did you test it?', type: 'area', placeholder: 'Searched for "keys", then for something that isn\'t there', check: atLeastWords(6, 'Say what you tried and what you saw.')},
      ],
      todo: ['I opened a pull request on GitHub', 'I read every line in "Files changed"', 'I merged it, then pulled main again'],
      toMarkdown: (a) =>
        `# ${a.commit}\n\n**Branch:** \`${a.branch}\`\n\n## What changes\n\n${a.prWhat}\n\n## How I tested it\n\n${a.prTest}\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c8-b1',
        says: 'My pull request says "improvements". Please approve!',
        prompt: 'What do you ask for?',
        crash: 'Merged. The search box is now a calculator.',
        options: [
          {text: 'What changed for users, and how it was tested', ok: true, why: 'Those two answers are what a reviewer needs most.'},
          {text: 'A nicer title, then it can go in', why: 'A title alone doesn\'t tell you whether it works.'},
          {text: 'Nothing, since AI reviewed its own work', why: 'You wouldn\'t let students mark their own exam.'},
        ],
      },
      {
        kind: 'terminal',
        id: 'c8-b2',
        says: 'I saved everything with the message "asdf".',
        prompt: 'Do it properly. Search is finished and ready to save.',
        crash: 'History: asdf, asdf2, asdf final.',
        steps: [
          {goal: 'Check what changed', accept: /^git (status|diff)$/i, answer: 'git status', output: 'modified:   src/routes/items.js\nmodified:   src/components/Search.jsx'},
          {goal: 'Choose the changes to save', accept: /^git add (\.|-A|--all|src\/?.*)$/i, answer: 'git add .', output: ''},
          {goal: 'Commit with a clear message', accept: /^git commit -m ["'](feat|fix)(\([\w-]+\))?: .{8,}["']$/i, answer: 'git commit -m "feat: add search to the item list"', output: '2 files changed, 34 insertions(+)'},
        ],
        why: 'Check, choose, describe. Future you says thank you.',
      },
      {
        kind: 'choice',
        id: 'c8-b3',
        says: 'I merged the pull request! Starting the next feature right now.',
        prompt: 'What did Patch forget?',
        crash: 'Conflict in 11 files.',
        options: [
          {text: 'To delete the main branch', why: 'Please never do that.'},
          {text: 'To pull main, so the laptop has the merged code', ok: true, why: 'The merge happened on GitHub. Your laptop still has yesterday\'s version.'},
          {text: 'To make the next branch from the old branch', why: 'That builds on old code. Branch from a fresh main.'},
        ],
      },
    ],
  },
  {
    id: 9,
    title: 'Launch it for real',
    stage: 'Ship',
    promise: 'Put your app online and have someone else use it.',
    reward: 'Your app is live.',
    lessons: [
      {title: 'Deploying to production', path: `${base}/deployment/production-environments-and-deploying`},
      {title: 'Checking and maintaining live apps', path: `${base}/deployment/verifying-and-maintaining-live-apps`},
    ],
    learn: [
      {
        title: 'Moving out of your laptop',
        body: [
          'Until now, your app closed when you closed your laptop. A host is a computer that stays on and gives your app a public address.',
          'It takes your code from GitHub, builds it, starts it and keeps it running.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c9-l1',
          prompt: 'You send a friend http://localhost:3000. What do they see?',
          options: [
            {text: 'Your app, if they are on the same website', why: 'localhost always means "the computer you are using right now".'},
            {text: 'Nothing, because it points to their own laptop', ok: true, why: 'They need a public https:// address. That is what deploying gives you.'},
            {text: 'Your app, but slower', why: 'It isn\'t slow. It isn\'t there.'},
          ],
        },
      },
      {
        title: 'The server has no .env',
        body: [
          'You kept .env off GitHub, so the host doesn\'t have it. Add the same names in the host\'s environment settings.',
          'Use new values. The live app needs its own database and its own secrets, never the ones from your laptop.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c9-l2',
          prompt: 'It works on your laptop, but the live app crashes as it starts. What do you check first?',
          code: 'Error: DATABASE_URL is not set',
          options: [
            {text: 'Whether the host is a good company', why: 'The host is telling you exactly what is missing.'},
            {text: 'The environment settings on the host', ok: true, why: 'The name is missing there. Add it and deploy again.'},
            {text: 'The .env file, and push it to GitHub', why: 'Never. That would publish your password.'},
          ],
        },
      },
      {
        title: 'Run one order before you open',
        body: [
          'A new restaurant cooks one test meal before letting anyone in. A smoke test does the same for your app.',
          'Use the real link in a private window, so your old login can\'t fool you. Then try it on your phone.',
        ],
        challenge: {
          kind: 'order',
          id: 'c9-l3',
          prompt: 'Order your smoke test.',
          items: ['Open the live link in a private window', 'Create a new account', 'Add one item', 'Refresh and check it is still there', 'Delete the test item'],
          why: 'Five steps and two minutes. Do it after every deploy.',
        },
      },
    ],
    practise: {
      kind: 'order',
      id: 'c9-p',
      says: 'Launch time! I\'ll press all the buttons at once!',
      prompt: 'One at a time, Patch. Put the launch in a safe order.',
      items: ['Create the live database', 'Add the secrets to the host', 'Build the app from main', 'Create the tables with your migration', 'Open the link and run a smoke test', 'Share it with someone'],
      why: 'The app needs a database, secrets and tables before its first visitor. Sharing always comes last.',
    },
    mission: {
      intro: 'This is the one you have been building towards. Put it online, check it, then give it to a real person.',
      file: 'docs/launch-log.md',
      fields: [
        {id: 'liveUrl', label: 'Your live link', type: 'url', placeholder: 'https://your-app.example.com', check: liveUrl},
        {id: 'feedback', label: 'What happened when someone else tried it?', help: 'Watch them without helping. It is hard, and it teaches you the most.', type: 'area', placeholder: 'My roommate couldn\'t find the search box', check: atLeastWords(6, 'Write down one thing you saw or heard.')},
        {id: 'next', label: 'What will you improve first?', type: 'text', placeholder: 'Move the search to the top', check: atLeastWords(3, 'Choose one small thing.')},
      ],
      todo: [
        'It opens in a private window',
        'New data is still there after a refresh',
        'It works on my phone',
        'The browser console shows no red errors',
        'The live app has its own database',
      ],
      toMarkdown: (a) =>
        `# Launch log\n\n**Live at:** ${a.liveUrl}\n\n## First feedback\n\n${a.feedback}\n\n## Next improvement\n\n${a.next}\n\n## After every deploy\n\n- [ ] Opens in a private window\n- [ ] New data survives a refresh\n- [ ] Works on a phone\n- [ ] No red errors in the console\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c9-b1',
        says: 'Build succeeded! Tell everyone we\'re live!',
        prompt: 'The first visitor sees this. What was skipped?',
        code: 'error: relation "items" does not exist',
        crash: 'First visitor. First crash.',
        options: [
          {text: 'Creating the tables in the live database', ok: true, why: 'The tables exist on your laptop only. Run your migration on the live one.'},
          {text: 'Choosing a faster hosting plan', why: 'A faster server would show the same error sooner.'},
          {text: 'Adding some items as examples', why: 'There is no table to put them in yet.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c9-b2',
        says: 'I saved all the data in a file on the server. Then I deployed again!',
        prompt: 'Why did every post disappear?',
        crash: '0 items. There were 340 yesterday.',
        options: [
          {text: 'The file was too big for the server', why: 'Size wasn\'t the problem. The whole disk was replaced.'},
          {text: 'Somebody must have deleted them', why: 'You did, by deploying. The good news is that you know the cause.'},
          {text: 'Many hosts wipe the disk on every deploy', ok: true, why: 'Keep live data in a managed database, or on storage made to last.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c9-b3',
        says: 'A user found a typo! I\'ll fix it straight on the live server. Two seconds!',
        prompt: 'It is only a typo. What do you do?',
        crash: 'The typo is fixed. The login is gone.',
        options: [
          {text: 'Let Patch do it, because it is so small', why: 'The next deploy overwrites it, and nobody knows it ever happened.'},
          {text: 'Branch, fix, check, merge, like always', ok: true, why: 'The same safe path for every change. With practice it takes two minutes.'},
          {text: 'Wait until there are ten typos to fix', why: 'Small fixes are the easiest ones to ship. No need to wait.'},
        ],
      },
    ],
  },
];
