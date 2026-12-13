import { useState } from 'react'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import Reveal from './Reveal'

const usedIn = (skill) => projects.filter((p) => p.skills.includes(skill))

function Chip({ skill, active, onActive }) {
  const base =
    'block rounded-xl border px-4 py-2.5 text-sm font-medium transition-[box-shadow,border-color,background-color,color] duration-200'
  if (!usedIn(skill).length) {
    return (
      <span className={`${base} border-white/10 bg-white/4 text-[#c3c3d3] hover:border-white/30 hover:shadow-[0_0_22px_-4px_rgb(185_166_255/0.5)]`}>
        {skill}
      </span>
    )
  }
  return (
    <button
      type="button"
      aria-pressed={active}
      onPointerEnter={(e) => e.pointerType !== 'touch' && onActive(skill)}
      onPointerLeave={(e) => e.pointerType !== 'touch' && onActive(null)}
      onFocus={() => onActive(skill)}
      onBlur={() => onActive(null)}
      onClick={() => onActive(skill)}
      className={`${base} ${
        active
          ? 'border-mint bg-mint/15 text-white shadow-[0_0_28px_-2px_rgb(126_240_216/0.55)]'
          : 'border-lavender/55 bg-lavender/20 text-white shadow-[0_0_20px_-5px_rgb(185_166_255/0.7)]'
      }`}
    >
      {skill}
    </button>
  )
}

export default function Skills({ onOpen }) {
  const [active, setActive] = useState(null)
  const matches = active ? usedIn(active) : []

  return (
    <section id="skills" className="px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
      <Reveal>
        <h2 className="text-4xl font-normal sm:text-5xl">Skills</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Hover or tap a purple skill to see which projects used it.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-16">
        {/* Project list that lights up. Sticky, so it stays in view next to the chips. */}
        <div className="sticky top-22 z-20 self-start sm:top-26 lg:top-32 lg:order-2">
          <ul
            aria-label="Projects using the selected skill"
            className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#110e22]/95 p-2 lg:grid-cols-1 lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0"
          >
            {projects.map((p) => {
              const on = matches.includes(p)
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onOpen(p)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all duration-200 lg:px-5 lg:py-4 ${
                      on
                        ? 'border-mint bg-mint/12 shadow-[0_0_34px_-8px_rgb(126_240_216/0.6)]'
                        : active
                          ? 'border-white/8 opacity-45'
                          : 'border-white/10 bg-white/4 hover:border-white/30'
                    }`}
                  >
                    <span className="block font-line text-xs font-semibold sm:text-sm lg:text-base">{p.name}</span>
                    <span className="mt-0.5 hidden text-sm text-muted lg:block">{p.categories.join(', ')}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="space-y-9">
          {skillGroups.map((g) => (
            <Reveal key={g.title}>
              <h3 className="text-base font-semibold text-muted">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {g.skills.map((s) => (
                  <li key={s}><Chip skill={s} active={active === s} onActive={setActive} /></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
