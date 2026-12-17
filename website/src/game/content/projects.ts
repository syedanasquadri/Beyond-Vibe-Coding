import type {Project} from '../types';

const foundIt: Project = {
  id: 'found-it',
  name: 'Found It',
  label: 'Guided project',
  pitch: 'A campus lost and found. Every example in the 9 chapters uses it, so you always have help.',
  items: ['Blue water bottle', 'Casio calculator', 'Hostel keys'],
  seed: {
    appName: 'Found It',
    who: 'College students who lose things on campus',
    goal: 'get a lost item back the same day',
    obstacle: 'found items are posted in ten different WhatsApp groups',
    cost: 'things are never returned and students buy them again',
    workaround: 'Posting in every group and asking the security desk',
    features:
      'Log in with a college email\nPost a found item with where it was found\nSee and search the newest items\nMark your own post as returned',
    later: 'Chat between students\nPhoto matching with AI\nCampus map\nPoints for helpful finders\nAdmin dashboard',
    want: 'post an item I found, with its location',
    soThat: 'the owner can come and collect it',
    criteria:
      'Posting with an empty item name shows a message and saves nothing\nA valid post appears at the top of the list\nThe post is still there after a refresh',
    tasks:
      'Starter app runs on my laptop\nDatabase connected and checked\nPost an item and see it in the list\nSearch the list\nMark my own post as returned\nPhone layout, tests and deploy',
    screens: 'Latest items (with search)\nPost an item\nLog in',
    emptyText: 'Nothing found yet today. Found something? Post it here.',
    thing: 'Found item',
    columns: 'item name\nplace found\ndate found\nstatus\nposted by (user id)',
    decision: 'PostgreSQL, because many students use it at once and each post has an owner',
    objective: 'Add the form and API endpoint to post a found item',
    touch: 'The item model, the items endpoint and the post form',
    avoid: 'Login, search and the home page design',
    proof: 'Post an item, refresh, and see it at the top. An empty name must show a message.',
    testGood: 'Post "Blue bottle, Library" and it appears in the list',
    testBad: 'Post with only spaces as the name and get a clear message',
    testOwner: 'Student B tries to close student A\'s post and is refused',
    branch: 'feat/mark-returned',
    commit: 'feat: let finders mark their own post as returned',
    prWhat: 'Finders can close their own post once the item is returned',
    prTest: 'Closed my own post, then tried with a second account and was refused',
    feedback: 'My roommate posted a bottle in 20 seconds but could not find the search box',
    next: 'Move the search box to the top',
    mood: 'Friendly and bright',
    accent: '#ff6b1a',
    rule: 'Only the person who made it',
    start: 'npm run dev',
  },
};

const borrowBoard: Project = {
  id: 'borrow-board',
  name: 'Borrow Board',
  label: 'Backup idea',
  pitch: 'Students lend each other calculators, lab coats and books, and know who has what.',
  items: ['Scientific calculator', 'Lab coat, size M', 'Maths textbook'],
  seed: {
    appName: 'Borrow Board',
    who: 'First-year students who need lab items for one day',
    goal: 'borrow a lab coat or calculator before class',
    obstacle: 'nobody knows who has a spare one',
    cost: 'they miss the lab or buy something they use twice',
    workaround: 'Asking seniors on the way to class',
    features:
      'Log in with a college email\nList an item I can lend\nAsk to borrow an item\nMark my item as returned',
    later: 'Ratings\nLate fees\nChat\nItem photos\nReminders by email',
  },
};

const whatsOn: Project = {
  id: 'whats-on',
  name: "What's On",
  label: 'Backup idea',
  pitch: 'One list of every club event this week, so nobody finds out the day after.',
  items: ['Robotics demo, 4 pm', 'Open mic, 6 pm', 'Football trials, 7 am'],
  seed: {
    appName: "What's On",
    who: 'Students who want to join club events',
    goal: 'know what is happening this week',
    obstacle: 'posters and Instagram stories are easy to miss',
    cost: 'they hear about events after they are over',
    workaround: 'Following every club page and asking friends',
    features:
      'See this week\'s events in date order\nAdd an event with time and place\nFilter by club\nEdit an event I added',
    later: 'Ticket payments\nCalendar sync\nEvent photos\nComments\nNotifications',
  },
};

const ownIdea: Project = {
  id: 'own',
  name: 'My own idea',
  label: 'Your idea',
  pitch: 'Bring a problem you have noticed. Chapter 1 helps you shrink it into something you can finish.',
  items: ['First item', 'Second item', 'Third item'],
  seed: {},
};

export const PROJECTS: Project[] = [foundIt, ownIdea, borrowBoard, whatsOn];

export function projectById(id: string | null): Project {
  return PROJECTS.find((p) => p.id === id) ?? foundIt;
}
