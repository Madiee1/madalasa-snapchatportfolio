import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import Preview from './Preview'
import LinkButton from './LinkButton'
import type { Project } from '../data/content'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    close.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); setTimeout(() => before?.focus()) }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(e) => e.stopPropagation()}
        className="paper relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg p-5 sm:p-8"
        initial={{ rotateX: -35, y: 60 }} animate={{ rotateX: 0, y: 0 }} exit={{ y: 40 }} style={{ transformPerspective: 900, transformOrigin: 'top' }}>
        <button ref={close} onClick={onClose} aria-label="Close project" className="absolute right-3 top-3 z-10 rounded-full border-2 border-black bg-white p-2"><X size={18} /></button>
        <div className="mt-10 aspect-[10/7] overflow-hidden border-8 border-white shadow-lg sm:mt-8"><Preview id={project.id} title={project.title} /></div>
        <h3 id="project-title" className="serif mt-5 text-3xl leading-tight">{project.title}</h3>
        <p className="mt-3 max-w-[65ch]">{project.description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {project.tech.length ? project.tech.map((t) => <li key={t} className="rounded-full border border-black bg-white px-3 py-1 text-sm">{t}</li>) : <li className="hand text-xl">Tech stack to be added</li>}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={project.github} missing="The GitHub repository link has not been added yet." primary>GitHub</LinkButton>
          <LinkButton href={project.live} missing="A live demo link has not been added yet.">Live demo</LinkButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
