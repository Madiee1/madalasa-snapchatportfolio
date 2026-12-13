import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Camera, MessageCircle } from 'lucide-react'
import Bitmoji from '../components/Bitmoji'
import { Clip, Pip, Star } from '../components/Art'
import { profile } from '../data/content'

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const reduced = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const timer = useRef(0)
  const button = useRef<HTMLButtonElement>(null)
  const mx = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 40, damping: 15 })
  const far = useTransform(x, (v) => v * -14)
  const near = useTransform(x, (v) => v * 30)

  useEffect(() => { button.current?.focus({ preventScroll: true }); return () => clearTimeout(timer.current) }, [])

  const explore = () => {
    if (reduced) return onEnter()
    setLeaving(true)
    timer.current = window.setTimeout(onEnter, 750)
  }

  return (
    <motion.div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#CFE6F5]"
      exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.5 }}
      onPointerMove={(e) => mx.set(e.clientX / window.innerWidth - 0.5)}>
      {/* landscape */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <motion.svg style={{ x: far }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" className="absolute -left-6 h-full w-[calc(100%+3rem)]">
          <circle cx="930" cy="180" r="80" fill="#FFFC00" />
          {[[180, 150, 1, 18], [620, 100, 0.7, 24], [1010, 320, 0.85, 21]].map(([cx, cy, s, d]) => (
            <motion.g key={cx} animate={{ x: [0, 50, 0] }} transition={{ duration: d, repeat: Infinity, ease: 'easeInOut' }}>
              <path transform={`translate(${cx} ${cy}) scale(${s})`} d="M-90 30q-5-38 36-36 12-44 60-30 30-10 44 26 48-4 46 40z" fill="#fff" />
            </motion.g>
          ))}
          <path d="M0 560q190-150 420-40t420-60q200-100 360 20v320H0z" fill="#B9D9B0" />
          <path d="M0 650q260-120 520-20t680-50v220H0z" fill="#8FC183" />
          <path d="M0 735q320-80 640-10t560-30v105H0z" fill="#679F63" />
        </motion.svg>
        <motion.div style={{ x: near }} className="absolute inset-0">
          <Star className="absolute left-[8%] top-[18%] w-8" />
          <Star className="absolute right-[12%] top-[42%] w-6" delay={1} />
          <Star className="absolute left-[18%] bottom-[20%] w-5" delay={2} />
          <Pip className="absolute left-[4%] top-[48%] hidden w-24 md:block" />
          <Pip className="absolute right-[6%] bottom-[12%] w-14 md:w-20" />
          <Camera className="absolute left-[14%] top-[30%] hidden sm:block" size={36} />
          <MessageCircle className="absolute right-[10%] top-[58%] hidden sm:block" size={34} fill="#FFFC00" />
        </motion.div>
      </div>

      <div className="relative flex min-h-full items-center justify-center px-4 py-10">
        <motion.div role="dialog" aria-label="Welcome" className="relative w-full max-w-xl pt-8"
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          {/* back of folder */}
          <div className="absolute left-0 top-0 h-10 w-44 rounded-t-2xl bg-[#E8D800]" />
          <div className="absolute inset-x-0 bottom-0 top-8 rounded-2xl rounded-tl-none bg-[#E8D800] shadow-2xl" />

          <motion.div className="paper relative z-10 mx-3 rounded-t-md px-5 pb-10 pt-6 text-center shadow-md sm:mx-6 sm:px-8"
            initial={{ y: 80 }} animate={leaving ? { y: -90, rotate: -2 } : { y: 0, rotate: -0.6 }} transition={{ delay: leaving ? 0 : 0.9, type: 'spring', damping: 16 }}>
            <div className="relative mx-auto mb-4 w-36 rotate-3 bg-white p-2 pb-1 shadow-lg sm:w-44">
              <Clip className="absolute -top-5 left-3 w-5" />
              <Bitmoji className="w-full" />
              <p className="hand text-lg">hey, it's me!</p>
            </div>
            <h1 className="serif text-4xl uppercase leading-none sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-sm font-bold uppercase sm:text-base">{profile.role} <span aria-hidden>|</span><span className="block">{profile.degree}</span></p>
            <p className="hand mx-auto mt-3 max-w-sm text-2xl leading-tight">“{profile.quote}”</p>
          </motion.div>

          {/* front pocket */}
          <div className="relative z-20 -mt-5 rounded-2xl bg-[#FFFC00] px-4 py-5 text-center shadow-[0_-8px_18px_rgba(0,0,0,.14)]">
            <button ref={button} onClick={explore} disabled={leaving} className="btn btn-dark text-lg">Explore My World</button>
          </div>

          {/* cover, which swings open once on load */}
          {!reduced && (
            <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-8 z-30 flex items-center justify-center rounded-2xl rounded-tl-none bg-[#FFFC00] shadow-xl [backface-visibility:hidden]"
              style={{ transformOrigin: 'bottom', transformPerspective: 1200 }}
              initial={{ rotateX: 0, opacity: 1 }} animate={{ rotateX: -105, opacity: 0 }}
              transition={{ delay: 0.7, duration: 0.9, ease: [0.6, 0, 0.3, 1], opacity: { delay: 1.3, duration: 0.3 } }}>
              <span className="hand text-5xl">my world</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
