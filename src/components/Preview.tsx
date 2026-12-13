import { screenshot } from '../data/assets'
import { Sketch } from './Art'

export default function Preview({ id, title }: { id: number; title: string }) {
  const src = screenshot(id)
  return src
    ? <img src={src} alt={`Screenshot of ${title}`} loading="lazy" className="h-full w-full object-cover object-top" />
    : <Sketch id={id} />
}
