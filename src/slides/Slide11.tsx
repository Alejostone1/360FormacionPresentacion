import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'
import { ROLES } from '../data/roles'

const ITEMS = [
  { y: 2021, a: 'Acosta Núñez (2021)', t: 'Sistema web para convivencia escolar', d: 'Sustituye formatos físicos por expedientes digitales centralizados en una institución oficial de Magangué.' },
  { y: 2022, a: 'Evans et al. (2022)', t: 'Coordinación de atención escolar', d: 'Beacon: plataforma web que coordina docentes y profesionales de salud mental dentro de un MTSS.' },
  { y: 2023, a: 'Zenteno-Osorio y Leal-Soto (2023)', t: 'Seguimiento del bienestar psicológico', d: 'SIS-BP en escuelas de Tarapacá: de la intuición reactiva a decisiones basadas en evidencia.' },
  { y: 2023.5, a: 'Terán-Tejada et al. (2023)', t: 'Control de incidentes de bullying', d: 'Sistema de información que reemplaza el cuaderno físico de incidencias.' },
  { y: 2025.6, a: 'Canabal Guzmán et al. (2026)', t: 'Plataforma de alertas tempranas', d: 'Modelo de gestión con alertas tempranas en Montería: el antecedente nacional más cercano.' },
  { y: 2026.2, a: 'Astuti et al. (2026)', t: 'Sistema web de reporte de casos', d: 'Reporte y seguimiento de casos de bullying con RAD y UML.' },
]
const X0 = 180, X1 = 1740
const px = (y: number) => X0 + ((y - 2021) / 5.4) * (X1 - X0)
const py = (x: number) => 430 + Math.sin((x / 1920) * Math.PI * 2.2) * 50
const WAVE = Array.from({ length: 50 }, (_, i) => { const x = 100 + (i * 1720) / 49; return `${i ? 'L' : 'M'} ${x} ${py(x)}` }).join(' ')

/** 11 · Hallazgos de los antecedentes y vacío investigativo. */
export default function Slide11({ step }: SlideProps) {
  const [sel, setSel] = useState(4)
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[100px]">
        <SlideHeader id={11} label="Estado del arte · Hallazgos" />
        <MaskText text="Lo que ya demostraron otros sistemas" stagger={0.06} delay={0.3} highlight={[3, 4, 5]} className="title-xl mt-5 text-[58px]" />
      </div>

      <motion.div className="absolute inset-0" animate={{ opacity: step >= 2 ? 0.15 : 1, filter: step >= 2 ? 'blur(5px)' : 'blur(0px)' }} transition={{ duration: 0.8 }}>
        <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <motion.path d={WAVE} fill="none" stroke="#2A5DA8" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 2, ease: EASE }} />
          {[2021, 2022, 2023, 2024, 2025, 2026].map((y) => <text key={y} x={px(y)} y={py(px(y)) + 46} textAnchor="middle" fontFamily="Space Grotesk Variable" fontSize="17" fontWeight="700" fill="#6B7C8F">{y}</text>)}
        </svg>
        {ITEMS.map((it, i) => {
          const x = px(it.y), y = py(x), up = i % 2 === 0, on = sel === i
          return (
            <motion.button key={it.a} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={on}
              className="absolute flex w-[250px] -translate-x-1/2 flex-col items-center text-center" style={{ left: x, top: up ? y - 150 : y + 64 }}
              initial={{ opacity: 0, y: up ? -30 : 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.15, duration: 0.7, ease: EASE }}>
              {!up && <motion.span className="mb-2 h-5 w-5 rounded-full" animate={{ backgroundColor: on ? '#2A5DA8' : '#C9D2DC', scale: on ? 1.4 : 1 }} />}
              <span className={`rounded-[22px] px-4 py-2.5 transition ${on ? 'bg-blue text-white shadow-[0_18px_40px_-16px_rgba(42,93,168,.7)]' : 'bg-white/85 text-navy'}`}>
                <span className="block font-display text-[16px] font-extrabold leading-tight">{it.a}</span>
                <span className="block text-[14px] leading-tight opacity-85">{it.t}</span>
              </span>
              {up && <motion.span className="mt-2 h-5 w-5 rounded-full" animate={{ backgroundColor: on ? '#2A5DA8' : '#C9D2DC', scale: on ? 1.4 : 1 }} />}
            </motion.button>
          )
        })}
        <AnimatePresence mode="wait">
          <motion.p key={sel} className="absolute left-1/2 top-[630px] w-[1300px] -translate-x-1/2 text-center text-[20px] leading-snug text-ink"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <b className="text-blue">{ITEMS[sel].a}:</b> {ITEMS[sel].d}
          </motion.p>
        </AnimatePresence>

        <AnimatePresence>
          {step >= 1 && (
            <motion.div className="absolute left-[110px] top-[690px] flex w-[1700px] items-start justify-between" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
              <div className="flex items-center gap-5">
                {([[50, '+50 %', 'casos efectivamente atendidos', '#2B7F7C'], [40.42, '40,42 %', 'optimización del tiempo de gestión', '#2A5DA8']] as const).map(([v, l, t, c], i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="relative h-[118px] w-[118px]">
                      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#15324F" strokeOpacity=".07" strokeWidth="12" />
                        <motion.circle cx="50" cy="50" r="40" fill="none" stroke={c} strokeWidth="12" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: v / 100 }} transition={{ delay: 0.4 + i * 0.3, duration: 1.4 }} />
                      </svg>
                      <p className="absolute inset-0 grid place-items-center font-display text-[21px] font-extrabold text-navy">{l}</p>
                    </div>
                    <p className="mt-2 w-[160px] text-center text-[14px] leading-tight text-ink">{t}</p>
                  </div>
                ))}
                <SourceNote className="w-[120px]">Terán-Tejada et al. (2023)</SourceNote>
              </div>
              <div className="w-[470px]">
                <p className="font-display text-[20px] font-extrabold text-navy">Tiempo de procesamiento</p>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center gap-3"><div className="h-6 flex-1 rounded-full bg-coral/70" /><span className="w-[110px] shrink-0 font-display text-[17px] font-extrabold text-coral">2–3 días</span></div>
                  <div className="flex items-center gap-3"><div className="flex-1"><motion.div className="h-6 rounded-full bg-sage" initial={{ width: '100%' }} animate={{ width: '8%' }} transition={{ delay: 0.8, duration: 1.8, ease: EASE }} /></div><span className="w-[110px] shrink-0 font-display text-[17px] font-extrabold text-sage">3–5 horas</span></div>
                </div>
                <SourceNote className="mt-2">Yulianto y Khoirunnisya (2026)</SourceNote>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative h-[130px] w-[130px]">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#15324F" strokeOpacity=".07" strokeWidth="10" />
                    <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#5DA687" strokeWidth="10" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 0.877 }} transition={{ delay: 1, duration: 1.6 }} />
                  </svg>
                  <p className="absolute inset-0 grid place-items-center font-display text-[25px] font-extrabold text-navy"><span><CountUp to={87.7} decimals={1} delay={1} />%</span></p>
                </div>
                <div className="w-[170px]"><p className="text-[16px] leading-tight text-ink">viabilidad técnica y operativa</p><SourceNote className="mt-1">Astuti et al. (2026)</SourceNote></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {step >= 1 && <SourceNote className="absolute bottom-[100px] left-[110px] italic">Resultados reportados por cada antecedente; no se atribuyen al sistema propuesto.</SourceNote>}
      </motion.div>

      <AnimatePresence>
        {step >= 2 && (
          <motion.div className="absolute inset-x-0 top-[240px] flex flex-col items-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <p className="eyebrow">Vacío investigativo</p>
            <p className="title-xl mt-5 max-w-[1350px] text-center text-[54px] leading-[1.12]">
              Integrar en <span className="grad-text">una sola plataforma</span> los seis roles, la orientación normativa, el seguimiento, el escalamiento y los indicadores
            </p>
            <div className="mt-10 flex items-end gap-2">
              {ROLES.map((r, i) => (
                <motion.div key={r.name} initial={{ opacity: 0, y: 40, x: (i - 2.5) * 80 }} animate={{ opacity: 1, y: 0, x: 0 }} transition={{ delay: 0.5 + i * 0.1, type: 'spring', stiffness: 120, damping: 14 }}>
                  <Person look={CAST[r.cast]} height={170} pose={i === 0 ? 'wave' : 'stand'} flip={i > 2} />
                </motion.div>
              ))}
            </div>
            <div className="-mt-4 h-10 w-[820px] rounded-[50%] bg-gradient-to-r from-blue/40 via-teal/40 to-sage/40 blur-md" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
