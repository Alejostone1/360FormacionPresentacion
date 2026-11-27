import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const fmt = (n: number, decimals: number) =>
  n.toLocaleString('es-CO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Cifra con animación de conteo (formato colombiano: 13.429). */
export function CountUp({ to, delay = 0, duration = 2, decimals = 0, prefix = '', suffix = '', className = '' }:
  { to: number; delay?: number; duration?: number; decimals?: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce) { el.textContent = prefix + fmt(to, decimals) + suffix; return }
    el.textContent = prefix + fmt(0, decimals) + suffix
    const c = animate(0, to, {
      duration, delay, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = prefix + fmt(v, decimals) + suffix },
    })
    return () => c.stop()
  }, [to, delay, duration, decimals, prefix, suffix, reduce])
  return <span ref={ref} className={`tabular ${className}`} aria-label={prefix + fmt(to, decimals) + suffix} />
}
