import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

/** Titular revelado palabra a palabra mediante máscaras. */
export function MaskText({
  text, className = '', delay = 0, stagger = 0.045, style, as = 'h2', highlight = [],
}: { text: string; className?: string; delay?: number; stagger?: number; style?: CSSProperties; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'; highlight?: number[] }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag className={className} style={style} aria-label={text}
      initial="hidden" animate="show"
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom" style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
          <motion.span className={`inline-block ${highlight.includes(i) ? 'grad-text' : ''}`}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE } } }}>
            {w}{i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Elemento que emerge con opacidad, desplazamiento y desenfoque. */
export function Rise({
  children, delay = 0, y = 28, className = '', style, blur = true, x = 0, scale = 1,
}: { children: ReactNode; delay?: number; y?: number; x?: number; scale?: number; className?: string; style?: CSSProperties; blur?: boolean }) {
  return (
    <motion.div className={className} style={style}
      initial={{ opacity: 0, y, x, scale, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/** Línea horizontal que se dibuja. */
export function DrawLine({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  return (
    <motion.div className={`hairline origin-left ${className}`}
      initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 1.2, delay, ease: EASE }} />
  )
}

export { EASE }
