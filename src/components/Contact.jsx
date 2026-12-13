import { Copy, Mail, Send } from 'lucide-react'
import { GITHUB_URL, hasGithub, profile } from '../data/profile'
import GithubIcon from './GithubIcon'
import Reveal from './Reveal'
import { useToast } from './Toast'

export default function Contact() {
  const toast = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast('Email address copied')
    } catch {
      toast(`Copying was blocked. The address is ${profile.email}`)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get('name').trim()
    const subject = data.get('subject').trim() || `Message from ${name}`
    const body = `${data.get('message').trim()}\r\n\r\n${name}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    toast('Opening your email app')
  }

  return (
    <section id="contact" className="px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Let's <span className="text-iridescent">work together</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            I'm looking for an OJT / internship placement. Send me a message by email.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 flex w-fit items-center gap-3 rounded-lg text-lg font-medium transition-colors hover:text-mint">
            <Mail className="size-5 text-mint" aria-hidden="true" /> {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={copyEmail} className="btn-ghost">
              <Copy className="size-4" aria-hidden="true" /> Copy email
            </button>
            {hasGithub ? (
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                <GithubIcon /> GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/30 px-5 py-3 text-sm text-muted">
                <GithubIcon /> GitHub link to be added
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass space-y-5 rounded-2xl p-6 sm:p-8">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Your name</span>
              <input className="field" name="name" required autoComplete="name" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Subject (optional)</span>
              <input className="field" name="subject" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Message</span>
              <textarea className="field min-h-36 resize-y" name="message" required />
            </label>
            <button type="submit" className="btn-holo w-full gap-2 rounded-xl px-6 py-4">
              <Send className="size-4" aria-hidden="true" /> Open in email app
            </button>
            <p className="text-sm text-muted">Your message is filled in for you. You press send.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
