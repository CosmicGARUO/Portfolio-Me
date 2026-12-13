// Scripted chat. No AI and no network calls: every answer is built from the resume data.
import { profile, certification, hasGithub, GITHUB_URL } from './profile'
import { projects } from './projects'
import { skillGroups } from './skills'

const group = (title) => skillGroups.find((g) => g.title === title).skills.join(', ')

export const greeting = `Hi! I'm ${profile.firstName}'s robot guide. ${profile.firstName} is a fourth-year BSIT student seeking an OJT / internship. What would you like to know?`

export const quickReplies = [
  {
    id: 'who',
    question: 'Who are you?',
    answer: `I'm the guide for ${profile.name}, a fourth-year BSIT student at UCLM, based in ${profile.location}. ${profile.firstName} has hands-on experience in web, mobile, and IoT projects, and passed TOPCIT ${certification.result.replace(' Passer', '')} in ${certification.date}.`,
  },
  {
    id: 'build',
    question: 'What can you build?',
    answer:
      'Web systems with React and Node.js or PHP and Laravel, mobile apps with Flutter, and ESP32 firmware in C++ (Arduino) that reads sensor data.',
  },
  {
    id: 'projects',
    question: 'Show me projects',
    answer: `There are ${projects.length}: ${projects.map((p) => p.name).join(', ')}. Taking you to the Projects section now.`,
    action: 'projects',
  },
  {
    id: 'skills',
    question: 'Skills',
    answer: `Languages: ${group('Programming Languages')}.\n\nFrontend & mobile: ${group('Frontend & Mobile')}.\n\nBackend & databases: ${group('Backend & Databases')}.\n\nIoT & embedded: ${group('IoT & Embedded')}.`,
  },
  {
    id: 'contact',
    question: 'How do I contact you?',
    answer: `Email ${profile.email}, or use the form in the Contact section.${hasGithub ? ` GitHub: ${GITHUB_URL}` : ''}`,
    action: 'contact',
  },
]
