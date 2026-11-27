import { AnimatePresence, motion } from 'motion/react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const CAUSES = [
  'Procesos manuales de registro y seguimiento',
  'Comunicación fragmentada entre actores institucionales',
  'Desconocimiento de los protocolos',
  'Información dispersa',
  'Ausencia de trazabilidad y monitoreo',
]
const EFFECTS = [
  'Demoras en la atención',
  'Pérdida de información',
  'Informes incompletos',
  'Aplicación inconsistente de protocolos',
  'Dificultad para tomar decisiones',
  'Aumento de riesgos para el bienestar y la protección de los estudiantes',
]
const CX = 960, CY = 600
const arc = (i: number, n: number, side: -1 | 1) => {
  const a = (-55 + (110 * i) / (n - 1)) * (Math.PI / 180)
  return { x: CX + side * Math.cos(a) * 560, y: CY + Math.sin(a) * 330 }
}

/** 03 · Causas → problema central → efectos (y pregunta de investigación). */
export default function Slide03({ step }: SlideProps) {
  const q = step >= 4
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px]">
        <SlideHeader id={3} label="Causas y efectos" />
        <MaskText text="Cuando el proceso se fragmenta, la atención pierde continuidad" stagger={0.05} delay={0.3}
          className="title-xl mt-6 max-w-[1300px] text-[58px] leading-[1.05]" highlight={[6, 7, 8]} />
      </div>

      <motion.div className="absolute inset-0" animate={{ opacity: q ? 0.12 : 1, filter: q ? 'blur(6px)' : 'blur(0px)', scale: q ? 0.96 : 1 }} transition={{ duration: 0.9, ease: EASE }}>
        <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {step >= 1 && CAUSES.map((_, i) => {
            const p = arc(i, CAUSES.length, -1)
            return <motion.path key={i} d={`M ${p.x + 150} ${p.y} C ${p.x + 330} ${p.y}, ${CX - 340} ${CY}, ${CX - 180} ${CY}`} fill="none" stroke="#E27D5F" strokeOpacity=".45" strokeWidth="2.5" className="flow-dash"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5 + i * 0.12, duration: 1, ease: EASE }} />
          })}
          {step >= 3 && EFFECTS.map((_, i) => {
            const p = arc(i, EFFECTS.length, 1)
            return <motion.path key={i} d={`M ${CX + 180} ${CY} C ${CX + 340} ${CY}, ${p.x - 330} ${p.y}, ${p.x - 150} ${p.y}`} fill="none" stroke="#2A5DA8" strokeOpacity=".4" strokeWidth="2.5" className="flow-dash"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.1, duration: 1, ease: EASE }} />
          })}
        </svg>

        {/* Personaje: registros manuales dispersos */}
        <AnimatePresence>
          {step === 0 && (
            <motion.div className="absolute left-[760px] top-[440px] flex items-end" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.8, delay: 0.6 }}>
              <Person look={{ ...CAST.coordinadorConvivencia, mood: 'concern' }} height={330} pose="talk" />
              {[[-180, -40, -14], [120, -90, 10], [180, 20, 22], [-120, 70, -8], [60, -170, 4]].map(([x, y, r], i) => (
                <motion.div key={i} className="absolute h-[64px] w-[52px] rounded-[6px] bg-white shadow-[0_12px_24px_-10px_rgba(21,50,79,.4)]" style={{ left: 110 + x, top: 120 + y }}
                  initial={{ opacity: 0, rotate: 0, y: 0 }} animate={{ opacity: 1, rotate: r, y: [0, -14, 0] }} transition={{ delay: 1 + i * 0.15, y: { duration: 3 + i, repeat: Infinity } }}>
                  <div className="mx-2 mt-3 space-y-1.5">{[1, 2, 3].map((k) => <div key={k} className="h-1.5 rounded bg-sand" />)}</div>
                </motion.div>
              ))}
              <p className="absolute -bottom-16 left-1/2 w-[420px] -translate-x-1/2 text-center font-grotesk text-[18px] uppercase tracking-[0.22em] text-muted">Formatos físicos · información dispersa</p>
            </motion.div>
          )}
        </AnimatePresence>

        {step >= 1 && CAUSES.map((c, i) => {
          const p = arc(i, CAUSES.length, -1)
          return (
            <motion.div key={c} className="absolute flex w-[320px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[22px] bg-white/85 px-5 py-3.5 shadow-[0_18px_40px_-22px_rgba(21,50,79,.5)]"
              style={{ left: p.x, top: p.y }} initial={{ opacity: 0, x: -80, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: i * 0.12, duration: 0.8, ease: EASE }}
              whileHover={{ scale: 1.05, rotate: -1 }}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-peach font-grotesk text-[17px] font-bold text-coral-ink">C{i + 1}</span>
              <span className="font-display text-[21px] font-bold leading-tight text-navy">{c}</span>
            </motion.div>
          )
        })}

        <AnimatePresence>
          {step >= 2 && (
            <motion.div className="absolute grid place-items-center text-center text-white" style={{ left: CX - 190, top: CY - 190, width: 380, height: 380 }}
              initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0, borderRadius: ['58% 42% 47% 53% / 46% 55% 45% 54%', '42% 58% 55% 45% / 55% 42% 58% 45%', '58% 42% 47% 53% / 46% 55% 45% 54%'] }}
              exit={{ scale: 0 }}
              transition={{ scale: { type: 'spring', stiffness: 90, damping: 13 }, rotate: { duration: 1 }, borderRadius: { duration: 8, repeat: Infinity, ease: 'easeInOut' } }}>
              <motion.div className="absolute inset-0" style={{ borderRadius: 'inherit', background: 'radial-gradient(circle at 30% 25%, #3D78C4, #15324F 75%)', boxShadow: '0 40px 90px -30px rgba(21,50,79,.7)' }} />
              <div className="relative px-12">
                <p className="font-grotesk text-[16px] font-semibold uppercase tracking-[0.3em] text-mint">Problema central</p>
                <p className="mt-3 font-display text-[29px] font-extrabold leading-[1.15]">Baja eficiencia en la gestión y seguimiento de los casos institucionales críticos</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {step >= 3 && EFFECTS.map((e, i) => {
          const p = arc(i, EFFECTS.length, 1)
          const last = i === EFFECTS.length - 1
          return (
            <motion.div key={e} className={`absolute flex w-[320px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[22px] px-5 py-3.5 shadow-[0_18px_40px_-22px_rgba(21,50,79,.5)] ${last ? 'bg-navy text-white' : 'bg-white/85'}`}
              style={{ left: p.x, top: p.y }} initial={{ opacity: 0, x: 80, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 0.4 + i * 0.12, duration: 0.8, ease: EASE }}
              whileHover={{ scale: 1.05, rotate: 1 }}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-grotesk text-[17px] font-bold ${last ? 'bg-coral-ink text-white' : 'bg-sky text-blue'}`}>E{i + 1}</span>
              <span className={`font-display font-bold leading-tight ${last ? 'text-[19px]' : 'text-[21px] text-navy'}`}>{e}</span>
            </motion.div>
          )
        })}
      </motion.div>

      <AnimatePresence>
        {q && (
          <motion.div className="absolute left-1/2 top-[300px] w-[1400px] -translate-x-1/2 text-center" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <p className="eyebrow">Pregunta de investigación</p>
            <MaskText as="p" stagger={0.025} delay={0.2} highlight={[4, 5, 6, 7, 10, 12, 15, 30, 35]}
              text="¿Es posible desarrollar un sistema de información web que permita optimizar la gestión y el seguimiento de los casos que afectan el bienestar estudiantil en las instituciones educativas mediante la centralización del registro, control y monitoreo de la información?"
              className="mt-6 font-display text-[50px] font-bold leading-[1.22] tracking-[-0.02em] text-navy" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
