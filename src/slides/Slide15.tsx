import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, X } from 'lucide-react'
import { useState } from 'react'
import { DrawLine, EASE, MaskText, Rise } from '../components/animations/Reveal'
import { REFERENCES } from '../data/references'

const SELECTED = [
  'Canabal Guzmán et al. (2026)', 'Banco Interamericano de Desarrollo (2023)', 'Congreso de Colombia (2013)', 'Ministerio de Educación Nacional (2025)',
  'Procuraduría General de la Nación (2024)', 'Secretaría de Educación del Distrito (2024)', 'Terán-Tejada et al. (2023)', 'Yulianto y Khoirunnisya (2026)',
  'Astuti et al. (2026)', 'Evans et al. (2022)', 'Zenteno-Osorio y Leal-Soto (2023)', 'Acosta Núñez (2021)',
]
const picked = REFERENCES.filter((r) => SELECTED.some((s) => r.short.startsWith(s)))

/** 15 · Cierre cinematográfico y referencias */
export default function Slide15() {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full w-full">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(700px 500px at 50% 52%, rgba(40,120,240,.22), transparent 70%)' }} />

      {/* Núcleo de gestión integrada */}
      <motion.div aria-hidden className="absolute left-1/2 top-[560px] h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease: EASE }}>
        <svg viewBox="0 0 300 300" className="h-full w-full">
          <circle cx="150" cy="150" r="140" fill="none" stroke="#38D9F5" strokeOpacity=".25" strokeDasharray="2 8" className="spin-slow" />
          <circle cx="150" cy="150" r="100" fill="none" stroke="#2878F0" strokeOpacity=".5" />
          <circle cx="150" cy="150" r="60" fill="rgba(56,217,245,.12)" stroke="#38D9F5" strokeOpacity=".7" />
          <circle cx="150" cy="150" r="60" fill="none" stroke="#38D9F5" className="pulse-ring" />
          <circle cx="150" cy="150" r="10" fill="#38D9F5" />
        </svg>
      </motion.div>

      <div className="absolute left-1/2 top-[120px] w-[1600px] -translate-x-1/2 text-center">
        <Rise delay={0.4}><p className="eyebrow mb-6">Gestión institucional integrada</p></Rise>
        <MaskText as="h2" delay={1} stagger={0.06} text="Cuando la información se integra, la institución actúa a tiempo."
          highlight={[7, 8, 9]} className="font-display text-[68px] font-semibold leading-[1.08] tracking-[-0.03em] text-frost" />
        <Rise delay={2}>
          <p className="mx-auto mt-6 max-w-[1150px] font-manrope text-[25px] leading-snug text-frost/80">
            Tecnología al servicio de una gestión oportuna, trazable y coordinada de los casos que afectan el bienestar y la convivencia estudiantil.
          </p>
        </Rise>
      </div>

      <div className="absolute bottom-[100px] left-[96px] w-[1728px]">
        <DrawLine delay={2.4} className="mb-6" />
        <div className="flex items-start justify-between gap-12">
          <Rise delay={2.5} className="w-[470px] shrink-0">
            <p className="font-display text-[34px] font-semibold">Gracias</p>
            <p className="mt-1 font-manrope text-[17px] leading-snug text-frost/70">Sebastián Patiño · Kevin Quiroga · Sophia Vanegas<br />Universidad Católica de Pereira · 2026</p>
          </Rise>
          <Rise delay={2.7} className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Referencias seleccionadas</p>
              <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 border border-cyan/50 px-4 py-1.5 font-grotesk text-[13px] uppercase tracking-[0.2em] text-cyan transition hover:bg-cyan/10">
                <BookOpen size={15} /> Bibliografía completa
              </button>
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-x-8 gap-y-1.5">
              {picked.map((r) => <li key={r.short} className="font-manrope text-[15px] leading-snug text-frost/75">{r.short}</li>)}
            </ul>
          </Rise>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="absolute inset-0 z-20 overflow-hidden bg-night/95 px-[96px] py-[70px] backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Bibliografía completa"
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }} exit={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: 0.7, ease: EASE }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">Capítulo 8</p>
                <h3 className="mt-2 font-display text-[48px] font-semibold">Bibliografía</h3>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar bibliografía" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 hover:border-cyan hover:text-cyan"><X size={22} /></button>
            </div>
            <ol className="mt-8 grid grid-flow-col grid-cols-2 grid-rows-[repeat(11,auto)] gap-x-16">
              {REFERENCES.map((r) => <li key={r.short} className="mb-2.5 pl-6 -indent-6 font-manrope text-[15px] leading-snug text-frost/80">{r.full}</li>)}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
