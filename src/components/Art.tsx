// Original decorations drawn for this site.
import { motion } from 'framer-motion'

/** "Pip", the portfolio's own little sprite. */
export function Pip({ className = '' }: { className?: string }) {
  return (
    <motion.svg aria-hidden viewBox="0 0 80 84" className={className}
      animate={{ y: [0, -9, 0], rotate: [-4, 4, -4] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M38 13c-2-8 5-12 10-8" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 48c0-22 13-35 30-35s30 13 30 35v26c-5 5-10 5-15 0-5 5-10 5-15 0-5 5-10 5-15 0-5 5-10 5-15 0z" fill="#FFFC00" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
      <path d="M26 41q4-5 8 0M46 41q4-5 8 0" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 51q7 8 14 0" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <circle cx="23" cy="52" r="4" fill="#F5A9B8" /><circle cx="57" cy="52" r="4" fill="#F5A9B8" />
    </motion.svg>
  )
}

export function Star({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.svg aria-hidden viewBox="0 0 24 24" className={`pointer-events-none ${className}`}
      animate={{ scale: [1, 0.65, 1], rotate: [0, 25, 0] }} transition={{ duration: 3, delay, repeat: Infinity }}>
      <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#FFFC00" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
    </motion.svg>
  )
}

export function Clip({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 60" className={className}>
      <path d="M7 16v30a5 5 0 0010 0V12a8 8 0 00-16 0v34a11 11 0 0022 0V16" fill="none" stroke="#777" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** Stand-in illustrations until real screenshots are added. */
export function Sketch({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" role="img" aria-label="Illustration, not a screenshot">
      <rect width="200" height="140" fill={['#CFE6F5', '#D9EFD8', '#F8D4DC', '#FFF3B0'][id - 1]} />
      <g fill="#fff" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {id === 1 && <><path d="M100 18l44 16v34c0 28-20 45-44 54-24-9-44-26-44-54V34z" /><rect x="84" y="62" width="32" height="28" rx="4" fill="#FFFC00" /><path d="M90 62v-8a10 10 0 0120 0v8M14 50h28M14 70h22M14 90h28M158 50h28M164 70h22M158 90h28" fill="none" /></>}
        {id === 2 && <><rect x="42" y="72" width="116" height="34" rx="7" /><circle cx="60" cy="89" r="5" fill="#FFFC00" /><path d="M78 89h58" /><path d="M76 48q24-22 48 0M87 60q13-12 26 0" fill="none" /><path d="M54 106v10M146 106v10" /></>}
        {id === 3 && <><rect x="28" y="24" width="144" height="88" rx="8" /><path d="M42 92l26-24 22 12 28-34 38 22" fill="none" /><path d="M88 112l-8 16h40l-8-16" /><circle cx="118" cy="46" r="6" fill="#FFFC00" /></>}
        {id === 4 && <><rect x="52" y="30" width="96" height="88" rx="8" /><path d="M52 52h96M74 22v16M126 22v16" /><path d="M70 72h16M96 72h16M122 72h10M70 94h16" /><circle cx="128" cy="98" r="18" fill="#FFFC00" /><path d="M128 88v11l7 4" fill="none" /></>}
      </g>
    </svg>
  )
}
