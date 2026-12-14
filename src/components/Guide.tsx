import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import Bitmoji from './Bitmoji'
import VideoModal from './VideoModal'
import { useActiveSection } from './Nav'

const lines: Record<string, string> = {
  about: 'Hi, welcome in! Tap me to watch my intro.',
  skills: 'Tap a skill to see where I used it.',
  projects: 'Pick a photo off the line.',
  journey: 'Here is where I have learned so far.',
  work: 'Open a folder that interests you.',
  contact: 'Thanks for visiting. Say hello!',
}

/** The Bitmoji guide: a short message for each section, and the button that plays the intro video. */
export default function Guide() {
  const active = useActiveSection()
  const [show, setShow] = useState(true)
  const [muted, setMuted] = useState(false)
  const [watching, setWatching] = useState(false)
  const closeVideo = useCallback(() => setWatching(false), [])

  useEffect(() => {
    setShow(true)
    const t = setTimeout(() => setShow(false), 3800)
    return () => clearTimeout(t)
  }, [active])

  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-30 flex items-end gap-2">
      <AnimatePresence mode="wait">
        {show && !muted && (
          <motion.div key={active} className="pointer-events-auto flex max-w-[15rem] items-start gap-2 rounded-2xl rounded-br-sm border-2 border-black bg-[#FFFC00] py-2 pl-3 pr-1 text-sm font-medium"
            initial={{ opacity: 0, scale: 0.6, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}>
            <p>{lines[active]}</p>
            <button onClick={() => setMuted(true)} aria-label="Turn off guide messages" className="rounded-full p-1 hover:bg-black/10"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button type="button" onClick={() => setWatching(true)} aria-label="Watch my video introduction" aria-haspopup="dialog"
        className="pointer-events-auto relative shrink-0 rounded-full border-[3px] border-black bg-[#FFFC00] p-1 shadow-xl"
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <Bitmoji pose="wave" label={false} className="w-14 sm:w-16" />
        <span aria-hidden className="absolute -left-1 -top-1 rounded-full bg-black p-1.5 text-[#FFFC00]"><Play size={12} fill="currentColor" /></span>
      </motion.button>
      <VideoModal open={watching} onClose={closeVideo} />
    </div>
  )
}
