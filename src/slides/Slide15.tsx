import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, X } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { School } from '../components/illustrations/School'
import type { SlideProps } from '../components/ui/SlideHeader'
import { REFERENCES } from '../data/references'

const SELECTED = ['Canabal Guzmán', 'Banco Interamericano', 'Congreso de Colombia', 'Ministerio de Educación Nacional (2025)', 'Procuraduría', 'Secretaría de Educación', 'Terán-Tejada', 'Yulianto', 'Astuti', 'Evans', 'Zenteno-Osorio', 'Acosta Núñez']
const picked = REFERENCES.filter((r) => SELECTED.some((s) => r.short.startsWith(s)))
const LEFT = ['estudianteA', 'docente', 'coordinadorConvivencia', 'estudianteB']
const RIGHT = ['psicorientador', 'estudianteC', 'rector', 'estudianteD']
const CX = 960, CY = 370

/** 15 · Cierre: la red de actores converge en una gestión integrada. */
export default function Slide15(_: SlideProps) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {[360, 285, 210].map((r, i) => (
          <motion.circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke={['#2A5DA8', '#2B7F7C', '#5DA687'][i]} strokeOpacity=".22" strokeWidth={3 - i * 0.5} strokeDasharray={i === 1 ? '2 12' : undefined}
            initial={{ pathLength: 0, scale: 1.6, opacity: 0 }} animate={{ pathLength: 1, scale: 1, opacity: 1 }} style={{ transformOrigin: `${CX}px ${CY}px` }} transition={{ delay: 0.2 + i * 0.2, duration: 2, ease: EASE }} />
        ))}
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2
          return <motion.circle key={i} r="6" fill={['#2A5DA8', '#2B7F7C', '#5DA687', '#E9A23B'][i % 4]}
            initial={{ cx: CX + Math.cos(a) * 1100, cy: CY + Math.sin(a) * 700, opacity: 0 }} animate={{ cx: CX + Math.cos(a) * 360, cy: CY + Math.sin(a) * 300, opacity: 0.8 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 2.2, ease: EASE }} />
        })}
      </svg>

      <div className="absolute" style={{ left: CX - 200, top: CY - 200 }}><School width={400} delay={0.6} /></div>

      {LEFT.map((k, i) => (
        <motion.div key={k} className="walk absolute" style={{ top: CY + 40 - (i % 2) * 6 }} initial={{ left: -200 - i * 120 }} animate={{ left: CX - 520 + i * 70 }} transition={{ delay: 0.8 + i * 0.25, duration: 3.2, ease: 'easeOut' }}>
          <Person look={CAST[k]} pose="walk" height={k.startsWith('estudiante') ? 130 : 160} />
        </motion.div>
      ))}
      {RIGHT.map((k, i) => (
        <motion.div key={k} className="walk absolute" style={{ top: CY + 40 - (i % 2) * 6 }} initial={{ left: 2100 + i * 120 }} animate={{ left: CX + 250 + i * 70 }} transition={{ delay: 0.8 + i * 0.25, duration: 3.2, ease: 'easeOut' }}>
          <Person look={CAST[k]} pose="walk" height={k.startsWith('estudiante') ? 130 : 160} flip />
        </motion.div>
      ))}

      <div className="absolute left-1/2 top-[60px] w-[1500px] -translate-x-1/2 text-center">
        <Rise delay={0.4}><p className="eyebrow">Gestión institucional integrada</p></Rise>
      </div>
      <div className="absolute left-1/2 top-[630px] w-[1500px] -translate-x-1/2 text-center">
        <MaskText as="h2" delay={2.4} stagger={0.06} highlight={[7, 8, 9]} text="Cuando la información se integra, la institución actúa a tiempo."
          className="title-xl text-[62px] leading-[1.08]" />
        <Rise delay={3.2}><p className="mx-auto mt-3 max-w-[1100px] text-[22px] leading-snug text-ink">Tecnología al servicio de una gestión oportuna, trazable y coordinada del bienestar y la convivencia estudiantil.</p></Rise>
      </div>

      <Rise delay={3.6} className="absolute bottom-[90px] left-[110px] right-[110px] flex items-end justify-between gap-10">
        <div>
          <p className="title-xl text-[36px]">¡Gracias!</p>
          <p className="text-[19px] text-muted">Sebastián Patiño · Kevin Quiroga · Sophia Vanegas · UCP 2026</p>
        </div>
        <div className="flex max-w-[1000px] flex-wrap justify-end gap-x-4 gap-y-1">
          {picked.map((r) => <span key={r.short} className="text-[16px] text-muted">{r.short}</span>)}
        </div>
        <button type="button" onClick={() => setOpen(true)} className="chip flex shrink-0 items-center gap-2 px-5 py-3 font-display text-[19px] font-extrabold text-navy hover:text-teal"><BookOpen size={18} /> Referencias</button>
      </Rise>

      <AnimatePresence>
        {open && (
          <motion.div className="absolute inset-0 z-20 overflow-hidden bg-ivory/95 px-[100px] py-[70px] backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Bibliografía"
            initial={{ clipPath: 'circle(0% at 90% 92%)' }} animate={{ clipPath: 'circle(150% at 90% 92%)' }} exit={{ clipPath: 'circle(0% at 90% 92%)' }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="flex items-center justify-between">
              <div><p className="eyebrow">Capítulo 8</p><h3 className="title-xl mt-2 text-[48px]">Bibliografía</h3></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar bibliografía" className="chip grid h-12 w-12 place-items-center"><X size={22} /></button>
            </div>
            <ol className="mt-7 grid grid-flow-col grid-cols-2 grid-rows-[repeat(11,auto)] gap-x-14">
              {REFERENCES.map((r) => <li key={r.short} className="mb-2.5 pl-6 -indent-6 text-[18px] leading-snug text-ink">{r.full}</li>)}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
