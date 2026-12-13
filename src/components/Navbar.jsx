import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const glass = scrolled || open
  const linkClass = (id) =>
    `transition-colors hover:text-white ${active === id ? 'text-white' : 'text-[#c3c3d3]'}`

  return (
    <header className="sticky top-2 z-40 px-2 pt-2 sm:top-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Main"
        className={`rounded-2xl border px-3 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-6 ${
          glass
            ? 'border-white/12 bg-[#110e24]/75 shadow-[0_12px_40px_-16px_#000] backdrop-blur-xl'
            : 'border-transparent'
        }`}
      >
        <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
          <a href="#home" aria-label={`${profile.name}, home`} className="w-fit rounded-full">
            {/* Gradient ring around the profile photo */}
            <span className="block size-12 rounded-full bg-linear-to-br from-mint via-lavender to-pink p-0.5 shadow-[0_0_22px_-4px_rgb(185_166_255/0.8)]">
              <img src={profile.photoUrl} alt="" width="256" height="256" className="size-full rounded-full bg-white object-cover" />
            </span>
          </a>

          <ul className="hidden items-center gap-1 font-line text-[0.85rem] font-semibold lg:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative block rounded-lg px-2.5 py-2 xl:px-3.5 ${linkClass(id)}`}
                >
                  {label}
                  {active === id && (
                    <m.span
                      layoutId="nav-active"
                      className="absolute inset-x-2.5 xl:inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-linear-to-r from-mint via-lavender to-pink"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-2 sm:gap-5">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg px-1 py-2 font-line text-[0.85rem] font-semibold text-[#c3c3d3] transition-colors hover:text-white lg:block"
            >
              Resume
            </a>
            <a href="#contact" className="btn-holo whitespace-nowrap rounded-full px-5 py-2.5 text-sm">
              Hire Me
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-xl lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id="mobile-menu"
              className="overflow-hidden lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="mt-2 border-t border-white/10 py-2 font-line text-lg font-semibold">
                {navLinks.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 ${linkClass(id)}`}>
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="block rounded-lg px-3 py-3 text-[#c3c3d3]">
                    Resume
                  </a>
                </li>
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
