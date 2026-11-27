import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, SourceNote } from '../components/ui/SlideHeader'

const ITEMS = [
  { y: 2021, side: -1, a: 'Acosta Núñez (2021)', t: 'Sistema web para convivencia escolar', d: 'Sistema integrado en la web para los procesos de convivencia y el observador del estudiante (Magangué): sustituye formatos físicos por expedientes digitales centralizados.' },
  { y: 2022, side: 1, a: 'Evans et al. (2022)', t: 'Coordinación de atención escolar', d: 'Beacon: plataforma web para coordinar la atención entre docentes y profesionales de salud mental escolar dentro de un MTSS.' },
  { y: 2023, side: -1, a: 'Zenteno-Osorio y Leal-Soto (2023)', t: 'Seguimiento del bienestar psicológico', d: 'Transferencia del SIS-BP a escuelas de Tarapacá (Chile): de la intuición reactiva a decisiones basadas en evidencia.' },
  { y: 2023, side: 1, a: 'Terán-Tejada et al. (2023)', t: 'Control de incidentes de bullying', d: 'Sistema de información que reemplaza el cuaderno físico de incidencias para registrar y controlar casos de violencia escolar.' },
  { y: 2026, side: -1, a: 'Canabal Guzmán et al. (2026)', t: 'Plataforma de alertas tempranas', d: 'Modelo de gestión con plataforma tecnológica de alertas tempranas (Montería): antecedente nacional más cercano a la arquitectura propuesta.' },
  { y: 2026, side: 1, a: 'Astuti et al. (2026)', t: 'Sistema web de reporte de casos', d: 'Sistema web de reporte y seguimiento de casos de bullying con RAD y UML, con estudiantes, docentes y coordinadores.' },
]
const X0 = 200, X1 = 1720
const yx = (y: number) => X0 + ((y - 2021) / 5) * (X1 - X0)
const LY = 420

/** 10 · Estado del arte: hallazgos y aporte investigativo */
export default function Slide10() {
  const [sel, setSel] = useState(4)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={10} />
      <div className="absolute left-[96px] top-[150px]">
        <MaskText text="Hallazgos de los antecedentes" className="font-display text-[54px] font-semibold tracking-[-0.02em]" />
      </div>

      {/* Línea de evolución */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.line x1={X0 - 60} y1={LY} x2={X1 + 60} y2={LY} stroke="#38D9F5" strokeOpacity=".55" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.6, ease: EASE }} />
        {[2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
          <g key={y}>
            <line x1={yx(y)} y1={LY - 8} x2={yx(y)} y2={LY + 8} stroke="#8FA3B8" strokeOpacity=".6" />
          </g>
        ))}
        {ITEMS.map((it, i) => {
          const x = yx(it.y) + (it.y === 2023 || it.y === 2026 ? it.side * 0 : 0)
          return <motion.line key={i} x1={x} y1={LY} x2={x} y2={LY + it.side * 60} stroke={sel === i ? '#38D9F5' : '#8FA3B8'} strokeOpacity={sel === i ? 1 : 0.4}
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1 + i * 0.12 }} />
        })}
      </svg>
      {[2021, 2022, 2023, 2024, 2025, 2026].map((y, i) => (
        <Rise key={y} delay={0.7 + i * 0.08} className="absolute -translate-x-1/2 font-grotesk text-[15px] tabular text-steel" style={{ left: yx(y), top: LY + 14 }}>
          <span className="sr-only">Año </span>{y}
        </Rise>
      ))}
      {ITEMS.map((it, i) => {
        const x = yx(it.y)
        const on = sel === i
        return (
          <motion.button key={it.a} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={on}
            className={`absolute w-[300px] -translate-x-1/2 text-center ${it.side < 0 ? '-translate-y-full' : ''}`}
            style={{ left: x, top: it.side < 0 ? LY - 62 : LY + 62 }}
            initial={{ opacity: 0, y: it.side * -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + i * 0.12, duration: 0.7, ease: EASE }}>
            <span className={`mx-auto block h-3.5 w-3.5 rounded-full ${it.side < 0 ? 'order-last mt-2' : 'mb-2'} ${on ? 'bg-cyan shadow-[0_0_16px_#38D9F5]' : 'bg-steel/60'}`} style={{ display: it.side < 0 ? 'none' : 'block' }} />
            <p className={`font-manrope text-[17px] font-semibold leading-tight ${on ? 'text-cyan' : 'text-frost/85'}`}>{it.a}</p>
            <p className={`font-manrope text-[15px] leading-tight ${on ? 'text-frost' : 'text-steel'}`}>{it.t}</p>
            {it.side < 0 && <span className={`mx-auto mt-2 block h-3.5 w-3.5 rounded-full ${on ? 'bg-cyan shadow-[0_0_16px_#38D9F5]' : 'bg-steel/60'}`} />}
          </motion.button>
        )
      })}
      <div className="absolute left-[96px] top-[575px] w-[1728px]">
        <AnimatePresence mode="wait">
          <motion.p key={sel} className="text-center font-manrope text-[19px] leading-snug text-frost/75"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <span className="text-cyan">{ITEMS[sel].a}:</span> {ITEMS[sel].d}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Visualización comparativa de resultados reportados */}
      <div className="absolute left-[96px] top-[660px] grid w-[1728px] grid-cols-[1fr_1fr_0.8fr_1.25fr] gap-12">
        <Rise delay={1.8}>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">Terán-Tejada et al. (2023)</p>
          <div className="mt-3 flex items-baseline gap-6">
            <p className="font-display text-[56px] font-semibold leading-none text-cyan">+<CountUp to={50} delay={2} />%</p>
            <p className="font-display text-[56px] font-semibold leading-none"><CountUp to={40.42} decimals={2} delay={2.1} />%</p>
          </div>
          <p className="mt-3 font-manrope text-[17px] leading-snug text-frost/75">casos efectivamente atendidos · optimización del tiempo de registro y gestión</p>
        </Rise>
        <Rise delay={2}>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">Yulianto y Khoirunnisya (2026)</p>
          <div className="mt-4 space-y-3">
            <div>
              <div className="h-[12px] w-full bg-steel/40" />
              <p className="mt-1 font-manrope text-[16px] text-frost/75">Antes: 2–3 días hábiles</p>
            </div>
            <div>
              <motion.div className="h-[12px] bg-cyan" initial={{ width: '100%' }} animate={{ width: '7%' }} transition={{ delay: 2.4, duration: 1.6, ease: EASE }} />
              <p className="mt-1 font-manrope text-[16px] text-cyan">Después: 3–5 horas</p>
            </div>
          </div>
        </Rise>
        <Rise delay={2.2}>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">Astuti et al. (2026)</p>
          <div className="mt-2 flex items-center gap-4">
            <svg viewBox="0 0 100 100" className="h-[110px] w-[110px] -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="42" fill="none" stroke="#8FA3B8" strokeOpacity=".2" strokeWidth="8" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#38D9F5" strokeWidth="8" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 0.877 }} transition={{ delay: 2.4, duration: 1.8, ease: EASE }} />
            </svg>
            <div>
              <p className="font-display text-[40px] font-semibold leading-none"><CountUp to={87.7} decimals={1} delay={2.4} />%</p>
              <p className="mt-1 font-manrope text-[16px] leading-tight text-frost/75">viabilidad técnica y operativa</p>
            </div>
          </div>
        </Rise>
        <Rise delay={2.6} className="border-l-2 border-cyan pl-8">
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-cyan">Vacío investigativo</p>
          <p className="mt-3 font-manrope text-[20px] leading-snug text-frost/90">
            Integrar en <strong className="font-semibold text-frost">una sola plataforma</strong> los seis roles institucionales, la orientación normativa,
            el seguimiento, el escalamiento y los indicadores.
          </p>
        </Rise>
      </div>
      <SourceNote className="absolute bottom-[100px] left-[96px] italic">
        Resultados reportados por cada antecedente citado. No se atribuyen al sistema propuesto.
      </SourceNote>
    </div>
  )
}
