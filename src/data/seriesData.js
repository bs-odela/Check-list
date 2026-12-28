const entries = {
  '2026': [
    'The Hidden Blood', 'By Your Side', 'Lunar Secret', 'Shadow of Love',
    'My Only Sunshine', 'Be My Angel', 'Frozen Valentine', "I Wanna Be Sup'tar",
    'Love Beyond Dreams', 'Fulfill', 'AI Girl', 'In Love Forever', 'Oxytoxin',
    'Play Park', 'Hometown Romance', 'Shades', 'Chasing Love', 'Heart Code',
    'Broken of Love', 'The Fire', 'The Earth', 'The Air', 'The Water',
    'Girl Rules', 'Enemies with Benefits', 'My Boss I Love You',
    'Love Me to Hurt Me', 'Under Her Rules', 'Love on Hire', 'Built in Love',
    'Buy My Boss', 'Love Bound', "Don't Say No Yet", 'Fairway of Love',
    'Juliet & Juliet', 'Pls. Love', 'Third Person', 'Khom Khlang',
    'Moonshadow', 'One Year',
  ],
  '2025': [
    'Us', 'Whale Store xoxo', 'Only You', 'Queendom', 'Clairebell',
    'Love Design', 'Denied Love', 'Harmony Secret', "I'm Your Moon",
    'Reverse with Me', 'Dangerous Queen', 'Player', 'Poisonous Love',
    'My Safe Zone', 'Somewhere Somehow', 'Roller Coaster', 'Runaway',
    'Like a Palette', 'Mission Love or Lies', 'Music Story: Losing Control',
    'Your Apple',
  ],
  '2024': [
    '23.5', 'The Secret of Us', 'The Loyal Pin', 'Pluto', 'Affair',
    'Blank The Series', 'Blank Season 2', 'Apple My Love', 'Unlock Your Love',
    'Love Bully', 'Reverse 4 You', 'My Marvellous Dream Is You',
    'Love Senior Special', 'Love Senior (continuing from 2023)', 'Mate The Series',
    'Petrichor', 'Deep Night', 'I Am Devil', 'Mhom Ped Sawan',
    'Making Memorable Memories', '21 Days Closer', 'The Two of Us',
    'The Two of Us Season 2', 'Delete Your Past',
  ],
  '2023': [
    'Show Me Love', 'Love Senior', 'Lucky My Love',
    '23.5 (announced/early development; released in 2024)', 'Lemon vs Melon',
    'Wedding Plan', 'Be Mine', "Don't Break My Mission", 'Girllove, Girlfriend',
    'Little Bit', 'You Are the Cream in My Coffee', 'Every 86400 Seconds',
    'Love in the Rain', 'The Perfect Song', 'Love in the Love',
  ],
  '2022': [
    'GAP: The Series', 'Magic of Zero: Zero Photography', 'Love of Secret',
    'Favorite Girl',
  ],
  '2021': ['7 Project: Remember', 'Bad Buddy (GL side storyline)'],
  earlier: ['Yes or No', 'Yes or No 2', 'She: Their Love Story', 'The Secret of Us (additional catalogue entry)'],
  upcoming: [
    'Ditto', "Love's Echoes", 'Bake Love Feeling', 'Wish Upon a Star', 'Her',
    'Married to My Enemy', 'Beyond You', 'Above Her Class', 'Kiss Me, Stranger',
    'Cherish', 'My Beautiful Enemy', 'Lost in Your Eyes', 'Be Mine: Be My Baby',
    'Be Mine: Be My Sugar', 'Be Mine: Be My Boo', 'Be Mine: More & More',
    'Safety Flirt', 'Remain', 'Cranium', 'Love in Quarantine', 'Trial Love',
    'Love Above the Clouds', 'Did You Know',
    'My Boss I Love You (if not yet released in the catalogue)',
  ],
};

const sectionLabels = {
  '2026': '2026',
  '2025': '2025',
  '2024': '2024',
  '2023': '2023',
  '2022': '2022',
  '2021': '2021',
  earlier: 'Earlier Productions',
  upcoming: 'Upcoming Projects',
};

const sectionOrder = ['2026', '2025', '2024', '2023', '2022', '2021', 'earlier', 'upcoming'];

export const sections = sectionOrder.map((key) => ({
  key,
  label: sectionLabels[key],
  upcoming: key === 'upcoming',
  items: entries[key].map((title, index) => ({
    id: `${key}-${String(index + 1).padStart(2, '0')}`,
    title,
    section: key,
    custom: false,
  })),
}));

export const initialSeries = sections.flatMap((section) => section.items);
export const releasedSections = sections.filter((section) => !section.upcoming);
export const upcomingSection = sections.find((section) => section.upcoming);
export const sectionOptions = sections.map(({ key, label }) => ({ key, label }));
