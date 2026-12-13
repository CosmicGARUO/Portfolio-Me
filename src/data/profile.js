// All personal details live here. Edit this file to change text on the site.

// TODO: replace with your real profile link, e.g. 'https://github.com/your-username'
export const GITHUB_URL = 'https://github.com/CosmicGARUO'

// True once GITHUB_URL is a real link. Until then the site shows a marked placeholder.
export const hasGithub = GITHUB_URL.startsWith('http')

export const profile = {
  name: 'Kim Andrie Ogdol',
  firstName: 'Kim Andrie',
  initials: 'KO',
  headline: 'BSIT Student | Web, Mobile & IoT Developer | Seeking OJT / Internship',
  heroHighlight: 'Web, Mobile & IoT',
  heroRest: 'Developer',
  heroText:
    'Fourth-year BSIT student at UCLM, looking for an OJT placement where I can contribute to a development team and keep growing as a developer.',
  roles: [
    'Web Developer',
    'Mobile App Developer (Flutter)',
    'IoT & Embedded Programmer',
    'Project Manager',
  ],
  location: 'Lapu-Lapu City, Cebu, Philippines',
  email: 'kimandrie65@gmail.com',
  photoUrl: '/profile.webp', // navbar photo, saved in public/
  resumeUrl: '/resume.pdf', // put the file at public/resume.pdf
  about: [
    "I'm a fourth-year BSIT student at the University of Cebu – Lapu-Lapu and Mandaue (UCLM) with hands-on experience in web, mobile, and IoT projects.",
    "I've worked as a full-stack developer on a React and Node.js web system, handled the app, web, and ESP32 firmware programming for an IoT air quality monitor, and currently serve as Project Manager of a capstone that combines a Flutter app with a custom IoT delivery drone.",
    "I passed TOPCIT Level 2 in 2026 and I'm looking for an OJT placement where I can contribute to a development team and keep growing as a developer.",
  ],
}

export const education = [
  {
    school: 'University of Cebu – Lapu-Lapu and Mandaue (UCLM)',
    program: 'BS Information Technology, 4th Year',
    period: 'August 2023 – Present',
    notes: ['Participant, UCLM ICT Congress (2024, 2025, 2026)'],
  },
  {
    school: 'Sto. Niño Mactan Montessori School',
    program: 'Senior High School',
    period: '2021 – 2023',
    notes: [
      'Consistent With Honors',
      'Most Systematic Student Award',
      'Good Sportsmanship Award',
      'Badminton Varsity Captain',
    ],
  },
]

export const certification = {
  name: '14th Test of Practical Competency in IT (TOPCIT)',
  result: 'Level 2 Passer',
  date: 'July 2026',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
