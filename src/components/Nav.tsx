import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'

export const sections = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['journey', 'Experience'], ['work', 'My work'], ['contact', 'Contact'],
] as const

export function useActiveSection() {
  const [active, setActive] = useState('about')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Nav({ onJump }: { onJump: () => void }) {
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
        <a href="#about" className="hand hidden shrink-0 text-2xl sm:block">K.S.L. Madalasa</a>
        <ul className="ml-auto flex min-w-0 gap-1 overflow-x-auto py-1">
          {sections.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} onClick={onJump} aria-current={active === id ? 'location' : undefined}
                className={`block rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${active === id ? 'bg-[#FFFC00]' : 'hover:bg-black/5'}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <motion.div aria-hidden className="h-1 origin-left bg-[#FFFC00]" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
