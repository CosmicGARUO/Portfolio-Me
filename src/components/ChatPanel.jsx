import { useCallback, useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { greeting, quickReplies } from '../data/chat'

const THINKING_MS = 850
const CHAR_MS = 14

function Avatar() {
  return (
    <svg viewBox="0 0 48 40" className="w-11 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="avatar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ef0d8" />
          <stop offset="0.5" stopColor="#b9a6ff" />
          <stop offset="1" stopColor="#f4a6e6" />
        </linearGradient>
      </defs>
      <rect x="1" y="14" width="6" height="14" rx="3" fill="#b9a6ff" />
      <rect x="41" y="14" width="6" height="14" rx="3" fill="#f4a6e6" />
      <rect x="5" y="3" width="38" height="34" rx="16" fill="url(#avatar)" />
      <rect x="10" y="11" width="28" height="19" rx="9.5" fill="#0d0c30" />
      <circle cx="19" cy="19" r="2.6" fill="#fff" />
      <circle cx="29" cy="19" r="2.6" fill="#fff" />
      <path d="M21 24q3 3 6 0" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Types the text out. Screen readers get the whole message at once.
function Typewriter({ text, onProgress, onDone }) {
  const reduced = useReducedMotion()
  const [length, setLength] = useState(reduced ? text.length : 0)

  useEffect(() => {
    onProgress()
    if (length >= text.length) {
      onDone()
      return
    }
    const timer = setTimeout(() => setLength((n) => Math.min(n + 1, text.length)), CHAR_MS)
    return () => clearTimeout(timer)
  }, [length, text, onProgress, onDone])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, length)}</span>
    </>
  )
}

export default function ChatPanel({ onClose }) {
  const [messages, setMessages] = useState([])
  const [pending, setPending] = useState({ answer: greeting }) // the reply behind the typing dots
  const [writing, setWriting] = useState(false)
  const logRef = useRef(null)
  const closeRef = useRef(null)
  const busy = Boolean(pending) || writing

  const scrollDown = useCallback(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [])

  // Focus moves into the panel on open and back to the opener on close.
  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus({ preventScroll: true })
    return () => opener?.focus?.({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    scrollDown()
    if (!pending) return
    const timer = setTimeout(() => {
      setMessages((list) => [...list, { from: 'bot', text: pending.answer, action: pending.action }])
      setPending(null)
      setWriting(true)
    }, THINKING_MS)
    return () => clearTimeout(timer)
  }, [pending, scrollDown])

  const ask = (reply) => {
    setMessages((list) => [...list, { from: 'user', text: reply.question }])
    setPending(reply)
  }

  const goTo = useCallback(
    (id) => {
      document.getElementById(id)?.scrollIntoView()
      if (window.innerWidth < 768) onClose() // the panel covers the page on phones
    },
    [onClose],
  )

  const lastAction = messages.at(-1)?.action
  const onDone = useCallback(() => {
    setWriting(false)
    if (lastAction === 'projects') goTo('projects')
  }, [lastAction, goTo])

  return (
    <m.div
      role="dialog"
      aria-label="Chat with the robot guide"
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-2 bottom-2 z-50 flex h-[min(36rem,calc(100dvh-5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#141029]/80 shadow-[0_30px_90px_-20px_rgb(120_90_255/0.65)] backdrop-blur-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[25rem]"
    >
      <div className="flex items-center gap-3 border-b border-white/12 px-5 py-4">
        <Avatar />
        <div className="flex-1">
          <h2 className="font-semibold">Robot guide</h2>
          <p className="text-sm text-muted">Scripted answers from the resume</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
        >
          <X className="size-5" />
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        tabIndex={0}
        aria-label="Conversation"
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-5 text-[0.95rem] leading-relaxed focus-visible:-outline-offset-4"
      >
        {messages.map((msg, i) => {
          const typing = writing && i === messages.length - 1
          return msg.from === 'user' ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-lavender px-4 py-2.5 font-medium text-[#120f22]">
              {msg.text}
            </p>
          ) : (
            <div key={i} className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/8 px-4 py-2.5">
              <p className="whitespace-pre-line break-words">
                {typing ? <Typewriter text={msg.text} onProgress={scrollDown} onDone={onDone} /> : msg.text}
              </p>
              {msg.action === 'contact' && !typing && (
                <button type="button" onClick={() => goTo('contact')} className="mt-2 rounded py-1 font-semibold text-mint underline-offset-4 hover:underline">
                  Go to the contact form
                </button>
              )}
            </div>
          )
        })}
        {pending && (
          <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/8 px-4 py-4">
            <span className="sr-only">Robot is typing</span>
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot size-1.5 rounded-full bg-mint" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-white/12 p-4">
        {quickReplies.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-disabled={busy}
            onClick={() => !busy && ask(r)}
            className="rounded-full border border-lavender/45 bg-lavender/10 px-3.5 py-2 text-sm font-medium transition-[opacity,background-color] hover:bg-lavender/25 aria-disabled:opacity-50"
          >
            {r.question}
          </button>
        ))}
      </div>
    </m.div>
  )
}
