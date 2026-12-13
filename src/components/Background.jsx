import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const STAR_COLORS = ['#ffffff', '#b9a6ff', '#7ef0d8', '#f4a6e6']
const FRAME_MS = 1000 / 30 // 30fps is plenty for slow drift

export default function Background() {
  const canvasRef = useRef(null)
  const glowRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let stars = []
    let frame = 0
    let last = 0
    let width = 0
    let height = 0

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        ctx.globalAlpha = s.alpha * (0.65 + 0.35 * Math.sin(time / s.pulse + s.x))
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, 6.283)
        ctx.fill()
      }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(110, Math.round((width * height) / 13000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.1,
        speed: 0.04 + Math.random() * 0.14,
        alpha: 0.25 + Math.random() * 0.55,
        pulse: 900 + Math.random() * 1800,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }))
      draw(0)
    }

    const tick = (time) => {
      frame = requestAnimationFrame(tick)
      if (time - last < FRAME_MS) return
      last = time
      for (const s of stars) {
        s.y -= s.speed
        if (s.y < -2) s.y = height + 2
      }
      draw(time)
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      glowRef.current.style.opacity = 1
      glowRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduced) {
      frame = requestAnimationFrame(tick) // the browser pauses this in hidden tabs
      window.addEventListener('pointermove', onMove, { passive: true })
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduced])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(48rem 38rem at 6% 0%, rgb(88 70 190 / 0.34), transparent 70%),
            radial-gradient(44rem 40rem at 100% 96%, rgb(96 62 200 / 0.3), transparent 70%),
            radial-gradient(34rem 26rem at 100% 0%, rgb(60 50 150 / 0.2), transparent 70%)`,
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        ref={glowRef}
        className="absolute left-0 top-0 size-[600px] opacity-0 transition-opacity duration-700"
        style={{ background: 'radial-gradient(closest-side, rgb(150 120 255 / 0.15), transparent)' }}
      />
    </div>
  )
}
