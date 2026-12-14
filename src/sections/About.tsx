import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Bitmoji from '../components/Bitmoji'
import Heading from '../components/Heading'
import { Clip, Pip } from '../components/Art'
import { notebook, profile } from '../data/content'
import { photo, walking } from '../data/assets'

export default function About() {
  const [page, setPage] = useState(0)
  return (
    <section id="about" className="section">
      <div className="flex items-center justify-between gap-8">
      <div>
      <p className="serif max-w-4xl text-4xl leading-[1.05] sm:text-6xl">{profile.motto}</p>
      <p className="mt-4 max-w-[68ch] text-lg">
        I’m an Information Technology graduate building with Java, Python, React and Node.js, with project work in LLM security.
      </p>
      <div className="mb-20 mt-6 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-primary">See my projects</a>
        <a href="#contact" className="btn">Contact me</a>
      </div>
      </div>
      {walking && (
        <motion.img src={walking} alt="Bitmoji walking in" className="mb-10 hidden h-96 w-auto lg:block"
          initial={{ x: 80, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
      )}
      </div>

      <Heading title="About me" note="a few pages from my notebook" />
      <div className="relative mx-auto w-full max-w-5xl rounded-2xl bg-black p-2 shadow-2xl sm:p-3">
        <div className="relative grid md:grid-cols-2">
          <div className="paper ruled min-w-0 rounded-t-lg p-5 sm:p-6 md:rounded-l-lg md:rounded-tr-none">
            <div className="relative mb-8 w-52 max-w-[80%] -rotate-2 bg-white p-2 pb-1 shadow-lg">
              <Clip className="absolute -top-5 right-4 w-5" />
              {photo && <img src={photo} alt={`Photograph of ${profile.name}`} className="aspect-[4/5] w-full object-cover object-top" />}
              <p className="hand text-center text-xl">this is me</p>
              <Bitmoji className="absolute -bottom-8 -right-12 w-24 rotate-6" />
            </div>
            <h3 className="hand text-4xl">{profile.name}</h3>
            <p className="mt-3 max-w-[60ch]">{profile.intro}</p>
            <p className="mt-4 font-bold">B.Tech, Information Technology</p>
            <p>{profile.college}</p>
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-y-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col justify-between md:flex">
            {Array.from({ length: 9 }, (_, i) => <span key={i} className="block h-2.5 w-9 rounded-full border border-black/40 bg-gradient-to-b from-white to-neutral-400" />)}
          </div>

          <div className="paper ruled flex min-w-0 flex-col rounded-b-lg border-t-2 border-dashed border-black/20 px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6 md:rounded-r-lg md:rounded-bl-none md:border-l md:border-t-0">
            <div role="tablist" aria-label="Notebook pages" className="flex flex-wrap gap-2">
              {notebook.map((n, i) => (
                <button key={n.tab} role="tab" aria-selected={page === i} aria-controls="note-page" onClick={() => setPage(i)}
                  className={`folder-tab ${page === i ? 'bg-[#FFFC00]' : 'bg-white'}`}>
                  {n.tab}
                </button>
              ))}
            </div>
            <div id="note-page" role="tabpanel" className="min-h-40 flex-1 pb-1 pt-5" style={{ perspective: 1400 }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={page} style={{ transformOrigin: 'left' }}
                  initial={{ rotateY: 70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: -60, opacity: 0 }} transition={{ duration: 0.28 }}>
                  <h3 className="serif text-4xl">{notebook[page].tab}</h3>
                  <p className="mt-4 max-w-[52ch] text-lg leading-8">{notebook[page].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="grid min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 pb-1">
              <Pip className="w-12 justify-self-start sm:w-14" />
              <button onClick={() => setPage((page + 1) % notebook.length)} className="hand justify-self-center whitespace-nowrap text-2xl underline decoration-[#FFDD00] decoration-4 underline-offset-4">turn the page</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
