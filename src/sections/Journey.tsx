import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Briefcase, GraduationCap, Laptop } from 'lucide-react'
import Heading from '../components/Heading'
import { walking } from '../data/assets'
import { journey } from '../data/content'

export default function Journey() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 80%', 'end 50%'] })
  return (
    <section id="journey" className="bg-black text-white">
      <div className="section grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Heading title="Experience and education" note="pinned to the wall" />
          <div className="flex items-end text-black">
            {walking && <img src={walking} alt="Bitmoji walking" className="h-60 w-auto" />}
            <Laptop aria-hidden size={130} strokeWidth={1} className="-ml-3 text-[#FFFC00]" />
          </div>
        </div>
        <ol ref={list} className="relative space-y-10 pl-10">
          <span aria-hidden className="absolute bottom-0 left-3 top-0 w-0.5 bg-white/20" />
          <motion.span aria-hidden className="absolute bottom-0 left-3 top-0 w-0.5 origin-top bg-[#FFFC00]" style={{ scaleY: scrollYProgress }} />
          {journey.map((j, i) => (
            <motion.li key={j.place} className="relative bg-[#FBF5E6] p-6 text-black shadow-2xl"
              initial={{ x: 50, rotate: 4 }} whileInView={{ x: 0, rotate: i % 2 ? 1 : -1 }} viewport={{ once: true, margin: '-60px' }}>
              <span aria-hidden className="absolute -left-[2.35rem] top-6 h-5 w-5 rounded-full border-4 border-black bg-[#FFFC00]" />
              <span aria-hidden className="tape" />
              <p className="flex items-center gap-2 text-sm">
                {j.kind === 'Education' ? <GraduationCap size={18} /> : <Briefcase size={18} />} {j.kind}{j.when && `, ${j.when}`}
              </p>
              <h3 className="serif mt-2 text-3xl leading-tight">{j.title}</h3>
              <p className="mt-1 font-medium">{j.place}</p>
              {j.detail && <p className="mt-2 text-sm">{j.detail}</p>}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
