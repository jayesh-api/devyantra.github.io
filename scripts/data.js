// DevYantra — Community, Events, Hackathons & Shipped Projects Data

export const EVENTS = [
  {
    slug: 'build-saturday-live',
    kind: 'event',
    status: 'live',
    title: 'Build Saturday: Ship something small in 4 hours',
    dateDay: '06',
    dateMonth: 'Dec',
    dateFull: 'Today · 6:00 PM – 10:00 PM IST',
    duration: '4 hours',
    format: 'Online',
    location: 'Discord Stage + Voice Rooms',
    price: 'Free',
    palette: 'mint',
    visual: 'signal',
    tags: [
      { label: 'Web', tone: 'blue' },
      { label: 'Open source', tone: 'green' }
    ],
    summary: 'No slides, no icebreakers. Bring one tiny feature you have been putting off and ship it alongside 40 other builders.',
    about: [
      'Build Saturday is our weekly focused co-building sprint. You pick one concrete deliverable at 6:00 PM IST, work in quiet rooms or small pairs, and share a two-minute screen demo at 9:30 PM IST.',
      'First-timers, students, and weekend tinkerers are all welcome. Stuck on a bug? Hop into the mentor table for quick pair debugging.'
    ],
    who: 'Developers, students, and first-time builders. No experience needed. Bring curiosity.',
    whatToBring: [
      'A laptop and one project idea or issue to fix',
      'Your Discord account for quick room pairing',
      'Something working (even rough!) to demo at 9:30 PM IST'
    ],
    schedule: [
      { time: '6:00 PM IST', title: 'Kickoff & goal check-in', desc: 'Post what you want to ship in one sentence.' },
      { time: '6:20 PM IST', title: 'Deep build block', desc: 'Heads-down building with mentor tables open.' },
      { time: '9:30 PM IST', title: 'Lightning demos', desc: 'Two minutes per builder, no slide decks.' }
    ],
    mentors: [
      { name: 'Asha Kulkarni', role: 'Systems & Rust mentor', ring: 'pink', initials: 'AK' },
      { name: 'Rohan Deshmukh', role: 'Frontend & accessibility', ring: 'blue', initials: 'RD' }
    ],
    faqs: [
      { q: 'Can I join late if I finish dinner after 6 PM?', a: 'Yes! Drop your goal in the #build-saturday channel whenever you hop on and start building.' },
      { q: 'Do I need a finished product to demo?', a: 'Not at all. A working CLI flag, a fixed bug, or a live localhost page counts.' }
    ],
    liveJoinUrl: '#join-live-room',
    isoStart: '20261206T123000Z',
    isoEnd: '20261206T163000Z'
  },
  {
    slug: 'winter-yantra-hack',
    kind: 'hackathon',
    status: 'open',
    title: 'Winter Yantra Hack: Turn local problems into real tools',
    dateDay: '14',
    dateMonth: 'Dec',
    dateFull: '14–15 Dec 2026 · Starts 10:00 AM IST',
    duration: '36 hours',
    format: 'Hybrid',
    location: 'Pune Hub & Online',
    price: 'Free · Meals included in person',
    teamSize: '1–4 builders',
    prizePool: '₹1,20,000 + Hardware kits',
    palette: 'sunrise',
    visual: 'rocket',
    tags: [
      { label: 'AI', tone: 'pink' },
      { label: 'Web', tone: 'blue' },
      { label: 'Hardware', tone: 'yellow' }
    ],
    summary: 'Thirty-six hours of building real software and hardware prototypes with developers and students across India.',
    about: [
      'Winter Yantra Hack is our flagship weekend build marathon. Skip pitch decks and fancy buzzwords — judges evaluate working code, clever engineering, and real user usefulness.',
      'Whether you come with a crew or match up at the team mixer at 10:30 AM IST, you get fast Wi-Fi, midnight chai, and experienced engineers debugging beside you.'
    ],
    who: 'Open to college students and working developers. Solo builders and teams of up to 4 are welcome.',
    tracks: [
      'Local-first & Offline Web Apps',
      'Developer Productivity & CLI Tools',
      'Campus & Civic Micro-utilities',
      'Hardware & TinyML Tinkering'
    ],
    prizes: [
      { place: '1', label: 'Grand Ship Award', reward: '₹60,000 + 4 dev hardware kits' },
      { place: '2', label: 'Best Student Crew', reward: '₹35,000 + mechanical keyboards' },
      { place: '3', label: 'Most Useful Fix', reward: '₹25,000 + cloud credits' }
    ],
    rules: [
      'All code and hardware wiring must start fresh on 14 Dec at 10:30 AM IST.',
      'Open-source libraries, APIs, and public datasets are encouraged — just credit them.',
      'Final submission is a public repo link plus a 3-minute live demo.'
    ],
    whatToBring: [
      'Laptop, charger, and extension strip if you have one',
      'College or govt ID for in-person entry',
      'A hoodie — the Pune venue AC runs chilly after midnight'
    ],
    schedule: [
      { time: '14 Dec · 10:00 AM IST', title: 'Doors open & team mixer', desc: 'Coffee, registration, and matching solo builders into teams.' },
      { time: '14 Dec · 11:00 AM IST', title: 'Hacking begins', desc: 'Start building. Mentors circulate across tables all afternoon.' },
      { time: '15 Dec · 2:00 AM IST', title: 'Midnight chai & debug clinic', desc: 'Pixel-level CSS fixes, Docker rescues, and hot snacks.' },
      { time: '15 Dec · 5:00 PM IST', title: 'Code freeze & live demos', desc: 'Show what runs on stage. Winners announced by 8:30 PM IST.' }
    ],
    mentors: [
      { name: 'Zoya Merchant', role: 'Distributed systems engineer', ring: 'green', initials: 'ZM' },
      { name: 'Kabir Nair', role: 'Hardware & embedded mentor', ring: 'yellow', initials: 'KN' },
      { name: 'Meera Joshi', role: 'Design & frontend lead', ring: 'pink', initials: 'MJ' }
    ],
    faqs: [
      { q: 'I do not have a team yet. Can I still register?', a: 'Yes! Leave the team name blank when registering and join our team-finding mixer right before kickoff.' },
      { q: 'Can remote teams participate equally?', a: 'Yes. Online teams use dedicated Discord tables, submit the same demo format, and compete for the exact same prize pool.' }
    ],
    isoStart: '20261214T043000Z',
    isoEnd: '20261215T143000Z'
  },
  {
    slug: 'open-source-first-pr',
    kind: 'event',
    status: 'open',
    title: 'First PR Night: Ship your first open-source patch',
    dateDay: '19',
    dateMonth: 'Dec',
    dateFull: '19 Dec 2026 · 7:00 PM – 9:30 PM IST',
    duration: '2.5 hours',
    format: 'Online',
    location: 'DevYantra Discord',
    price: 'Free',
    palette: 'sky',
    visual: 'commitGraph',
    tags: [
      { label: 'Open source', tone: 'green' },
      { label: 'Beginner friendly', tone: 'yellow' }
    ],
    summary: 'Pick a real good-first-issue from active Indian & global repos, write the fix with a maintainer, and open your pull request live.',
    about: [
      'Opening your first pull request can feel intimidating when you are doing it alone. We curated 25 real beginner-friendly issues across Python, TypeScript, Go, and documentation.',
      'Maintainers sit in voice rooms to review your branch, untangle Git rebases, and celebrate when your PR lands.'
    ],
    who: 'Students and developers who know basic Git and want to ship real open-source contributions.',
    whatToBring: [
      'GitHub account and Git installed locally',
      'Your favorite code editor'
    ],
    schedule: [
      { time: '7:00 PM IST', title: 'Issue matchmaking', desc: 'Pick an issue matched to your stack and comfort level.' },
      { time: '7:20 PM IST', title: 'Clone, test & build', desc: 'Get local dev running with maintainer help.' },
      { time: '9:00 PM IST', title: 'PR celebration', desc: 'Share merged and open PR links with the group.' }
    ],
    mentors: [
      { name: 'Devrat Sharma', role: 'CLI maintainer', ring: 'blue', initials: 'DS' },
      { name: 'Neha Rao', role: 'Python tooling contributor', ring: 'green', initials: 'NR' }
    ],
    faqs: [
      { q: 'What if I have never used Git branches before?', a: 'We run a 15-minute branch and fork primer right at 7:05 PM IST so nobody gets left behind.' }
    ],
    isoStart: '20261219T133000Z',
    isoEnd: '20261219T160000Z'
  },
  {
    slug: 'pune-hardware-tinker-day',
    kind: 'event',
    status: 'upcoming',
    title: 'Tiny Sensors & WebUSB Workshop',
    dateDay: '27',
    dateMonth: 'Dec',
    dateFull: '27 Dec 2026 · 2:00 PM – 6:00 PM IST',
    duration: '4 hours',
    format: 'In person',
    location: '91Springboard, Pune',
    price: 'Free · Kits provided on desk',
    palette: 'sunrise',
    visual: 'chip',
    tags: [
      { label: 'Hardware', tone: 'yellow' },
      { label: 'Web', tone: 'blue' }
    ],
    summary: 'Wire up an ESP32 sensor board and talk to it straight from your browser over WebSerial — no C++ boilerplate required.',
    about: [
      'Hardware gets fun fast when you see live sensor telemetry plotting in a browser tab within ten minutes.',
      'We bring 30 shared microcontroller kits, jumper wires, OLED screens, and rotary encoders so you can focus on building.'
    ],
    who: 'Web devs curious about physical computing, plus electronics students wanting cleaner web dashboards.',
    whatToBring: [
      'A laptop with Chrome or Edge (for WebSerial support)',
      'A USB-C data cable if you have one'
    ],
    schedule: [
      { time: '2:00 PM IST', title: 'Kit handoff & blink', desc: 'Flash your board and stream serial logs to the browser.' },
      { time: '3:15 PM IST', title: 'Build a live dial controller', desc: 'Map a physical knob to interactive canvas graphics.' },
      { time: '5:15 PM IST', title: 'Table demos & chai', desc: 'Walk around and play with everyone else’s contraption.' }
    ],
    mentors: [
      { name: 'Kabir Nair', role: 'Hardware & embedded mentor', ring: 'yellow', initials: 'KN' }
    ],
    faqs: [
      { q: 'Do I need to buy hardware beforehand?', a: 'Nope. Kits are provided at every table for the workshop.' }
    ],
    isoStart: '20261227T083000Z',
    isoEnd: '20261227T123000Z'
  },
  {
    slug: 'cli-makers-sprint',
    kind: 'hackathon',
    status: 'open',
    title: 'Terminal Craft: 24-hour CLI & DevTools Sprint',
    dateDay: '09',
    dateMonth: 'Jan',
    dateFull: '9–10 Jan 2027 · Starts 6:00 PM IST',
    duration: '24 hours',
    format: 'Online',
    location: 'Discord & GitHub',
    price: 'Free',
    teamSize: '1–2 builders',
    prizePool: '₹50,000 + Indie tool licenses',
    palette: 'sky',
    visual: 'terminal',
    tags: [
      { label: 'CLI', tone: 'pink' },
      { label: 'Developer tools', tone: 'blue' }
    ],
    summary: 'Build a fast, delightful command-line tool, TUI, or terminal utility in any language over one focused weekend.',
    about: [
      'Some of the best developer tools started as a 200-line script that scratched one itch cleanly.',
      'Build in Rust, Go, Python, Node, Zig, or Bash — what matters is ergonomics, helpful flags, and shipping a working binary.'
    ],
    who: 'Solo builders or pairs who love clean terminal UX, fast binaries, and developer workflows.',
    tracks: [
      'Terminal UI (TUI) & Dashboards',
      'Git & Workflow Helpers',
      'Local Debugging & Network Inspectors'
    ],
    prizes: [
      { place: '1', label: 'Sharpest Tool', reward: '₹25,000 + 2 mechanical keyboards' },
      { place: '2', label: 'Best Ergonomics & Docs', reward: '₹15,000 + JetBrains & Raycast licenses' },
      { place: '3', label: 'Student Tinker Pick', reward: '₹10,000 + Yantra merch pack' }
    ],
    rules: [
      'Must run with one clear install or run command.',
      'Include a short terminal GIF or asciinema recording in your README.'
    ],
    whatToBring: [
      'Your favorite terminal emulator and language toolchain'
    ],
    schedule: [
      { time: '9 Jan · 6:00 PM IST', title: 'Opening bell & prompt release', desc: 'Short welcome and optional challenge themes.' },
      { time: '10 Jan · 6:00 PM IST', title: 'Submissions close', desc: 'Tag release v0.1.0 and drop your repo.' },
      { time: '10 Jan · 7:30 PM IST', title: 'Live CLI try-outs', desc: 'Judges install and test entries live on stream.' }
    ],
    mentors: [
      { name: 'Devrat Sharma', role: 'CLI maintainer', ring: 'blue', initials: 'DS' },
      { name: 'Asha Kulkarni', role: 'Systems & Rust mentor', ring: 'pink', initials: 'AK' }
    ],
    faqs: [
      { q: 'Can I team up with one friend?', a: 'Yes, teams of 1 or 2 are allowed for Terminal Craft.' }
    ],
    isoStart: '20270109T123000Z',
    isoEnd: '20270110T123000Z'
  },
  {
    slug: 'student-demo-circle',
    kind: 'event',
    status: 'upcoming',
    title: 'Student Demo Circle: Show what you built this semester',
    dateDay: '17',
    dateMonth: 'Jan',
    dateFull: '17 Jan 2027 · 4:00 PM – 6:30 PM IST',
    duration: '2.5 hours',
    format: 'In person',
    location: 'COEP Innovation Hall, Pune',
    price: 'Free',
    palette: 'mint',
    visual: 'laptop',
    tags: [
      { label: 'Students', tone: 'green' },
      { label: 'Demo day', tone: 'yellow' }
    ],
    summary: 'Five-minute lightning demos from student builders — unfinished prototypes, weird side projects, and honest lessons welcome.',
    about: [
      'Most college events ask for polished business plans. Student Demo Circle is just builders showing builders what they hacked together.',
      'After the demos, stick around for open table feedback with senior engineers from the DevYantra community.'
    ],
    who: 'College students across years and branches. Come to demo or just watch and ask questions.',
    whatToBring: [
      'Your laptop (HDMI adapter ready if presenting)',
      'Your curiosity and questions for fellow builders'
    ],
    schedule: [
      { time: '4:00 PM IST', title: 'Doors & quick mic test', desc: 'Test HDMI cables and grab a sticker sheet.' },
      { time: '4:20 PM IST', title: '10 lightning demos', desc: 'Five minutes each including Q&A.' },
      { time: '5:45 PM IST', title: 'Open feedback tables', desc: 'Code reviews, portfolio chats, and snacks.' }
    ],
    mentors: [
      { name: 'Meera Joshi', role: 'Design & frontend lead', ring: 'pink', initials: 'MJ' },
      { name: 'Rohan Deshmukh', role: 'Frontend & accessibility', ring: 'blue', initials: 'RD' }
    ],
    faqs: [
      { q: 'Can I attend even if I do not have a project to present?', a: 'Definitely! Register as an attendee and cheer on the builders.' }
    ],
    isoStart: '20270117T103000Z',
    isoEnd: '20270117T130000Z'
  },
  // Past events & hackathons
  {
    slug: 'monsoon-build-weekend',
    kind: 'hackathon',
    status: 'ended',
    title: 'Monsoon Build Weekend 2026',
    dateDay: '18',
    dateMonth: 'Oct',
    dateFull: '18–19 Oct 2026',
    duration: '30 hours',
    format: 'Hybrid',
    location: 'Pune & Online',
    shippedCount: 28,
    participants: 112,
    recapSummary: '112 builders turned soggy October rain into 28 working apps — from transit delay trackers to offline campus note sharing.',
    highlights: [
      '28 open-source repos shipped in 30 hours',
      'First hackathon for 41% of student participants',
      'Winner: BusPulse (live crowd-sourced PMPML bus tracker)'
    ]
  },
  {
    slug: 'css-shapes-jam',
    kind: 'event',
    status: 'ended',
    title: 'Playful SVG & Cursor Physics Jam',
    dateDay: '02',
    dateMonth: 'Nov',
    dateFull: '2 Nov 2026',
    duration: '3 hours',
    format: 'Online',
    location: 'Discord Stage',
    shippedCount: 19,
    participants: 64,
    recapSummary: 'An evening building zero-library SVG toys, magnetic buttons, and expressive micro-characters in vanilla CSS and JS.',
    highlights: [
      '19 interactive CodePen/GitHub demos shared live',
      'Full workshop recording and starter snippets archived'
    ]
  },
  {
    slug: 'weekend-api-clinic',
    kind: 'event',
    status: 'ended',
    title: 'Backend Basics & Deploy Night',
    dateDay: '21',
    dateMonth: 'Nov',
    dateFull: '21 Nov 2026',
    duration: '3 hours',
    format: 'In person',
    location: 'Baner Dev Loft, Pune',
    shippedCount: 14,
    participants: 45,
    recapSummary: 'Everyone brought a localhost API and left with a live HTTPS endpoint, health checks, and clean structured logging.',
    highlights: [
      '14 student backends deployed live before 9:00 PM IST',
      'Zero downtime during lightning load testing'
    ]
  }
];

export const SHIPPED_PROJECTS = [
  {
    id: 'buspulse',
    name: 'BusPulse',
    tagline: 'Crowd-sourced city bus tracker built for low-data phones.',
    event: 'Monsoon Build Weekend',
    builders: 'Asha, Devrat & Zoya',
    stack: ['TypeScript', 'WebSockets', 'Leaflet'],
    tagTone: 'pink',
    mask: 'circle',
    bgTone: 'yellow-soft',
    visual: 'signal',
    stats: '1,400+ daily pings'
  },
  {
    id: 'chai-cli',
    name: 'chai-cli',
    tagline: 'Interactive terminal Pomodoro & teammate ping for late-night sprints.',
    event: 'Build Saturday',
    builders: 'Kabir Nair',
    stack: ['Rust', 'Ratatui'],
    tagTone: 'blue',
    mask: 'squircle',
    bgTone: 'blue-soft',
    visual: 'terminal',
    stats: '620 GitHub stars'
  },
  {
    id: 'notes-mesh',
    name: 'NotesMesh',
    tagline: 'Peer-to-peer offline lecture notes sync over local campus Wi-Fi.',
    event: 'Monsoon Build Weekend',
    builders: 'Meera & Student Crew',
    stack: ['WebRTC', 'IndexedDB'],
    tagTone: 'green',
    mask: 'quarter',
    bgTone: 'green-soft',
    visual: 'codeWindow',
    stats: 'Used in 4 hostels'
  }
];

export const TESTIMONIALS = [
  {
    quote: 'Walked into my first DevYantra night knowing zero people. Four hours later I had a merged pull request and three friends debugging with me.',
    name: 'Tanvi Kulkarni',
    role: 'Second-year CS student',
    ring: 'green',
    initials: 'TK'
  },
  {
    quote: 'Zero slide-deck theatre. People sit down, open their editors, ask real technical questions, and ship stuff that actually runs.',
    name: 'Siddharth Menon',
    role: 'Backend engineer',
    ring: 'blue',
    initials: 'SM'
  },
  {
    quote: 'The mentors never took over my keyboard. They sat beside me, explained why the state bug happened, and let me push the fix myself.',
    name: 'Riya Patwardhan',
    role: 'Final-year ECE student',
    ring: 'pink',
    initials: 'RP'
  }
];

export const MEMBERS = [
  { name: 'Asha Kulkarni', role: 'Core organizer & Rust builder', shape: 'blue', character: 'ping', bio: 'Runs Build Saturdays and helps students ship their first systems projects.', initials: 'AK', ring: 'pink' },
  { name: 'Devrat Sharma', role: 'CLI & open-source maintainer', shape: 'blue', character: 'pixel', bio: 'Maintains two developer CLIs and hosts First PR Night every month.', initials: 'DS', ring: 'blue' },
  { name: 'Meera Joshi', role: 'Design systems & UI lead', shape: 'green', character: 'quad', bio: 'Crafts playful flat interfaces and cares deeply about web accessibility.', initials: 'MJ', ring: 'yellow' },
  { name: 'Kabir Nair', role: 'Embedded & WebUSB mentor', shape: 'green', character: 'delta', bio: 'Brings boxes of ESP32s, sensors, and solderless breadboards to every meetup.', initials: 'KN', ring: 'green' },
  { name: 'Zoya Merchant', role: 'Distributed systems & judges lead', shape: 'blue', character: 'ping', bio: 'Reviews hackathon submissions for real engineering over buzzwords.', initials: 'ZM', ring: 'pink' },
  { name: 'Tanvi Kulkarni', role: 'Campus lead & student builder', shape: 'green', character: 'pulse', bio: 'Helps first-year students pair up into welcoming hackathon squads.', initials: 'TK', ring: 'green' }
];

export const ACTIVITY_FEED = [
  { character: 'ping', mood: 'happy', text: 'Asha shipped BusPulse v1.4 release notes', time: '23 mins ago' },
  { character: 'quad', mood: 'happy', text: 'Kabir matched 6 teams for Winter Yantra Hack', time: '1 hour ago' },
  { character: 'pixel', mood: 'wink', text: 'Tanvi opened her 3rd open-source pull request', time: '3 hours ago' },
  { character: 'delta', mood: 'happy', text: 'Devrat added 12 beginner-friendly CLI issues', time: 'Yesterday' }
];
