import { useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import GithubIcon from './GithubIcon'
import ProjectImage from './ProjectImage'

// Uses the native <dialog>, which traps focus and makes the page behind it inert.
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const root = document.documentElement
    const opener = document.activeElement
    dialog.showModal()
    root.style.overflow = 'hidden'
    return () => {
      dialog.close()
      root.style.overflow = ''
      // React removes the dialog before the browser can restore focus, so do it here.
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      <m.div
        className="flex h-full w-full items-end justify-center bg-[#05040c]/75 backdrop-blur-sm sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <m.div
          className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/15 bg-[#110e22] shadow-[0_40px_120px_-30px_rgb(130_100_255/0.6)] sm:rounded-3xl"
          initial={{ y: 40, scale: 0.97 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 24, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sticky top-0 z-10 h-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/20 bg-[#110e22]/90 transition-colors hover:bg-[#2a2450]"
            >
              <X className="size-5" />
            </button>
          </div>
          <ProjectImage project={project} className="aspect-[2/1] w-full border-b border-white/10" />
          <div className="p-6 sm:p-9">
            <h2 id="modal-title" className="text-3xl font-semibold tracking-tight">{project.name}</h2>
            <p className="mt-2 text-lg text-[#d4d4e2]">{project.subtitle}</p>
            <p className="mt-4 font-medium text-lavender">{project.role}</p>
            <p className="mt-1 text-sm text-muted">{project.context}</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-[#c9c9d8] marker:text-mint">
              {project.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tech.map((t) => (
                <li key={t} className="rounded-lg border border-lavender/30 bg-lavender/10 px-3 py-1.5 text-sm font-medium">{t}</li>
              ))}
            </ul>
            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-holo gap-2 rounded-xl px-5 py-3 text-sm">
                    <ExternalLink className="size-4" aria-hidden="true" /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                    <GithubIcon /> GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </m.div>
      </m.div>
    </dialog>
  )
}
