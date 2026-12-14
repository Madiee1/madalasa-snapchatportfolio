import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

const videos = {
  landscape: { src: 'videos/intro-landscape.mp4', poster: 'videos/intro-landscape.jpg', w: 16, h: 9 },
  portrait: { src: 'videos/intro-portrait.mp4', poster: 'videos/intro-portrait.jpg', w: 9, h: 16 },
}

// Phones (and upright touch screens) get 9:16. Laptops and desktops get 16:9.
const portraitQuery = '(max-width: 767px), (orientation: portrait) and (pointer: coarse)'

function Player({ onClose }: { onClose: () => void }) {
  // Chosen once on opening, so turning the phone does not restart the video.
  const [video] = useState(() => videos[window.matchMedia(portraitQuery).matches ? 'portrait' : 'landscape'])
  const player = useRef<HTMLVideoElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const page = document.documentElement
    const root = document.getElementById('root')!
    const opener = document.activeElement as HTMLElement | null
    const overflow = page.style.overflow
    page.style.overflow = 'hidden' // freeze the page behind
    root.inert = true
    close.current?.focus()
    player.current?.play().catch(() => {}) // if the browser refuses, the controls still work
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      page.style.overflow = overflow
      root.inert = false
      opener?.focus({ preventScroll: true })
    }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[100] flex touch-none items-center justify-center overscroll-contain bg-black/85 p-3"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label="Video introduction" onClick={(e) => e.stopPropagation()}
        className="relative mt-12" style={{ width: `min(94vw, calc((100dvh - 7rem) * ${video.w} / ${video.h}), 1100px)` }}
        initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} transition={{ type: 'spring', damping: 22, stiffness: 260 }}>
        <button ref={close} onClick={onClose} aria-label="Close video"
          className="absolute -top-12 right-0 rounded-full border-2 border-black bg-[#FFFC00] p-2"><X size={20} /></button>
        <video ref={player} src={video.src} poster={video.poster} controls playsInline preload="auto"
          className="block w-full rounded-2xl bg-black shadow-2xl" style={{ aspectRatio: `${video.w} / ${video.h}` }} />
      </motion.div>
    </motion.div>
  )
}

export default function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <Player onClose={onClose} />}</AnimatePresence>, document.body)
}
