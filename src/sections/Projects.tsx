import { motion } from 'framer-motion'
import Heading from '../components/Heading'
import Preview from '../components/Preview'
import LinkButton from '../components/LinkButton'
import { projects, type Project } from '../data/content'

export default function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projects" className="section">
      <Heading title="Projects" note="hung out to dry, fresh from the darkroom" />
      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.id} className="relative pt-8">
            {/* the line and its peg */}
            <svg aria-hidden viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute -inset-x-4 top-1 h-6 w-[calc(100%+2rem)]">
              <path d="M0 4Q50 22 100 4" fill="none" stroke="#000" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span aria-hidden className="absolute left-1/2 top-2 z-10 h-12 w-5 -translate-x-1/2 rounded-sm border-2 border-black bg-[#E9C58B]" />
            <motion.article className="group flex h-[calc(100%-1rem)] flex-col border border-black/10 bg-white p-4 shadow-xl" style={{ transformOrigin: 'top center' }}
              initial={{ rotate: i % 2 ? 5 : -5 }} whileInView={{ rotate: i % 2 ? 1 : -1 }} viewport={{ once: true }}
              whileHover={{ rotate: [null, 2.5, -2, 1, 0] }} transition={{ duration: 0.9 }}>
              <button onClick={() => onOpen(p)} aria-label={`Preview ${p.short}`} className="aspect-[10/7] w-full overflow-hidden">
                <span className="block h-full w-full transition-transform duration-500 group-hover:scale-110"><Preview id={p.id} title={p.title} /></span>
              </button>
              <p className="hand mt-2 text-2xl">{p.short}</p>
              <h3 className="serif text-2xl leading-tight">{p.title}</h3>
              <p className="mt-2 text-[.95rem]">{p.description}</p>
              <p className="mt-3 text-sm text-neutral-600">{p.tech.length ? p.tech.join(', ') : 'Tech stack to be added'}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                <button className="btn btn-primary" onClick={() => onOpen(p)}>View Project</button>
                <LinkButton href={p.github} missing="The GitHub repository link has not been added yet.">GitHub</LinkButton>
              </div>
            </motion.article>
          </li>
        ))}
      </ul>
    </section>
  )
}
