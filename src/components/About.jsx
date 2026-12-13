import { MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function About() {
  const [lead, ...rest] = profile.about
  return (
    <section id="about" className="px-5 pb-14 pt-20 sm:px-10 lg:px-14 lg:pt-28">
      <Reveal>
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">About</h2>
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-2xl font-medium leading-snug tracking-tight">{lead}</p>
          <p className="mt-6 flex items-center gap-2 text-muted">
            <MapPin className="size-5 text-mint" aria-hidden="true" /> {profile.location}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
          {rest.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </div>
    </section>
  )
}
