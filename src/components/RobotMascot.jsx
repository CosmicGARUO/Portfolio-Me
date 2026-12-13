import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { dotPath } from '../lib/glitter'

const VIEWBOX = '0 0 480 620'
const COLORS = ['#ffffff', '#8fe9ff', '#ff9be8']

// Each body part: its outline, the box its glitter fills, and how dense the glitter is.
const SHAPES = {
  head: { el: <rect x="93" y="62" width="294" height="228" rx="108" ry="102" />, box: [93, 62, 294, 228], n: 1500 },
  torso: {
    el: <path d="M192 280C160 300 141 362 138 428c-2 52 22 82 64 84h76c42-2 66-32 64-84-3-66-22-128-54-148z" />,
    box: [136, 278, 208, 236],
    n: 1100,
  },
  armL: { el: <rect x="137" y="300" width="62" height="156" rx="31" transform="rotate(26 168 322)" />, box: [60, 290, 150, 170], n: 620 },
  armR: { el: <rect x="281" y="300" width="62" height="156" rx="31" transform="rotate(-26 312 322)" />, box: [270, 290, 150, 170], n: 620 },
  legs: {
    el: (
      <>
        <rect x="160" y="470" width="72" height="122" rx="33" />
        <rect x="248" y="470" width="72" height="122" rx="33" />
      </>
    ),
    box: [158, 468, 164, 126],
    n: 620,
  },
}

function Part({ name }) {
  const { el, box, n } = SHAPES[name]
  const [x, y, w, h] = box
  const seed = name.charCodeAt(0) * 31 + name.length * 7 + name.charCodeAt(name.length - 1)
  return (
    <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
      <clipPath id={`rb-clip-${name}`}>{el}</clipPath>
      <g filter="url(#rb-glow)" opacity="0.75" fill="none" stroke="url(#rb-rim)" strokeWidth="9">{el}</g>
      <g fill="url(#rb-base)">{el}</g>
      <g clipPath={`url(#rb-clip-${name})`}>
        <g filter="url(#rb-soft)">
          <ellipse cx={x + w * 0.16} cy={y + h * 0.55} rx={w * 0.24} ry={h * 0.42} fill="#38b6ff" opacity="0.6" />
          <ellipse cx={x + w * 0.9} cy={y + h * 0.68} rx={w * 0.28} ry={h * 0.42} fill="#ff6fd8" opacity="0.55" />
          <ellipse cx={x + w * 0.48} cy={y + h * 0.04} rx={w * 0.4} ry={h * 0.16} fill="#efe4ff" opacity="0.7" />
          <ellipse cx={x + w * 0.5} cy={y + h * 1.02} rx={w * 0.3} ry={h * 0.16} fill="#7b7bff" opacity="0.8" />
        </g>
        <g filter="url(#rb-inner)" fill="none" stroke="url(#rb-rim)" strokeWidth="17" opacity="0.95">{el}</g>
        <g fill="none" strokeLinecap="round">
          <path d={dotPath(seed, n, box)} stroke="#e6dcff" strokeWidth="1.3" opacity="0.9" />
          <path d={dotPath(seed + 1, n * 0.35, box)} stroke="#8fe3ff" strokeWidth="1.8" opacity="0.95" />
          <path d={dotPath(seed + 2, n * 0.25, box)} stroke="#ffb0ee" strokeWidth="1.9" opacity="0.95" />
          <path d={dotPath(seed + 3, n * 0.03, box)} stroke="#fff" strokeWidth="3" />
        </g>
      </g>
      <g fill="none" stroke="url(#rb-rim)" strokeWidth="2" opacity="0.95">{el}</g>
    </svg>
  )
}

// Larger sparkles that fade in and out. Only opacity animates, so the browser never redraws them.
function Twinkle({ name, count = 16 }) {
  return COLORS.map((color, i) => (
    <svg
      key={color}
      viewBox={VIEWBOX}
      className="robot-layer twinkle"
      style={{ '--tw': `${2.2 + i * 0.9}s`, animationDelay: `${i * -0.8}s` }}
      aria-hidden="true"
    >
      <g clipPath={`url(#rb-clip-${name})`} fill="none" stroke={color} strokeLinecap="round">
        <path d={dotPath(900 + i * 17 + name.length, count, SHAPES[name].box)} strokeWidth="9" opacity="0.22" />
        <path d={dotPath(900 + i * 17 + name.length, count, SHAPES[name].box)} strokeWidth="3.4" />
      </g>
    </svg>
  ))
}

function SharedDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="rb-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ff0ff" />
          <stop offset="0.35" stopColor="#b7c4ff" />
          <stop offset="0.65" stopColor="#c79bff" />
          <stop offset="1" stopColor="#ff9de6" />
        </linearGradient>
        <linearGradient id="rb-base" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#6a6fd8" stopOpacity="0.94" />
          <stop offset="0.5" stopColor="#30257f" stopOpacity="0.94" />
          <stop offset="1" stopColor="#5a3aa8" stopOpacity="0.94" />
        </linearGradient>
        <radialGradient id="rb-visor" cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#1c2160" />
          <stop offset="0.7" stopColor="#0c0d30" />
          <stop offset="1" stopColor="#090922" />
        </radialGradient>
        <filter id="rb-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <filter id="rb-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="rb-inner" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="rb-eye" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
    </svg>
  )
}

function Headset() {
  const cup = (x) => <rect x={x} y="132" width="40" height="92" rx="20" />
  return (
    <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
      {/* Band over the head */}
      <path d="M88 160C84 8 396 8 392 160" fill="none" stroke="#b7a4ff" strokeWidth="16" opacity="0.5" filter="url(#rb-inner)" />
      <path d="M88 160C84 8 396 8 392 160" fill="none" stroke="#4a3fa6" strokeWidth="13" strokeLinecap="round" />
      <path d="M88 156C86 12 394 12 392 156" fill="none" stroke="url(#rb-rim)" strokeWidth="3" strokeLinecap="round" />
      {/* Ear cups */}
      <g fill="none" stroke="url(#rb-rim)" strokeWidth="10" opacity="0.7" filter="url(#rb-glow)">{cup(68)}{cup(372)}</g>
      <g fill="#4b3fb0" stroke="url(#rb-rim)" strokeWidth="2.5">{cup(68)}{cup(372)}</g>
      <g fill="none" strokeLinecap="round" strokeWidth="5">
        <path d="M80 160v36" stroke="#7ef0d8" />
        <path d="M400 160v36" stroke="#f4a6e6" />
      </g>
    </svg>
  )
}

function MicBoom() {
  return (
    <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
      <path d="M90 220c2 46 34 58 80 53" fill="none" stroke="#8fe9ff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="175" cy="272" r="14" fill="#7ef0d8" opacity="0.55" filter="url(#rb-inner)" />
      <rect x="163" y="264" width="25" height="15" rx="7.5" fill="#d9fff7" />
    </svg>
  )
}

function Visor() {
  return (
    <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
      <rect x="124" y="112" width="232" height="144" rx="66" fill="none" stroke="#8fd8ff" strokeWidth="9" opacity="0.8" filter="url(#rb-inner)" />
      <rect x="124" y="112" width="232" height="144" rx="66" fill="url(#rb-visor)" stroke="url(#rb-rim)" strokeWidth="3.5" />
      <path d="M150 146c12-17 30-22 52-22h44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.28" />
    </svg>
  )
}

function Face() {
  return (
    <>
      <svg viewBox={VIEWBOX} className="robot-layer robot-eyes" aria-hidden="true">
        <g fill="#5fd4ff" filter="url(#rb-eye)"><circle cx="197" cy="180" r="24" /><circle cx="283" cy="180" r="24" /></g>
        <g fill="#f3fdff"><circle cx="197" cy="180" r="18" /><circle cx="283" cy="180" r="18" /></g>
      </svg>
      <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
          <path d="M219 211q21 23 42 0" stroke="#5fd4ff" strokeWidth="13" opacity="0.8" filter="url(#rb-eye)" />
          <path d="M219 211q21 23 42 0" stroke="#f3fdff" strokeWidth="7" />
        </g>
        <g fill="#ff8ede" opacity="0.6" filter="url(#rb-eye)">
          <ellipse cx="164" cy="212" rx="13" ry="8" />
          <ellipse cx="316" cy="212" rx="13" ry="8" />
        </g>
      </svg>
    </>
  )
}

function ChestMark() {
  return (
    <svg viewBox={VIEWBOX} className="robot-layer" aria-hidden="true">
      <g transform="translate(212 380) scale(1.2)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        {[['#8fe9ff', 9, 0.5, 'url(#rb-inner)'], ['#fff', 4.5, 0.95]].map(([stroke, width, opacity, filter]) => (
          <g key={width} stroke={stroke} strokeWidth={width} opacity={opacity} filter={filter}>
            <path d="M3 3v26M18 3 5 16l13 13" />
            <ellipse cx="33.5" cy="16" rx="10.5" ry="13" />
          </g>
        ))}
      </g>
    </svg>
  )
}

const SPRING = { stiffness: 110, damping: 18, mass: 0.6 }

export default function RobotMascot({ onActivate }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [waving, setWaving] = useState(false)

  // Cursor position relative to the robot, from -1 to 1 on each axis.
  const px = useSpring(0, SPRING)
  const py = useSpring(0, SPRING)

  useEffect(() => {
    if (reduced) return
    const onMove = (e) => {
      if (e.pointerType === 'touch' || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      const clamp = (v) => Math.max(-1, Math.min(1, v))
      px.set(clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45)))
      py.set(clamp((e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5)))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, px, py])

  useEffect(() => {
    if (!waving) return
    const t = setTimeout(() => setWaving(false), 1750)
    return () => clearTimeout(t)
  }, [waving])

  // The further forward a layer sits, the more it moves. That gives the head depth.
  const headX = useTransform(px, (v) => `${v * 1.6}%`)
  const headY = useTransform(py, (v) => `${v * 1}%`)
  const headR = useTransform(px, (v) => v * 4)
  const visorX = useTransform(px, (v) => `${v * 2}%`)
  const visorY = useTransform(py, (v) => `${v * 1.3}%`)
  const faceX = useTransform(px, (v) => `${v * 4}%`)
  const faceY = useTransform(py, (v) => `${v * 2.2}%`)

  return (
    <button
      ref={ref}
      type="button"
      onClick={onActivate}
      onPointerEnter={() => setWaving(true)}
      onFocus={() => setWaving(true)}
      aria-label="Chat with the robot guide"
      className={`relative block aspect-[480/620] w-full rounded-[3rem] ${waving ? 'robot-waving' : ''}`}
    >
      <SharedDefs />
      <div className="robot-hop absolute inset-0">
        <div className="drift absolute inset-0" style={{ '--drift': '-9px', '--drift-t': '5.5s' }}>
          <Part name="legs" />
          <Part name="armL" />
          <div className="robot-layer robot-arm-r"><Part name="armR" /></div>
          <Part name="torso" />
          <Twinkle name="torso" count={9} />
          <ChestMark />
          <m.div className="robot-layer" style={{ x: headX, y: headY, rotate: headR, transformOrigin: '50% 46%' }}>
            <Part name="head" />
            <Twinkle name="head" count={14} />
            <Headset />
            <m.div className="robot-layer" style={{ x: visorX, y: visorY }}><Visor /></m.div>
            <m.div className="robot-layer" style={{ x: faceX, y: faceY }}><Face /></m.div>
            <MicBoom />
          </m.div>
        </div>
      </div>
    </button>
  )
}
