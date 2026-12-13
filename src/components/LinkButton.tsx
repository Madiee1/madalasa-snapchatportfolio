import type { ReactNode } from 'react'
import { useToast } from './Toast'

/** A real link when you've supplied a URL; otherwise a dashed button that says what's missing. */
export default function LinkButton({ href, missing, primary, children, download }: { href?: string; missing: string; primary?: boolean; children: ReactNode; download?: string }) {
  const toast = useToast()
  const cls = `btn ${primary ? 'btn-primary' : ''}`
  if (!href) return <button type="button" className={`${cls} border-dashed`} onClick={() => toast(missing)}>{children}</button>
  const external = href.startsWith('http')
  return <a className={cls} href={href} download={download} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}</a>
}
