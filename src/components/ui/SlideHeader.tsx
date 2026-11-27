import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { SLIDES } from '../../data/slides'

/** Marca de escena: número, línea y sección, en el color de acento de la escena. */
export function SlideHeader({ id, label, className = '' }: { id: number; label?: string; className?: string }) {
  const meta = SLIDES[id - 1]
  return (
    <motion.div className={`flex items-center gap-4 ${className}`}
      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
      <span className="font-grotesk text-[18px] font-bold tabular" style={{ color: meta.accent }}>{String(id).padStart(2, '0')}</span>
      <motion.span className="h-[2px] w-14 origin-left rounded-full" style={{ background: meta.accent }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.8 }} />
      <span className="font-grotesk text-[18px] font-semibold uppercase tracking-[0.26em]" style={{ color: meta.accent }}>{label ?? meta.section}</span>
    </motion.div>
  )
}

export function SourceNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-grotesk text-[17px] leading-snug text-muted ${className}`}>{children}</p>
}

export interface SlideProps { step: number; setStep: (n: number) => void }
