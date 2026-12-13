import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import Intro from './sections/Intro'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Work from './sections/Work'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import Nav from './components/Nav'
import Guide from './components/Guide'
import CursorTrail from './components/CursorTrail'
import ProjectModal from './components/ProjectModal'
import { Toast, ToastContext } from './components/Toast'
import type { Project } from './data/content'

export default function App() {
  const reduced = useReducedMotion()
  const [intro, setIntro] = useState(() => !window.location.hash)
  const [flash, setFlash] = useState(0)
  const [open, setOpen] = useState<Project | null>(null)
  const [toast, setToast] = useState('')

  const snap = useCallback(() => { if (!reduced) setFlash((n) => n + 1) }, [reduced])

  useEffect(() => {
    document.body.style.overflow = intro || open ? 'hidden' : ''
  }, [intro, open])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const enter = () => {
    snap()
    setIntro(false)
    window.scrollTo(0, 0)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ToastContext.Provider value={setToast}>
        <CursorTrail />
        <AnimatePresence>{intro && <Intro key="intro" onEnter={enter} />}</AnimatePresence>
        <div inert={intro || !!open}>
          <Nav onJump={snap} />
          <main className="overflow-x-clip">
            <About />
            <Skills onOpen={setOpen} />
            <Projects onOpen={setOpen} />
            <Journey />
            <Work onOpen={setOpen} />
            <Contact />
          </main>
          {!intro && <Guide />}
        </div>
        <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
        <Toast message={toast} />
        {flash > 0 && (
          <motion.div key={flash} aria-hidden className="pointer-events-none fixed inset-0 z-[90] bg-white"
            initial={{ opacity: 0.85 }} animate={{ opacity: 0 }} transition={{ duration: 0.55, ease: 'easeOut' }} />
        )}
      </ToastContext.Provider>
    </MotionConfig>
  )
}
