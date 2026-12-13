import { GITHUB_URL, hasGithub, profile } from '../data/profile'
import Logo from './Logo'

export default function Footer() {
  const link = 'block py-2 transition-colors hover:text-white'
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/10 px-5 py-7 text-sm text-muted sm:px-10 lg:px-14">
      <div className="flex items-center gap-4">
        <Logo className="h-6 text-white" />
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
      <ul className="flex flex-wrap gap-x-6">
        <li><a className={link} href={`mailto:${profile.email}`}>Email</a></li>
        <li><a className={link} href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume</a></li>
        {hasGithub && <li><a className={link} href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a></li>}
        <li><a className={link} href="#home">Back to top</a></li>
      </ul>
    </footer>
  )
}
