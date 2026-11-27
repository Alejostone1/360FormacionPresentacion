import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Cada escena define la posición y el color de tres luces ambientales; al cambiar de escena se desplazan (continuidad de cámara). */
const SCENES: [string, number, number][][] = [
  [['#DEE8F5', 72, 40], ['#D8EDE3', 88, 85], ['#F8EACB', 10, 10]],
  [['#F7DFD2', 20, 30], ['#DEE8F5', 80, 70], ['#F8EACB', 60, 10]],
  [['#F7DFD2', 70, 50], ['#F8EACB', 20, 80], ['#DEE8F5', 90, 10]],
  [['#DEE8F5', 30, 60], ['#D8EDE3', 85, 25], ['#F7DFD2', 60, 95]],
  [['#D8EDE3', 50, 70], ['#DEE8F5', 15, 20], ['#F8EACB', 90, 80]],
  [['#DEE8F5', 30, 50], ['#DDD6F1', 75, 30], ['#D8EDE3', 60, 90]],
  [['#D8EDE3', 25, 40], ['#F8EACB', 80, 60], ['#DEE8F5', 50, 5]],
  [['#DEE8F5', 50, 50], ['#D8EDE3', 10, 90], ['#DDD6F1', 90, 10]],
  [['#F8EACB', 20, 20], ['#D8EDE3', 80, 80], ['#DEE8F5', 85, 15]],
  [['#DDD6F1', 75, 35], ['#DEE8F5', 15, 70], ['#F8EACB', 50, 100]],
  [['#D8EDE3', 30, 30], ['#F7DFD2', 85, 70], ['#DEE8F5', 55, 5]],
  [['#DEE8F5', 60, 50], ['#DDD6F1', 15, 15], ['#D8EDE3', 90, 90]],
  [['#F8EACB', 70, 30], ['#D8EDE3', 20, 75], ['#DEE8F5', 95, 85]],
  [['#D8EDE3', 15, 35], ['#DEE8F5', 75, 25], ['#F7DFD2', 60, 90]],
  [['#DEE8F5', 72, 45], ['#D8EDE3', 20, 80], ['#F8EACB', 40, 8]],
]

export function Atmosphere({ index }: { index: number }) {
  const scene = SCENES[index] ?? SCENES[0]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {scene.map(([c, x, y], i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: ['62vmax', '50vmax', '40vmax'][i], height: ['62vmax', '50vmax', '40vmax'][i], filter: 'blur(70px)', translate: '-50% -50%' }}
          animate={{ left: `${x}%`, top: `${y}%`, backgroundColor: c, opacity: 0.85 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }} />
      ))}
      <Dust />
    </div>
  )
}

/** Partículas suaves (polvo de luz) que reaccionan al cursor. */
function Dust() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const m = { x: 0.5, y: 0.5 }
    const P = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + 0.6, s: Math.random() * 0.00025 + 0.00006, a: Math.random() * 6, c: Math.random() > 0.5 ? '42,93,168' : '43,127,124' }))
    const resize = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    resize(); addEventListener('resize', resize)
    const mv = (e: PointerEvent) => { m.x = e.clientX / innerWidth; m.y = e.clientY / innerHeight }
    addEventListener('pointermove', mv)
    const f = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of P) {
        if (!reduce) { p.y -= p.s; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() } }
        const x = p.x * w + (m.x - 0.5) * 30 * p.r, y = p.y * h + (m.y - 0.5) * 20 * p.r
        ctx.fillStyle = `rgba(${p.c},${0.18 + Math.sin(t * 0.001 + p.a) * 0.1})`
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill()
      }
      raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', mv) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}
