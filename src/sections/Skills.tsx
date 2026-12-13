import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Code2, Database, Globe } from 'lucide-react'
import Heading from '../components/Heading'
import { projects, skillGroups, type Project } from '../data/content'

const look = [
  { Icon: Code2, color: '#FFFC00' }, { Icon: Globe, color: '#CFE6F5' },
  { Icon: Database, color: '#D9EFD8' }, { Icon: Brain, color: '#F8D4DC' },
]

export default function Skills({ onOpen }: { onOpen: (p: Project) => void }) {
  const [picked, setPicked] = useState('')
  const used = projects.filter((p) => p.skills.includes(picked))
  return (
    <section id="skills" className="bg-[#FBF5E6]">
      <div className="section">
        <Heading title="Technical skills" note="tap one to see the projects it shows up in" />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {skillGroups.map((g, gi) => {
            const { Icon, color } = look[gi]
            return (
              <motion.div key={g.title} whileHover={{ y: -4 }} className="relative pt-9">
                <h3 className="absolute left-0 top-0 flex h-10 items-center gap-2 rounded-t-2xl px-5 font-bold" style={{ background: color }}>{g.title}</h3>
                <div className="relative h-full rounded-2xl rounded-tl-none p-5 shadow-lg" style={{ background: color }}>
                  <motion.span aria-hidden className="absolute -top-6 right-5 rounded-full border-2 border-black bg-white p-3"
                    animate={{ y: [0, -6, 0] }} transition={{ duration: 3 + gi * 0.4, repeat: Infinity }}>
                    <Icon size={22} />
                  </motion.span>
                  <ul className="flex flex-wrap gap-3 rounded-lg bg-white/80 p-4 pt-6">
                    {g.skills.map((s, i) => (
                      <li key={s}>
                        <motion.button onClick={() => setPicked(picked === s ? '' : s)} aria-pressed={picked === s}
                          whileHover={{ scale: 1.08, rotate: 0 }} whileTap={{ scale: 0.95 }} style={{ rotate: i % 2 ? 1.5 : -1.5 }}
                          className={`rounded-md border-2 border-black px-3 py-2 font-medium shadow-[3px_3px_0_#000] ${picked === s ? 'bg-black text-[#FFFC00]' : 'bg-white'}`}>
                          {s}
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
        <div aria-live="polite" className="mt-8 min-h-14">
          {picked && (used.length ? (
            <p className="flex flex-wrap items-center gap-2">
              <strong>{picked} is part of:</strong>
              {used.map((p) => <button key={p.id} onClick={() => onOpen(p)} className="rounded-full border-2 border-black bg-white px-3 py-1 text-sm">{p.short}</button>)}
            </p>
          ) : <p>{picked} is in my toolkit, though not listed on the four projects here.</p>)}
        </div>
      </div>
    </section>
  )
}
