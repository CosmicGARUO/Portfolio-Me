import { useId } from 'react'
import { useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import { useTypedRoles } from '../hooks/useTypedRoles'
import RobotMascot from './RobotMascot'

function CodeIcon({ className }) {
  const id = useId() // unique, because a gradient inside a hidden icon cannot be shared
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#7ee7f0" />
          <stop offset="0.5" stopColor="#8f8bff" />
          <stop offset="1" stopColor="#dca6f4" />
        </linearGradient>
      </defs>
      <path d="M17 8 4 20l13 12M47 8l13 12-13 12M37 4 27 36" />
    </svg>
  )
}

function Sparkle({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor">
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" />
    </svg>
  )
}

const drift = (distance, seconds, delay = 0, rotate = 0) => ({
  '--drift': `${distance}px`,
  '--drift-t': `${seconds}s`,
  '--drift-r': `${rotate}deg`,
  animationDelay: `${delay}s`,
})

function Stage({ onChat }) {
  return (
    <div className="relative mx-auto w-[min(54vw,13rem)] sm:w-72 lg:w-full lg:max-w-[26rem]">
      {/* Floor */}
      <div className="pointer-events-none absolute left-1/2 top-[84%] h-72 w-[170%] -translate-x-1/2" aria-hidden="true">
        <div className="floor-grid h-full w-full" />
        <div
          className="absolute inset-x-[18%] -top-2 h-28"
          style={{
            background: `radial-gradient(34% 50% at 40% 42%, rgb(96 170 255 / 0.5), transparent),
              radial-gradient(34% 50% at 60% 42%, rgb(244 120 220 / 0.45), transparent)`,
          }}
        />
      </div>

      {/* Browser window behind the robot */}
      <div
        className="absolute -inset-x-[9%] -top-[5%] bottom-[8%] rounded-2xl border border-[#a9b4ff]/40 bg-[#0b0a1c]/80"
        style={{
          transform: 'perspective(1100px) rotateY(-9deg) rotateX(2deg)',
          boxShadow: '0 0 50px -12px rgb(120 110 255 / 0.55), inset 0 0 60px -20px rgb(120 110 255 / 0.5)',
        }}
        aria-hidden="true"
      >
        <div className="flex gap-2 border-b border-white/10 px-4 py-3.5">
          {['#9fe9ff', '#b9c4ff', '#d9b8ff'].map((c) => (
            <span key={c} className="size-3 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-[94%] translate-y-[4%]">
        <RobotMascot onActivate={onChat} />
      </div>

      {/* Floating decorations */}
      <div className="pointer-events-none" aria-hidden="true">
        <div className="drift absolute -right-[30%] -top-[2%] w-20 sm:-right-[18%] sm:top-[2%] space-y-2 rounded-lg border border-white/20 bg-[#151231]/90 p-3 shadow-xl sm:w-28" style={drift(-12, 6.5, -2, 2)}>
          <div className="h-1.5 w-full rounded bg-[#a9c8ff]" />
          <div className="h-1.5 w-3/4 rounded bg-[#8fa8ff]" />
          <div className="h-1.5 w-1/2 rounded bg-[#8fd8ff]" />
        </div>
        <div className="drift absolute -left-[30%] bottom-[7%] hidden rounded-xl border border-white/15 bg-[#12102a]/90 px-4 py-3 shadow-xl sm:block lg:hidden xl:block" style={drift(-16, 7.5, -4, -3)}>
          <CodeIcon className="w-14" />
        </div>
        <Sparkle className="drift absolute -right-[4%] -top-[10%] size-5 text-[#cfe3ff]" style={drift(-10, 5, -1, 20)} />
        <Sparkle className="drift absolute -left-[14%] top-[6%] hidden size-4 text-lavender sm:block" style={drift(-14, 6, -3, 25)} />
        <Sparkle className="drift absolute -left-[17%] top-[58%] size-3 text-mint" style={drift(-12, 7, -5, 20)} />
        <Sparkle className="drift absolute -right-[16%] top-[62%] hidden size-3.5 text-pink sm:block" style={drift(-12, 5.5, -2, 20)} />
      </div>
    </div>
  )
}

export default function Hero({ onChat, onChatIntent }) {
  const reduced = useReducedMotion()
  const typed = useTypedRoles(profile.roles, !reduced)

  return (
    <section id="home" className="relative px-5 pb-24 pt-8 sm:px-10 sm:pt-12 lg:px-14 lg:pb-36 lg:pt-20">
      <div className="drift pointer-events-none absolute -left-7 bottom-[24%] hidden xl:block" style={drift(-18, 8)} aria-hidden="true">
        <CodeIcon className="w-14" />
      </div>

      <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="rise relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <h1 className="text-[clamp(1.4rem,6.6vw,2.6rem)] font-normal leading-[1.32] sm:text-[clamp(2rem,5.2vw,2.6rem)] lg:text-[clamp(1.8rem,2.8vw,2.45rem)]">
            {profile.name},{' '}
            <span className="sm:block">
              <span className="text-iridescent">{profile.heroHighlight}</span>
            </span>{' '}
            {profile.heroRest}
          </h1>

          <p className="mt-6 min-h-8 text-lg font-medium text-white sm:text-xl">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">
              {reduced ? (
                profile.roles.join(' / ')
              ) : (
                <>
                  {typed}
                  <span className="caret ml-1 inline-block h-[1.1em] w-0.5 translate-y-[0.18em] bg-mint" />
                </>
              )}
            </span>
          </p>

          <p className="mx-auto mt-3 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {profile.heroText}
          </p>

          <button
            type="button"
            onClick={onChat}
            onPointerEnter={onChatIntent}
            onFocus={onChatIntent}
            className="btn-holo mt-9 whitespace-nowrap rounded-2xl px-6 py-5 text-[clamp(0.7rem,3.5vw,0.875rem)] sm:px-8 sm:text-base"
          >
            START CONVERSATION
          </button>
        </div>

        <div className="order-1 pt-6 lg:order-2 lg:pr-6 lg:pt-0">
          <Stage onChat={onChat} />
        </div>
      </div>
    </section>
  )
}
