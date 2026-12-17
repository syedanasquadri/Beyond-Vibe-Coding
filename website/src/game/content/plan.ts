import type {Chapter} from '../types';
import {lines} from '../logic';
import {
  atLeastWords,
  lineCount,
  picked,
  realObstacle,
  specificUser,
  testableCriteria,
} from './checks';

const bullets = (value: string) => lines(value).map((l) => `- ${l}`).join('\n');
const tasks = (value: string) => lines(value).map((l) => `- [ ] ${l}`).join('\n');
const base = '/docs/curriculum';

export const PLAN_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Find a problem worth solving',
    stage: 'Plan',
    promise: 'Turn a vague idea into one page you could explain to a friend.',
    reward: 'Your app has a name and a first sketch.',
    lessons: [
      {title: 'Problems and users', path: `${base}/idea-and-product-thinking/problem-and-users`},
      {title: 'Brainstorming and MVP', path: `${base}/idea-and-product-thinking/brainstorming-and-mvp`},
    ],
    learn: [
      {
        title: 'Start with a problem, not a feature',
        body: [
          'Think of a bakery. You would not buy an oven before knowing who lives nearby and what they can\'t find.',
          'Apps are the same. "An app with AI" is a feature. "I lost my keys and nobody knew where to hand them in" is a problem.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c1-l1',
          prompt: 'Which of these is a real problem?',
          options: [
            {text: 'Students need a dashboard with charts', why: 'A dashboard is already a solution. What are students struggling with?'},
            {text: 'Lost items are posted in ten groups, so owners miss them', ok: true, why: 'You can picture it happening, and it says nothing about screens or code.'},
            {text: 'Colleges don\'t have a modern AI-powered app', why: 'Nobody wakes up annoyed about that. Missing technology is not a problem by itself.'},
          ],
        },
      },
      {
        title: 'Choose someone you can picture',
        body: [
          'An app for everyone usually excites no one. Choose a group small enough that you could find five of them this week.',
          'You can always grow later. Starting narrow just makes every next decision easier.',
        ],
        challenge: {
          kind: 'order',
          id: 'c1-l2',
          prompt: 'Put these users in order, from the vaguest to the clearest.',
          items: ['Everyone', 'People who study', 'College students', 'Hostel students who lost something this week'],
          why: 'The last one is easy to find, easy to talk to and easy to design for.',
        },
      },
      {
        title: 'Build the skateboard first',
        body: [
          'An MVP is the smallest version that really solves the problem. It is small, but it is complete.',
          'If someone needs to cross town, a skateboard helps today. Four car wheels with no engine help nobody.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c1-l3',
          prompt: 'Which first version of a lost and found app is a skateboard?',
          options: [
            {text: 'Post an item, see the list, mark it returned', ok: true, why: 'It is tiny, but a lost bottle can really find its owner.'},
            {text: 'A beautiful login, with the rest coming soon', why: 'That is a car wheel. It looks finished, but nobody gets their bottle back.'},
            {text: 'Half of every feature, finished one by one', why: 'Ten half-built features solve zero problems.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'sort',
      id: 'c1-p',
      says: 'I planned Found It for you! Ten features, all in version 1. Amazing, right?',
      prompt: 'Cut my list down. Does the app fail to solve the problem without it? If it still works, move it to Later.',
      buckets: ['Version 1', 'Later'],
      items: [
        {text: 'Post a found item and where it was', bucket: 0, why: 'Without posts there is nothing to find.'},
        {text: 'AI that matches photos', bucket: 1, why: 'Students can read a list. This is clever, not needed.'},
        {text: 'See the newest items', bucket: 0, why: 'This is how the owner finds their bottle.'},
        {text: 'Points and a leaderboard', bucket: 1, why: 'Fun, but nobody gets their keys back because of points.'},
        {text: 'Log in with a college email', bucket: 0, why: 'Login can usually wait. Here only the finder may close their own post, so the app must know who is who.'},
        {text: 'Chat between students', bucket: 1, why: 'A phone number or room number in the post works for now.'},
        {text: 'Mark your own post as returned', bucket: 0, why: 'Otherwise the list fills up with old items and stops being useful.'},
        {text: 'Admin dashboard', bucket: 1, why: 'You are the only admin. You can look in the database.'},
        {text: 'Campus map', bucket: 1, why: '"Near the library gate" works fine as text.'},
        {text: 'Dark mode', bucket: 1, why: 'Nice to have. It solves nothing on day one.'},
      ],
    },
    mission: {
      intro: 'Now do it for your app. Keep it short. Later chapters use what you write here.',
      file: 'problem-statement.md',
      fields: [
        {id: 'appName', label: 'What is your app called?', type: 'text', placeholder: 'A short name. You can change it later.', check: (v) => (v.trim().length >= 2 ? null : 'Give it any name for now.')},
        {id: 'who', label: 'Who is it for?', type: 'text', placeholder: 'Hostel students who lost something this week', check: specificUser},
        {id: 'goal', label: 'What are they trying to do?', type: 'text', placeholder: 'get it back the same day', check: atLeastWords(3, 'Add a few more words about what they want.')},
        {id: 'obstacle', label: 'What gets in their way?', type: 'text', placeholder: 'posts are spread over ten groups', check: realObstacle},
        {id: 'cost', label: 'What does that cost them?', help: 'Time, money, stress or a missed chance.', type: 'text', placeholder: 'they buy the same thing again', check: atLeastWords(3, 'Say what they lose because of it.')},
        {id: 'workaround', label: 'How do they manage today?', help: 'If nobody tries to solve it, it may not hurt enough.', type: 'text', placeholder: 'asking in every group', check: atLeastWords(2, 'What do they do today, even if it is messy?')},
        {id: 'features', label: 'Version 1', help: 'One per line, 4 at most.', type: 'lines', placeholder: 'Post an item\nSee the list', check: lineCount(1, 4, 'features')},
        {id: 'later', label: 'Not in version 1', help: 'One per line, 5 or more. Writing them down stops you from building them by accident.', type: 'lines', placeholder: 'Chat\nDark mode', check: lineCount(5, 30, 'ideas')},
      ],
      todo: ['I told one real person about this problem and listened to what they said'],
      toMarkdown: (a) =>
        `# ${a.appName}\n\n## Problem\n\n${a.who} struggle to ${a.goal} because ${a.obstacle}, which leads to this: ${a.cost}.\n\n**Today they manage by:** ${a.workaround}\n\n## Version 1\n\n${bullets(a.features)}\n\n## Not in version 1\n\n${bullets(a.later)}\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c1-b1',
        says: 'I added password reset, user roles and an admin panel. Every real app has them!',
        prompt: 'What do you tell Patch?',
        crash: 'Three extra systems, and the list still doesn\'t work.',
        options: [
          {text: 'Good thinking, keep all of it', why: 'Now you have three systems to fix before anyone can post an item.'},
          {text: 'Does version 1 fail without them? If not, they go to Later', ok: true, why: 'That one question protects your whole project.'},
          {text: 'Keep them, but hide the buttons for now', why: 'Hidden code still breaks, and you still have to maintain it.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c1-b2',
        says: 'This idea is brilliant! Users will love it. No need to ask anyone.',
        prompt: 'How do you find out if Patch is right?',
        crash: 'Launch day. Zero visitors.',
        options: [
          {text: 'Ask a second AI to double-check the idea', why: 'Two AIs agreeing is still zero real students.'},
          {text: 'Build it first and see what happens', why: 'That is the slowest and most expensive way to ask a question.'},
          {text: 'Ask a few people who had this problem recently', ok: true, why: 'AI can sharpen your question. Only real people can answer it.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c1-b3',
        says: 'So the plan is: "Found It helps users manage things better". Ready to build?',
        prompt: 'What is wrong with that sentence?',
        crash: 'Nobody knows what this app does.',
        options: [
          {text: 'It is too short for a plan', why: 'Short is good. A plan you can say in 30 seconds is a strong plan.'},
          {text: 'It never says who, or what goes wrong for them', ok: true, why: '"Users" and "things" could mean any app in the world.'},
          {text: 'It doesn\'t mention the technology', why: 'It shouldn\'t yet. Technology comes in chapter 4.'},
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Write a plan AI can follow',
    stage: 'Plan',
    promise: 'Describe one feature so clearly that anyone can tell when it is done.',
    reward: 'Your sketch gets a checklist.',
    lessons: [
      {title: 'Requirements and user stories', path: `${base}/requirements-and-planning/requirements-and-user-stories`},
      {title: 'Development plan', path: `${base}/requirements-and-planning/development-plan-and-task-breakdown`},
    ],
    learn: [
      {
        title: 'Tell the story of one person',
        body: [
          'A user story keeps a feature human: "As a student who found something, I want to post it, so that the owner can collect it."',
          'It has three parts: who, what they want to do, and why. The why stops you from building things nobody asked for.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c2-l1',
          prompt: 'Which one is a useful user story?',
          options: [
            {text: 'As a developer, I want an items table in the database', why: 'That is a task for you. No user ever asked for a table.'},
            {text: 'As a user, I want the app to be good and fast', why: 'Who exactly, and good at what? You could never finish this.'},
            {text: 'As a finder, I want to close my post, so people stop calling me', ok: true, why: 'Who, what and why. You could build and test this today.'},
          ],
        },
      },
      {
        title: 'Decide what "done" means',
        body: [
          'Acceptance criteria are yes or no checks. If every answer is yes, the feature is done.',
          'Without them, "done" means whatever the AI says it means.',
        ],
        challenge: {
          kind: 'sort',
          id: 'c2-l2',
          prompt: 'Could two people test this and always agree?',
          buckets: ['Clear check', 'Too vague'],
          items: [
            {text: 'An empty name shows a message and saves nothing', bucket: 0, why: 'You can try it in five seconds.'},
            {text: 'Posting should feel smooth', bucket: 1, why: 'Smooth for whom? Nobody can answer yes or no.'},
            {text: 'The post is still there after a refresh', bucket: 0, why: 'Refresh and look. Yes or no.'},
            {text: 'Users can manage items', bucket: 1, why: '"Manage" hides four features: add, see, edit and delete.'},
          ],
        },
      },
      {
        title: 'Slice the cake, don\'t bake layers',
        body: [
          'Beginners often build the whole backend, then the whole frontend. Nothing works until the very end.',
          'A vertical slice is one feature all the way through: data, server and screen. You get a working mini-app after the first slice.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c2-l3',
          prompt: 'Which is the best first milestone, once the starter app runs?',
          options: [
            {text: 'Every API endpoint the app will need', why: 'You can\'t use any of it yet, so mistakes stay hidden for days.'},
            {text: 'Post one item and see it in the list', ok: true, why: 'One thin slice that works from screen to database and back.'},
            {text: 'Every screen, using made-up data', why: 'It looks finished, but nothing is connected. That is the hard part.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'order',
      id: 'c2-p',
      says: 'My plan has one step: build everything. Very efficient!',
      prompt: 'Help me out. Put the tasks for Found It in an order where something works at every step.',
      items: [
        'Run the empty starter app',
        'Connect the database and check it',
        'Post an item and see it in the list',
        'Mark your own post as returned',
        'Check it on a phone and add tests',
        'Put it online',
      ],
      why: 'Each task only depends on the ones before it. If something breaks, you know it was the last step.',
    },
    mission: {
      intro: 'Take the most important feature from your version 1 and describe it properly.',
      file: 'docs/prd.md',
      fields: [
        {id: 'want', label: 'Your user wants to...', type: 'text', placeholder: 'post an item I found', check: atLeastWords(3, 'Describe one action they take.')},
        {id: 'soThat', label: '...so that', type: 'text', placeholder: 'the owner can collect it', check: atLeastWords(3, 'Say why it matters to them.')},
        {id: 'criteria', label: 'It is done when', help: 'One yes or no check per line. Include one for when things go wrong.', type: 'lines', placeholder: 'An empty name shows a message\nThe post is there after a refresh', check: testableCriteria},
        {id: 'tasks', label: 'Your build order', help: 'One small task per line. Each should take under an hour.', type: 'lines', placeholder: 'Starter app runs\nDatabase connected', check: lineCount(4, 20, 'tasks')},
      ],
      toMarkdown: (a) =>
        `# ${a.appName ?? 'My app'}: plan\n\n## Main story\n\nAs one of the ${a.who ?? 'users'}, I want to ${a.want}, so that ${a.soThat}.\n\n### Done when\n\n${tasks(a.criteria)}\n\n## Build order\n\n${tasks(a.tasks)}\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c2-b1',
        says: 'The "add item" feature is done! I checked it in my head.',
        prompt: 'What do you look at before you believe it?',
        crash: 'A blank item appears. Then another.',
        options: [
          {text: 'How confident the message sounds', why: 'AI sounds the same whether it is right or wrong.'},
          {text: 'Your own list of checks, one at a time', ok: true, why: 'You wrote down what done means, so nobody else gets to decide.'},
          {text: 'The number of files it changed', why: 'More files is not more finished.'},
        ],
      },
      {
        kind: 'sort',
        id: 'c2-b2',
        says: 'I put every requirement in one pile. Tidy!',
        prompt: 'Split them: what the app does, and how well it does it.',
        crash: 'It works on a laptop. On a phone, half the page is missing.',
        buckets: ['What it does', 'How well'],
        items: [
          {text: 'Students can search items by name', bucket: 0, why: 'An action the user takes.'},
          {text: 'The list fits a phone screen', bucket: 1, why: 'Quality. Easy to forget until a real user opens it.'},
          {text: 'A finder can close a post', bucket: 0, why: 'An action the user takes.'},
          {text: 'A post saves in under a second', bucket: 1, why: 'Speed is about how well it behaves.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c2-b3',
        says: 'Halfway through, I had a better idea! I changed the whole plan in the code.',
        prompt: 'A plan can change. What is the right way?',
        crash: 'The plan says one thing. The app does another.',
        options: [
          {text: 'Never change a plan once it is written', why: 'You will learn things while building. A plan has to be able to change.'},
          {text: 'Let the code be the plan from now on', why: 'Then nobody can say what the app should do, including you.'},
          {text: 'Update the written plan first, then the code', ok: true, why: 'A plan is a living guide. Change it on purpose, not by accident.'},
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Design it before you build it',
    stage: 'Plan',
    promise: 'Decide what goes where, and how it feels, before AI decides for you.',
    reward: 'Your app gets a real screen in your colour.',
    lessons: [
      {title: 'User journeys and wireframes', path: `${base}/ui-ux-and-design/user-journeys-and-wireframes`},
      {title: 'Design direction', path: `${base}/ui-ux-and-design/design-direction-and-ai-design`},
    ],
    learn: [
      {
        title: 'Walk through it like a visitor',
        body: [
          'A user journey is the story of one person reaching one goal, step by step.',
          'Writing it down shows you which screens you really need. Most first versions need between one and four.',
        ],
        challenge: {
          kind: 'order',
          id: 'c3-l1',
          prompt: 'Order the journey of a student who found a bottle.',
          items: ['Opens Found It', 'Taps "I found something"', 'Types the item and the place', 'Sees the post at the top of the list'],
          why: 'Four steps and two screens. No settings page, no profile page.',
        },
      },
      {
        title: 'Design the empty screen',
        body: [
          'Beginners design a list with ten perfect items. Your first real user sees a list with zero.',
          'An empty screen should say what this place is for and what to do next.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c3-l2',
          prompt: 'Which message should an empty list show?',
          options: [
            {text: 'No data', why: 'Is it broken, or just empty? The student can\'t tell, so they leave.'},
            {text: 'Nothing yet. Found something? Post it here', ok: true, why: 'It explains the silence and gives a next step.'},
            {text: 'Welcome to the future of lost property', why: 'It sounds exciting, but nobody knows what to do now.'},
          ],
        },
      },
      {
        title: 'Give AI rules, not adjectives',
        body: [
          '"Make it modern" gives you the same purple page as everyone else. AI fills every gap with the average.',
          'Choose a mood, one background, one text colour and one accent for the most important button. That is already a design direction.',
        ],
        challenge: {
          kind: 'choice',
          id: 'c3-l3',
          prompt: 'Which instruction gives AI a clear design to follow?',
          options: [
            {text: 'White page, dark text, orange only on the main button', ok: true, why: 'Clear enough that you can check whether it listened.'},
            {text: 'Make it stunning, premium and very modern', why: 'Everyone types this, which is why everyone gets the same page.'},
            {text: 'Surprise me with something creative', why: 'You will get a different surprise on every screen.'},
          ],
        },
      },
    ],
    practise: {
      kind: 'sort',
      id: 'c3-p',
      says: 'I designed the home screen! It has everything. Look how full it is!',
      prompt: 'Every box has to earn its place. Does it help a student find or post an item?',
      buckets: ['Keep', 'Remove'],
      items: [
        {text: 'Search box', bucket: 0, why: 'The fastest way to your bottle.'},
        {text: '"Happiness score: 94%"', bucket: 1, why: 'A made-up number. It helps nobody.'},
        {text: 'List of newest items', bucket: 0, why: 'This is the app.'},
        {text: 'Sparkle icons on every card', bucket: 1, why: 'Decoration that fights with the content.'},
        {text: '"I found something" button', bucket: 0, why: 'Without posts, the list dies.'},
        {text: 'Weekly growth chart', bucket: 1, why: 'Interesting to you, useless to someone missing their keys.'},
      ],
    },
    mission: {
      intro: 'Make your design decisions. Watch your app change as you choose.',
      file: 'docs/design-direction.md',
      fields: [
        {id: 'mood', label: 'How should it feel?', type: 'pick', options: ['Calm notebook', 'Friendly and bright', 'Serious and clear', 'Playful'], check: picked},
        {id: 'accent', label: 'Your one accent colour', help: 'Use it for the most important button only.', type: 'swatch', options: ['#ff6b1a', '#e5383b', '#1769e0', '#0b8457', '#b5179e', '#1c2733'], check: picked},
        {id: 'screens', label: 'Your screens', help: 'One per line, 4 at most.', type: 'lines', placeholder: 'List of items\nAdd an item', check: lineCount(1, 4, 'screens')},
        {id: 'emptyText', label: 'What does a new user see when the list is empty?', type: 'text', placeholder: 'Nothing yet. Add your first one here.', check: atLeastWords(5, 'Explain what this place is for and what to do next.')},
      ],
      todo: ['I sketched the main screen on paper, boxes only'],
      toMarkdown: (a) =>
        `# Design direction\n\n- **Mood:** ${a.mood}\n- **Accent colour:** ${a.accent}, only for the most important button\n- **Text:** dark on light, at least 16px\n- **Rule:** every box must help the user finish their task\n\n## Screens\n\n${bullets(a.screens)}\n\n## Empty state\n\n"${a.emptyText}"\n`,
    },
    boss: [
      {
        kind: 'choice',
        id: 'c3-b1',
        says: 'The colours are gorgeous! I\'ll work out where things go later.',
        prompt: 'What should come first?',
        crash: 'Beautiful. Nobody can find the button.',
        options: [
          {text: 'The boxes: what goes where', ok: true, why: 'Pretty colours can\'t rescue a confusing layout.'},
          {text: 'The colours, because people judge those first', why: 'They notice colours first, then leave when they get lost.'},
          {text: 'The logo, so the rest can match it', why: 'Nobody ever found their keys with a logo.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c3-b2',
        says: 'I added Profile, Settings, Analytics, About, Help and News. Six more screens!',
        prompt: 'What does each extra screen really add in version 1?',
        crash: 'Six menus. The user has gone home.',
        options: [
          {text: 'It makes the app look more professional', why: 'Empty pages look unfinished, not professional.'},
          {text: 'Nothing much, since AI can build them quickly', why: 'Building is quick. Testing and fixing six more screens is not.'},
          {text: 'One more place to get lost, and one more to maintain', ok: true, why: 'Keep only the screens on your user\'s journey.'},
        ],
      },
      {
        kind: 'choice',
        id: 'c3-b3',
        says: 'Every page has its own style now. The blue page, the round page, the serious page!',
        prompt: 'How do you stop this from happening again?',
        crash: 'It looks like five different apps.',
        options: [
          {text: 'Fix each page by hand at the end', why: 'You will be fixing it after every new prompt, forever.'},
          {text: 'Write the rules down and give them to Patch every time', ok: true, why: 'That is what docs/design-direction.md is for.'},
          {text: 'Ask Patch to remember your taste', why: 'A new chat starts with an empty memory. A file doesn\'t forget.'},
        ],
      },
    ],
  },
];
