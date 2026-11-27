import { useEffect, useRef } from 'react'

export type NetworkMode = 'hero' | 'ambient' | 'converge' | 'quiet'

interface Node { x: number; y: number; vx: number; vy: number; r: number; a: number; hub: boolean }

/**
 * Red de información ambiental (partículas + líneas de conexión).
 * - hero: densa y luminosa (portada)
 * - ambient: sutil, detrás de las escenas
 * - converge: los nodos convergen en anillos alrededor de un núcleo (cierre)
 * - quiet: casi imperceptible para escenas con mucho contenido
 */
export function NetworkCanvas({ mode }: { mode: NetworkMode }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(mode)
  modeRef.current = mode

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    const N = 110
    const nodes: Node[] = Array.from({ length: N }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004,
      r: Math.random() * 1.6 + 0.6, a: Math.random() * Math.PI * 2, hub: i % 11 === 0,
    }))
    let intensity = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / window.innerWidth; mouse.ty = e.clientY / window.innerHeight }
    window.addEventListener('pointermove', onMove)

    const frame = (t: number) => {
      const m = modeRef.current
      const target = m === 'hero' ? 1 : m === 'converge' ? 1 : m === 'ambient' ? 0.45 : 0.2
      intensity += (target - intensity) * 0.04
      mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04
      ctx.clearRect(0, 0, w, h)
      const px = (mouse.x - 0.5) * 24, py = (mouse.y - 0.5) * 18
      const maxD = Math.min(w, h) * (m === 'hero' ? 0.16 : 0.13)

      for (let i = 0; i < N; i++) {
        const n = nodes[i]
        if (m === 'converge') {
          const ring = i % 3
          const ang = (i / N) * Math.PI * 2 + t * 0.00006 * (ring % 2 ? -1 : 1)
          const rad = ((0.16 + ring * 0.09) * Math.min(w, h)) / w
          const tx = 0.5 + Math.cos(ang) * rad
          const ty = 0.5 + Math.sin(ang) * rad * (w / h)
          n.x += (tx - n.x) * 0.025; n.y += (ty - n.y) * 0.025
        } else if (!reduce) {
          n.x += n.vx; n.y += n.vy
          if (n.x < -0.05) n.x = 1.05
          if (n.x > 1.05) n.x = -0.05
          if (n.y < -0.05) n.y = 1.05
          if (n.y > 1.05) n.y = -0.05
        }
      }

      ctx.lineWidth = 0.7
      for (let i = 0; i < N; i++) {
        const a = nodes[i]
        const ax = a.x * w + px * a.r, ay = a.y * h + py * a.r
        for (let j = i + 1; j < N; j++) {
          const b = nodes[j]
          const bx = b.x * w + px * b.r, by = b.y * h + py * b.r
          const dx = ax - bx, dy = ay - by
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < maxD) {
            const o = (1 - d / maxD) * 0.32 * intensity
            ctx.strokeStyle = `rgba(56,217,245,${o})`
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke()
          }
        }
      }
      for (let i = 0; i < N; i++) {
        const n = nodes[i]
        const x = n.x * w + px * n.r, y = n.y * h + py * n.r
        const tw = 0.6 + Math.sin(t * 0.0015 + n.a) * 0.4
        ctx.fillStyle = n.hub ? `rgba(56,217,245,${0.9 * intensity * tw})` : `rgba(244,247,251,${0.55 * intensity * tw})`
        ctx.beginPath(); ctx.arc(x, y, n.hub ? n.r + 1.4 : n.r, 0, Math.PI * 2); ctx.fill()
        if (n.hub) {
          ctx.fillStyle = `rgba(40,120,240,${0.12 * intensity})`
          ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill()
        }
      }
      if (m === 'converge') {
        const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.min(w, h) * 0.2)
        g.addColorStop(0, `rgba(56,217,245,${0.16 * intensity})`); g.addColorStop(1, 'rgba(56,217,245,0)')
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
