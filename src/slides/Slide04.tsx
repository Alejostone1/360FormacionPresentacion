import { AnimatePresence, motion } from 'motion/react'
import { BarChart3, Database, GitBranch, ListChecks, Route } from 'lucide-react'
import { CountUp } from '../components/animations/CountUp'
import { MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'

const STATS = [
  { v: 13429, label: 'casos registrados en el SIUCE', period: '2020 – junio de 2025', src: 'Ministerio de Educación Nacional (2025)', bg: 'radial-gradient(circle at 30% 25%, #4F86CF, #2A5DA8 70%)', x: 1130, y: 360 },
  { v: 9695, label: 'situaciones de violencia escolar', period: 'Año 2023', src: 'Procuraduría General de la Nación (2024)', bg: 'radial-gradient(circle at 30% 25%, #4FA3A0, #2B7F7C 70%)', x: 1650, y: 300, split: true },
  { v: 13864, label: 'alertas por violencia y abuso en colegios de Bogotá', period: 'Primer semestre de 2024', src: 'Secretaría de Educación del Distrito (2024)', bg: 'radial-gradient(circle at 30% 25%, #7CC0A2, #5DA687 70%)', x: 1400, y: 730 },
]
const BEN = [
  { t: 'Centralización de la información', Icon: Database },
  { t: 'Mayor trazabilidad', Icon: GitBranch },
  { t: 'Atención institucional más organizada', Icon: Route },
  { t: 'Apoyo a la aplicación de protocolos', Icon: ListChecks },
  { t: 'Mejor toma de decisiones', Icon: BarChart3 },
]
const r = (v: number) => Math.sqrt(v / 13864) * 210

/** 04 · Justificación: magnitud del fenómeno en burbujas proporcionales y beneficios esperados. */
export default function Slide04({ step }: SlideProps) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[120px] w-[760px]">
        <SlideHeader id={4} label="Justificación" />
        <MaskText text="Una respuesta oportuna necesita información confiable" stagger={0.06} delay={0.3} highlight={[4, 5]}
          className="title-xl mt-8 text-[72px] leading-[1.03]" />
        <Rise delay={0.9} className="mt-8">
          <p className="text-[24px] leading-[1.5] text-ink">La baja eficiencia en la gestión de los casos aumenta los riesgos para el bienestar, la convivencia y la protección integral de los estudiantes. Las cifras citadas en el documento dimensionan el fenómeno.</p>
        </Rise>
      </div>

      {STATS.map((s, i) => {
        const R = r(s.v)
        return (
          <AnimatePresence key={s.label}>
            {step >= i && (
              <motion.div className="absolute" style={{ left: s.x - R, top: s.y - R, width: R * 2, height: R * 2 }}
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }} exit={{ scale: 0, opacity: 0 }}
                transition={{ scale: { type: 'spring', stiffness: 80, damping: 12 }, opacity: { duration: 0.4 }, y: { delay: 1.5, duration: 6 + i, repeat: Infinity, ease: 'easeInOut' } }}>
                <div className="absolute inset-0 rounded-full shadow-[0_40px_80px_-30px_rgba(21,50,79,.6)]" style={{ background: s.bg }} />
                {s.split && (
                  <svg viewBox="0 0 100 100" className="absolute -inset-3 -rotate-90" aria-hidden>
                    <motion.circle cx="50" cy="50" r="48" fill="none" stroke="#2A5DA8" strokeWidth="2.4" initial={{ pathLength: 0 }} animate={{ pathLength: 6185 / 9695 }} transition={{ delay: 0.8, duration: 1.6 }} />
                    <motion.circle cx="50" cy="50" r="48" fill="none" stroke="#E27D5F" strokeWidth="2.4" initial={{ pathLength: 0 }} animate={{ pathLength: 3510 / 9695 }} style={{ rotate: (6185 / 9695) * 360, transformOrigin: '50px 50px' }} transition={{ delay: 2.2, duration: 1 }} />
                  </svg>
                )}
                <div className="relative grid h-full place-items-center px-8 text-center text-white">
                  <div>
                    <p className="font-grotesk text-[13px] font-semibold uppercase tracking-[0.2em] text-white/80">{s.period}</p>
                    <p className="font-display text-[64px] font-extrabold leading-none tracking-[-0.03em]"><CountUp to={s.v} delay={0.4} duration={2} /></p>
                    <p className="mt-2 font-display text-[17px] font-semibold leading-tight">{s.label}</p>
                  </div>
                </div>
                <p className="absolute -bottom-9 left-1/2 w-[340px] -translate-x-1/2 text-center font-grotesk text-[13px] text-muted">{s.split ? '6.185 tipo II · 3.510 tipo III · ' : ''}{s.src}</p>
              </motion.div>
            )}
          </AnimatePresence>
        )
      })}

      <AnimatePresence>
        {step >= 2 && (
          <motion.div className="absolute left-[110px] top-[640px] w-[720px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="eyebrow mb-5">Beneficios esperados</p>
            <div className="flex flex-wrap gap-3">
              {BEN.map(({ t, Icon }, i) => (
                <motion.span key={t} className="chip flex items-center gap-3 py-2.5 pl-2.5 pr-5"
                  initial={{ opacity: 0, y: 30, rotate: i % 2 ? 4 : -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 150, damping: 14 }}
                  whileHover={{ y: -4 }}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-teal"><Icon size={19} /></span>
                  <span className="font-display text-[18px] font-bold text-navy">{t}</span>
                </motion.span>
              ))}
            </div>
            <SourceNote className="mt-6 italic">Cifras de contexto citadas en el documento. No son resultados del proyecto.</SourceNote>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
