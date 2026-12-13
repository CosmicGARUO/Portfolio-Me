import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projectFilters, projects } from '../data/projects'
import ProjectImage from './ProjectImage'
import Reveal from './Reveal'

const MAX_TILT = 7

function ProjectCard({ project, onOpen }) {
  const reduced = useReducedMotion()

  // Writes CSS variables directly so moving the mouse never re-renders React.
  const tilt = (e) => {
    if (reduced || e.pointerType === 'touch') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(x - 0.5) * 2 * MAX_TILT}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 2 * MAX_TILT}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }
  const reset = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <article className="group h-full" onPointerMove={tilt} onPointerLeave={reset}>
      <div
        className="glass relative flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:border-lavender/50 group-hover:shadow-[0_24px_60px_-24px_rgb(150_110_255/0.6)]"
        style={{ transform: 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
      >
        <ProjectImage project={project} className="aspect-[2/1] w-full border-b border-white/10" />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-tight">
              <button
                type="button"
                onClick={() => onOpen(project)}
                aria-haspopup="dialog"
                className="text-left outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-mint"
              >
                {project.name}
              </button>
            </h3>
            <ArrowUpRight className="mt-1 shrink-0 text-muted transition-colors group-hover:text-mint" aria-hidden="true" />
          </div>
          <p className="mt-1 text-sm text-lavender">{project.role}</p>
          <p className="mt-4 mb-6 leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="rounded-md bg-white/8 px-2.5 py-1 text-xs font-medium text-[#d4d4e2]">{t}</li>
            ))}
          </ul>
        </div>
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: 'radial-gradient(22rem circle at var(--gx, 50%) var(--gy, 50%), rgb(185 166 255 / 0.14), transparent)' }}
        />
      </div>
    </article>
  )
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter))

  return (
    <section id="projects" className="px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">Projects</h2>
        <div role="group" aria-label="Filter projects by type" className="flex gap-1 rounded-xl border border-white/10 bg-white/4 p-1">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                filter === f ? 'text-[#120f22]' : 'text-[#c3c3d3] hover:text-white'
              }`}
            >
              {filter === f && (
                <m.span
                  layoutId="filter-active"
                  className="bg-holo absolute inset-0 rounded-lg"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <ul className="relative grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => (
              <m.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} onOpen={onOpen} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </Reveal>
    </section>
  )
}
