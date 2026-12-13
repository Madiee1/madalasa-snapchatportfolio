import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let dots: { x: number; y: number; life: number }[] = []
    let frame = 0
    const size = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dots = dots.filter((d) => (d.life -= 0.045) > 0)
      for (const d of dots) {
        ctx.beginPath()
        ctx.arc(d.x, d.y, 5 * d.life, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 214, 0, ${d.life * 0.8})`
        ctx.fill()
      }
      frame = dots.length ? requestAnimationFrame(draw) : 0
    }
    const move = (e: PointerEvent) => {
      dots.push({ x: e.clientX + 8, y: e.clientY + 12, life: 1 })
      if (!frame) frame = requestAnimationFrame(draw)
    }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      window.removeEventListener('resize', size)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[95]" />
}
