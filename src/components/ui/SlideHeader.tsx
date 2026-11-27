import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { SLIDES } from '../../data/slides'

/** Encabezado editorial común: número de escena, sección y firma institucional. */
export function SlideHeader({ id }: { id: number }) {
  const meta = SLIDES[id - 1]
  return (
    <motion.header className="absolute inset-x-[96px] top-[56px] z-10 flex items-center justify-between"
      initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
      <div className="flex items-center gap-5">
        <span className="font-grotesk text-[15px] tabular text-cyan">{String(id).padStart(2, '0')}</span>
        <span className="h-px w-14 bg-cyan/50" />
        <span className="font-grotesk text-[15px] uppercase tracking-[0.3em] text-steel">{meta.section}</span>
      </div>
      <span className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel/60">Universidad Católica de Pereira</span>
    </motion.header>
  )
}

/** Nota de fuente pequeña, alineada abajo. */
export function SourceNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-grotesk text-[14px] leading-snug text-steel/80 ${className}`}>{children}</p>
}
