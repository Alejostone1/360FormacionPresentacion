import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import type { TransitionKind } from '../../data/slides'

const E = [0.76, 0, 0.24, 1] as const

/** Transiciones de cámara: zoom, paneo lateral, ascenso, iris y profundidad. */
const variants: Record<TransitionKind, Variants> = {
  camera: {
    enter: (d: number) => ({ opacity: 0, scale: d > 0 ? 1.25 : 0.8, filter: 'blur(16px)' }),
    center: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 1.2, ease: E } },
    exit: (d: number) => ({ opacity: 0, scale: d > 0 ? 0.82 : 1.2, filter: 'blur(16px)', transition: { duration: 0.8, ease: E } }),
  },
  pan: {
    enter: (d: number) => ({ x: d > 0 ? '45%' : '-45%', opacity: 0, rotateY: d > 0 ? -12 : 12 }),
    center: { x: '0%', opacity: 1, rotateY: 0, transition: { duration: 1.1, ease: E } },
    exit: (d: number) => ({ x: d > 0 ? '-30%' : '30%', opacity: 0, rotateY: d > 0 ? 10 : -10, transition: { duration: 0.8, ease: E } }),
  },
  rise: {
    enter: (d: number) => ({ y: d > 0 ? '40%' : '-40%', opacity: 0, scale: 0.94 }),
    center: { y: '0%', opacity: 1, scale: 1, transition: { duration: 1.1, ease: E } },
    exit: (d: number) => ({ y: d > 0 ? '-20%' : '20%', opacity: 0, scale: 0.96, transition: { duration: 0.75, ease: E } }),
  },
  iris: {
    enter: { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
    center: { clipPath: 'circle(150% at 50% 50%)', opacity: 1, transition: { duration: 1.3, ease: E } },
    exit: { opacity: 0, scale: 0.92, filter: 'blur(10px)', transition: { duration: 0.8, ease: E } },
  },
  depth: {
    enter: (d: number) => ({ opacity: 0, z: d > 0 ? -600 : 400, rotateX: d > 0 ? 14 : -10 }),
    center: { opacity: 1, z: 0, rotateX: 0, transition: { duration: 1.2, ease: E } },
    exit: (d: number) => ({ opacity: 0, z: d > 0 ? 400 : -600, transition: { duration: 0.8, ease: E } }),
  },
}

export function SlideTransition({ kind, dir, children }: { kind: TransitionKind; dir: number; children: ReactNode }) {
  return (
    <motion.section className="absolute inset-0 overflow-clip" custom={dir} style={{ transformPerspective: 1600 }}
      variants={variants[kind]} initial="enter" animate="center" exit="exit">
      {children}
    </motion.section>
  )
}
