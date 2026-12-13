import { lazy, Suspense, useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

const loadChat = () => import('./components/ChatPanel')
const ChatPanel = lazy(loadChat)
const ProjectModal = lazy(() => import('./components/ProjectModal'))

export default function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [project, setProject] = useState(null)
  const openChat = useCallback(() => setChatOpen(true), [])
  const closeChat = useCallback(() => setChatOpen(false), [])
  const closeProject = useCallback(() => setProject(null), [])

  return (
    <>
      <a href="#main" className="btn-holo fixed left-4 top-4 z-[70] -translate-y-24 rounded-xl px-4 py-2 focus:translate-y-0">
        Skip to content
      </a>
      <Background />
      <ScrollProgress />

      {/* Outer hairline frame around the main glass panel */}
      <div className="mx-auto max-w-[78rem] p-2 sm:p-5 lg:p-10">
        <div className="rounded-[1.75rem] border border-white/10 p-1.5 sm:rounded-[2.125rem] sm:p-2.5">
          <div
            className="rounded-3xl border border-white/12"
            style={{
              background: `radial-gradient(46rem 34rem at 4% 0, rgb(74 62 158 / 0.4), transparent 72%),
                radial-gradient(44rem 34rem at 100% 42%, rgb(84 58 170 / 0.22), transparent 72%),
                radial-gradient(46rem 36rem at 0% 72%, rgb(52 70 160 / 0.2), transparent 72%),
                radial-gradient(44rem 34rem at 100% 100%, rgb(96 60 180 / 0.28), transparent 72%),
                linear-gradient(rgb(13 11 26 / 0.72), rgb(10 10 18 / 0.6))`,
            }}
          >
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              <Hero onChat={openChat} onChatIntent={loadChat} />
              <Projects onOpen={setProject} />
              <Skills onOpen={setProject} />
              <About />
              <Education />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </div>

      <Suspense fallback={null}>
        <AnimatePresence>{chatOpen && <ChatPanel key="chat" onClose={closeChat} />}</AnimatePresence>
      </Suspense>
      <Suspense fallback={null}>
        <AnimatePresence>
          {project && <ProjectModal key={project.id} project={project} onClose={closeProject} />}
        </AnimatePresence>
      </Suspense>
    </>
  )
}
