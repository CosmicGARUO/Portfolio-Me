import { Award } from 'lucide-react'
import { certification, education } from '../data/profile'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" data-nav="about" className="px-5 pb-20 pt-10 sm:px-10 lg:px-14 lg:pb-28">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-[-0.03em]">Education and certification</h2>
      </Reveal>
      <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {education.map((e) => (
          <Reveal key={e.school} className="grid gap-3 py-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-wrap text-xl font-semibold tracking-tight">{e.school}</h3>
              <p className="mt-2 text-muted">{e.period}</p>
            </div>
            <div>
              <p className="text-lg font-medium">{e.program}</p>
              <ul className="mt-2 space-y-1.5 text-muted">
                {e.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8">
        <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-lavender/30 bg-linear-to-r from-mint/10 via-lavender/10 to-pink/10 p-6">
          <Award className="size-9 shrink-0 text-mint" strokeWidth={1.6} aria-hidden="true" />
          <div className="min-w-60 flex-1">
            <h3 className="text-lg font-semibold">{certification.name}</h3>
            <p className="mt-1 text-[#c9c9d8]">{certification.result}, {certification.date}</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
