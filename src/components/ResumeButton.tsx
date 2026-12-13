import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import LinkButton from './LinkButton'
import { useToast } from './Toast'
import { resume } from '../data/assets'

const filename = 'KSL-Madalasa-Resume.pdf'
type Saver = { save: (file: { filename: string; data: Blob }) => Promise<unknown> }

/** A normal download on your own site. Inside a claude.ai preview, which blocks those, it uses the viewer's save. */
export default function ResumeButton() {
  const toast = useToast()
  const [saver, setSaver] = useState<Saver | null>(null)
  useEffect(() => {
    const host = (window as { claude?: { use?: (name: string) => Promise<Saver | null> } }).claude
    host?.use?.('downloads').then(setSaver, () => {})
  }, [])
  const label = <><Download size={18} /> Download My Resume</>

  if (saver && resume?.startsWith('data:')) {
    const encoded = resume.split(',')[1]
    const save = () => {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
      saver.save({ filename, data: new Blob([bytes], { type: 'application/pdf' }) })
        .catch(() => toast('The resume was not saved.'))
    }
    return <button type="button" className="btn btn-primary" onClick={save}>{label}</button>
  }
  return <LinkButton href={resume} download={filename} missing="The resume PDF has not been added yet." primary>{label}</LinkButton>
}
