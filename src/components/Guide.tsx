import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Bitmoji from './Bitmoji'
import { useActiveSection } from './Nav'

const lines: Record<string, string> = {
  about: 'Hi, welcome in! Flip through my notebook.',
  skills: 'Tap a skill to see where I used it.',
  projects: 'Pick a photo off the line.',
  journey: 'Here is where I have learned so far.',
  work: 'Open a folder that interests you.',
  contact: 'Thanks for visiting. Say hello!',
}

/** The Bitmoji guide: a short notification for each section, which then tucks itself away. */
export default function Guide() {
  const active = useActiveSection()
  const [show, setShow] = useState(true)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    setShow(true)
    const t = setTimeout(() => setShow(false), 3800)
    return () => clearTimeout(t)
  }, [active])

  if (muted) return null
  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-30 flex items-end gap-2">
      <AnimatePresence mode="wait">
        {show && (
          <motion.div key={active} className="pointer-events-auto flex max-w-[15rem] items-start gap-2 rounded-2xl rounded-br-sm border-2 border-black bg-[#FFFC00] py-2 pl-3 pr-1 text-sm font-medium"
            initial={{ opacity: 0, scale: 0.6, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}>
            <p>{lines[active]}</p>
            <button onClick={() => setMuted(true)} aria-label="Turn off guide messages" className="rounded-full p-1 hover:bg-black/10"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <Bitmoji pose="wave" label={false} className="w-12 shrink-0 sm:w-14" />
    </div>
  )
}
