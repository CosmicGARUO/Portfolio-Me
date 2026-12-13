// image:     file inside public/projects/ (null shows a "Screenshot to be added" placeholder)
// githubUrl: set to a link to show the "GitHub" button, null hides it
// liveUrl:   set to a link to show the "Live Demo" button, null hides it
// skills:    names from skills.js. These decide which projects light up in the Skills section.

export const projectFilters = ['All', 'Web', 'Mobile', 'IoT']

export const projects = [
  {
    id: 'aerodrop',
    name: 'AeroDrop',
    subtitle: 'A UCLM Drone Delivery System',
    role: 'Project Manager',
    context: 'Capstone',
    categories: ['Mobile', 'IoT'],
    tech: ['Flutter', 'Dart', 'IoT'],
    summary:
      'A campus delivery system made up of a mobile app and a custom-built IoT delivery drone.',
    details: [
      'Leads a capstone team building a campus delivery system made up of a mobile app and a custom-built IoT delivery drone. Plans and assigns tasks, sets deadlines, and tracks progress.',
      'Assisted with development of the Flutter/Dart mobile app.',
      'Leads the writing and organization of the capstone manuscript, research papers, and project documentation.',
    ],
    skills: ['Flutter', 'Dart', 'Project Management', 'Technical Documentation'],
    image: '/projects/aerodrop.webp',
    imageAlt: 'AeroDrop landing page beside a phone showing the list of campus stores in the app',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'aetherguard',
    name: 'AetherGuard',
    subtitle:
      'IoT-Based Indoor Air Quality Monitoring and Mobile Alert System Using ESP32 and MQ-135',
    role: 'App Programmer, Web Developer & Embedded Programmer',
    context: 'Group Project',
    categories: ['IoT', 'Mobile', 'Web'],
    tech: ['Flutter', 'Dart', 'C++ (Arduino)', 'ESP32', 'MQ-135', 'SQL'],
    summary:
      'ESP32 firmware, a mobile app, and a web version that alert users about indoor air quality.',
    details: [
      'Wrote the ESP32 firmware in C++ (Arduino) to read air quality data from the MQ-135 gas sensor.',
      'Built the mobile app and web version in Flutter/Dart with an SQL backend that alerts users about indoor air quality.',
    ],
    skills: ['Flutter', 'Dart', 'C++ (Arduino)', 'SQL', 'ESP32', 'Arduino', 'Sensor integration (MQ-135)'],
    image: '/projects/aetherguard.webp',
    imageAlt: 'AetherGuard monitor screen with an air quality gauge and sensor status',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'eventclicks',
    name: 'EventClicks',
    subtitle: 'Web-Based Event Management System',
    role: 'Full-Stack Developer (one of two)',
    context: 'School Project',
    categories: ['Web'],
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MySQL'],
    summary: 'A web system for creating and managing events.',
    details: [
      'Built frontend pages and backend features for creating and managing events.',
      'Helped maintain the application by testing and fixing issues as features were added.',
    ],
    skills: ['React', 'Tailwind CSS', 'Node.js', 'MySQL', 'JavaScript', 'SQL', 'HTML/CSS'],
    image: '/projects/eventclicks.webp',
    imageAlt: 'Sign-in page of the event management system',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'pos',
    name: 'POS System',
    subtitle: 'Point-of-Sale (POS) System',
    role: 'Solo Developer',
    context: 'Individual Project',
    categories: ['Web'],
    tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS'],
    summary:
      'A web-based POS with sales processing, inventory management, receipts, and sales reports.',
    details: [
      'Web-based POS with sales processing, inventory management, receipts, and sales reports.',
      'User roles that control which staff accounts can access each part of the system.',
    ],
    skills: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'SQL', 'HTML/CSS'],
    image: null, // TODO: add public/projects/pos.webp, then set this to '/projects/pos.webp'
    imageAlt: 'Point-of-Sale system screen',
    githubUrl: null,
    liveUrl: null,
  },
]
