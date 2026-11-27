import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import type { TransitionKind } from '../../data/slides'

const E = [0.76, 0, 0.24, 1] as const
const D = 0.9

const variants: Record<TransitionKind, Variants> = {
  zoom: {
    enter: (d: number) => ({ opacity: 0, scale: d > 0 ? 1.18 : 0.86, filter: 'blur(18px)' }),
    center: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 1.1, ease: E } },
    exit: (d: number) => ({ opacity: 0, scale: d > 0 ? 0.86 : 1.18, filter: 'blur(18px)', transition: { duration: 0.7, ease: E } }),
  },
  blur: {
    enter: { opacity: 0, filter: 'blur(30px)', scale: 1.03 },
    center: { opacity: 1, filter: 'blur(0px)', scale: 1, transition: { duration: D, ease: E } },
    exit: { opacity: 0, filter: 'blur(30px)', scale: 0.98, transition: { duration: 0.6, ease: E } },
  },
  mask: {
    enter: (d: number) => ({ clipPath: d > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', opacity: 1 }),
    center: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transition: { duration: 1.05, ease: E } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -120 : 120, transition: { duration: 0.8, ease: E } }),
  },
  parallax: {
    enter: (d: number) => ({ x: d > 0 ? '30%' : '-30%', opacity: 0 }),
    center: { x: '0%', opacity: 1, transition: { duration: D, ease: E } },
    exit: (d: number) => ({ x: d > 0 ? '-15%' : '15%', opacity: 0, transition: { duration: 0.7, ease: E } }),
  },
  scale: {
    enter: { opacity: 0, scale: 0.9, y: 40 },
    center: { opacity: 1, scale: 1, y: 0, transition: { duration: D, ease: E } },
    exit: { opacity: 0, scale: 1.08, transition: { duration: 0.6, ease: E } },
  },
  slide: {
    enter: (d: number) => ({ y: d > 0 ? '100%' : '-100%', opacity: 1 }),
    center: { y: '0%', opacity: 1, transition: { duration: 1, ease: E } },
    exit: (d: number) => ({ y: d > 0 ? '-25%' : '25%', opacity: 0, transition: { duration: 0.8, ease: E } }),
  },
}

export function SlideTransition({ kind, dir, children }: { kind: TransitionKind; dir: number; children: ReactNode }) {
  return (
    <motion.section className="absolute inset-0 overflow-clip" custom={dir}
      variants={variants[kind]} initial="enter" animate="center" exit="exit">
      {children}
    </motion.section>
  )
}

/** Barrido de luz que atraviesa la pantalla en cada cambio de escena. */
export function LightSweep({ dir }: { dir: number }) {
  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 z-30 w-[40%]"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(56,217,245,.10), rgba(244,247,251,.16), rgba(56,217,245,.10), transparent)', mixBlendMode: 'screen' }}
      initial={{ left: dir > 0 ? '-40%' : '100%', opacity: 1 }}
      animate={{ left: dir > 0 ? '100%' : '-40%', opacity: 0.6 }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
  )
}
