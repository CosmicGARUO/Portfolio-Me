import { useEffect, useState } from 'react'

// Returns the id of the section crossing the middle of the screen.
export function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.dataset.nav ?? entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return active
}
