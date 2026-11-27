import { AnimatePresence, motion } from 'motion/react'
import { Laptop } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const DIMS = [
  { k: 'Paradigma', v: 'Positivista', c: '#2A5DA8', bg: '#DEE8F5', d: 'Estudio sistemático a partir de información verificable: tiempos de registro y consulta, disponibilidad de la información y cumplimiento de procedimientos.' },
  { k: 'Enfoque', v: 'Mixto', c: '#2B7F7C', bg: '#D8EDE3', d: 'Combina técnicas cualitativas y cuantitativas para comprender la problemática desde diferentes perspectivas.' },
  { k: 'Propósito', v: 'Aplicado', c: '#5DA687', bg: '#E6F2E9', d: 'Usa el conocimiento para proponer una solución tecnológica a una problemática concreta de las instituciones.' },
  { k: 'Alcance', v: 'Correlacional', c: '#E9A23B', bg: '#F8EACB', d: 'Principalmente correlacional, complementado con componentes exploratorios y descriptivos.' },
]
const FLOWS = [
  { t: 'Cualitativo', items: ['Entrevistas', 'Preguntas abiertas', 'Observación de procesos'], y: 640, c: '#2B7F7C' },
  { t: 'Cuantitativo', items: ['Encuestas estructuradas', 'Frecuencias de respuesta', 'Tiempos de atención y seguimiento', 'Registros con dificultades de consulta'], y: 880, c: '#2A5DA8' },
]

/** 09 · Metodología: cuatro dimensiones y dos flujos que convergen en el desarrollo del sistema. */
export default function Slide09({ step }: SlideProps) {
  const [hov, setHov] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px] w-[700px]">
        <SlideHeader id={9} label="Metodología de investigación" />
        <MaskText text="Medir el proceso y escuchar a quienes lo viven" stagger={0.06} delay={0.3} highlight={[1, 2, 5]} className="title-xl mt-6 text-[60px] leading-[1.05]" />
      </div>

      {/* Cuatro dimensiones superpuestas */}
      <div className="absolute left-[860px] top-[110px] flex">
        {DIMS.map((d, i) => (
          <motion.button key={d.k} type="button" onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(i)} onBlur={() => setHov(null)}
            className="relative -ml-10 grid h-[270px] w-[270px] place-items-center rounded-full text-center first:ml-0" style={{ background: d.bg, zIndex: hov === i ? 10 : 4 - i }}
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: hov === i ? 1.12 : 1, opacity: 1, y: hov === i ? -10 : [0, -8, 0] }}
            transition={{ scale: { delay: hov === null ? 0.5 + i * 0.18 : 0, type: 'spring', stiffness: 140, damping: 13 }, y: hov === i ? { duration: 0.3 } : { duration: 5 + i, repeat: Infinity, ease: 'easeInOut' } }}>
            <div className="px-8">
              <p className="font-grotesk text-[13px] font-bold uppercase tracking-[0.22em]" style={{ color: d.c }}>{d.k}</p>
              <p className="font-display text-[33px] font-extrabold leading-tight text-navy">{d.v}</p>
              <AnimatePresence>
                {hov === i ? (
                  <motion.p className="mt-1 text-[14px] leading-snug text-ink" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{d.d}</motion.p>
                ) : i === 3 ? <p className="text-[14px] text-muted">+ exploratorio y descriptivo</p> : null}
              </AnimatePresence>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Flujos */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {step >= 1 && FLOWS.map((f, i) => {
          const d = `M 610 ${f.y} C 980 ${f.y}, 1060 760, 1400 760`
          return (
            <g key={f.t}>
              <motion.path d={d} fill="none" stroke={f.c} strokeOpacity=".18" strokeWidth="46" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.2, duration: 1.4, ease: EASE }} />
              <motion.path d={d} fill="none" stroke={f.c} strokeWidth="4" className="flow-dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
              {[0, 1, 2].map((k) => (
                <motion.circle key={k} r="9" fill={f.c} initial={{ offsetDistance: '0%' } as never} animate={{ offsetDistance: '100%' } as never}
                  style={{ offsetPath: `path('${d}')` } as never} transition={{ duration: 3, repeat: Infinity, delay: 1.4 + k, ease: 'linear' }} />
              ))}
            </g>
          )
        })}
      </svg>
      <AnimatePresence>
        {step >= 1 && FLOWS.map((f, i) => (
          <motion.div key={f.t} className="absolute left-[110px] flex w-[480px] -translate-y-1/2 items-center gap-4" style={{ top: f.y }}
            initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.2, duration: 0.7 }}>
            <div className="flex shrink-0 items-end">
              {i === 0 ? (<><Person look={CAST.psicorientador} height={120} talking /><Person look={CAST.estudianteC} height={100} flip /></>) : <Person look={CAST.docente} height={120} />}
            </div>
            <div>
              <p className="font-display text-[30px] font-extrabold" style={{ color: f.c }}>{f.t}</p>
              <p className="text-[16px] leading-snug text-ink">{f.items.join(' · ')}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      <AnimatePresence>
        {step >= 2 && (
          <motion.div className="absolute left-[1400px] top-[760px] flex -translate-y-1/2 items-center gap-5" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 13 }}>
            <span className="organic grid h-[150px] w-[150px] place-items-center text-white" style={{ background: 'radial-gradient(circle at 30% 25%, #3D78C4, #15324F)' }}><Laptop size={58} /></span>
            <div className="w-[300px]">
              <p className="font-display text-[28px] font-extrabold leading-tight text-navy">Desarrollo del sistema</p>
              <p className="mt-1 text-[16px] leading-snug text-ink">Necesidades funcionales y criterios de mejora que orientan el diseño.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
