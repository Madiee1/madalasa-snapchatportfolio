import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import Heading from '../components/Heading'
import Preview from '../components/Preview'
import { Pip, Star } from '../components/Art'
import { projects, type Project } from '../data/content'

const stories = [
  { title: 'Questioning the model', text: 'What happens when a prompt tries to take over, or to pull out what should stay hidden?', span: 'md:col-span-4 md:row-span-2', bg: '#CFE6F5', tilt: -1 },
  { title: 'Hardware talks back', text: 'Code that reaches past the browser to real devices.', span: 'md:col-span-2', bg: '#D9EFD8', tilt: 2 },
  { title: 'Seeing what’s on', text: 'Turning streaming activity into something readable.', span: 'md:col-span-2', bg: '#F8D4DC', tilt: -2 },
  { title: 'Small help for students', text: 'A nudge before a subscription or expense slips by.', span: 'md:col-span-3', bg: '#FFF3B0', tilt: 1 },
]

export default function Work({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="work" className="section relative">
      <Heading title="Find my work" note="four stories, one curious mind" />
      <Star className="absolute right-6 top-20 w-10" />
      <div className="grid gap-6 md:grid-cols-6">
        {stories.map((s, i) => (
          <motion.button key={s.title} onClick={() => onOpen(projects[i])} style={{ background: s.bg }}
            initial={{ rotate: s.tilt * 3, scale: 0.94 }} whileInView={{ rotate: s.tilt, scale: 1 }} viewport={{ once: true }} whileHover={{ rotate: 0, y: -6 }}
            className={`group flex flex-col p-4 text-left shadow-lg ${s.span}`}>
            <span className={`block w-full overflow-hidden border-8 border-white bg-white ${i === 0 ? 'aspect-[10/7]' : i === 3 ? 'aspect-[16/8]' : 'aspect-[10/6]'}`}>
              <Preview id={i + 1} title={projects[i].title} />
            </span>
            <span className={`serif mt-4 block leading-none ${i === 0 ? 'text-5xl' : 'text-3xl'}`}>{s.title}</span>
            <span className="mt-2 block max-w-[48ch]">{s.text}</span>
            <span className="hand mt-auto pt-3 text-2xl">open the folder</span>
          </motion.button>
        ))}
        <div className="flex items-center justify-center gap-4 p-6 md:col-span-3">
          <Camera aria-hidden size={44} />
          <p className="hand max-w-48 text-3xl leading-tight">next frame: your team?</p>
          <Pip className="w-20" />
        </div>
      </div>
    </section>
  )
}
