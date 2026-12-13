import { m, useScroll } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <m.div
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-linear-to-r from-mint via-lavender to-pink"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  )
}
