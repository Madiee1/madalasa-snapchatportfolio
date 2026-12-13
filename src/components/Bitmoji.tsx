import { motion } from 'framer-motion'
import { bitmoji } from '../data/assets'
import { profile } from '../data/content'

/** Shows your uploaded Bitmoji, or a labelled empty slot. It never draws a substitute person. */
export default function Bitmoji({ pose = 'main', className = '', label = true }: { pose?: keyof typeof bitmoji; className?: string; label?: boolean }) {
  const src = bitmoji[pose]
  const wave = pose === 'wave'
  return (
    <motion.div className={`aspect-square origin-bottom ${className}`}
      animate={wave ? { rotate: [0, -7, 7, -5, 0] } : undefined}
      transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}>
      {src ? (
        <img src={src} alt={`${profile.name}'s Bitmoji`} className="h-full w-full object-contain" />
      ) : (
        <div role="img" aria-label="Space for your Bitmoji" className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-black bg-[#FFFC00] p-1 text-center">
          <span className="hand leading-none" style={{ fontSize: label ? '1.15rem' : '.8rem' }}>{label ? 'your Bitmoji goes here' : 'you'}</span>
        </div>
      )}
    </motion.div>
  )
}
