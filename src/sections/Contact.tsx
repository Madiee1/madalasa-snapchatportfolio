import { motion } from 'framer-motion'
import { GitBranch, Mail, Phone } from 'lucide-react'
import ResumeButton from '../components/ResumeButton'
import Bitmoji from '../components/Bitmoji'
import LinkButton from '../components/LinkButton'
import { Pip, Star } from '../components/Art'
import { contact, profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="bg-[#FBF5E6]">
      <div className="section">
        <div className="relative mx-auto max-w-3xl pt-10">
          <div className="absolute left-0 top-0 h-12 w-52 rounded-t-2xl bg-[#E8D800]" />
          <div className="relative rounded-3xl rounded-tl-none bg-[#FFFC00] px-4 pb-8 pt-6 shadow-2xl sm:px-10">
            <motion.div className="paper relative px-5 py-10 text-center shadow-lg sm:px-10"
              initial={{ y: 70, rotate: -3 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', damping: 14 }}>
              <Star className="absolute left-4 top-4 w-7" />
              <Pip className="absolute -right-3 -top-8 w-20" />
              <h2 className="serif text-5xl leading-none sm:text-6xl">Let’s Create Something Amazing!</h2>
              <p className="mx-auto mt-5 max-w-[56ch] text-lg">
                Have an opportunity, an interesting idea, or a team looking for someone passionate about technology? I’d love to connect.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ResumeButton />
                <LinkButton href={`mailto:${contact.email}`} missing=""><Mail size={18} /> Contact Me</LinkButton>
                <LinkButton href={`tel:+91${contact.phone}`} missing=""><Phone size={18} /> Call me</LinkButton>
                <LinkButton href={contact.github} missing=""><GitBranch size={18} /> GitHub</LinkButton>
              </div>
              <p className="mt-5 select-all break-words">{contact.email}</p>
              <p className="select-all">+91 {contact.phone}</p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <Bitmoji pose="wave" className="w-28" />
                <p className="hand text-3xl">thank you, see you soon!</p>
              </div>
            </motion.div>
          </div>
        </div>
        <footer className="mt-12 text-center text-sm text-neutral-600">
          <p>{profile.name}. A personal portfolio, not affiliated with or endorsed by Snap Inc.</p>
          <a href="#about" className="mt-2 inline-block underline">Back to the top</a>
        </footer>
      </div>
    </section>
  )
}
