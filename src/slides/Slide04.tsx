import { AnimatePresence, motion } from 'motion/react'
import { BarChart3, Database, GitBranch, ListChecks, Route } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'

/** Cada punto representa 100 casos: la magnitud se ve, no solo se lee. */
const STATS = [
  { v: 13429, label: 'casos en el SIUCE', what: 'acoso escolar, ciberacoso y agresión escolar en Colombia', period: '2020 – jun. 2025', src: 'Ministerio de Educación Nacional (2025)', parts: [{ n: 134, c: '#2A5DA8' }] },
  { v: 9695, label: 'situaciones de violencia escolar', what: '6.185 de tipo II y 3.510 de tipo III', period: 'Año 2023', src: 'Procuraduría General de la Nación (2024)', parts: [{ n: 62, c: '#2B7F7C', l: 'Tipo II' }, { n: 35, c: '#E27D5F', l: 'Tipo III' }] },
  { v: 13864, label: 'alertas por violencia y abuso', what: 'en colegios de Bogotá: en promedio 77 casos diarios', period: '1.er semestre 2024', src: 'Secretaría de Educación del Distrito (2024)', parts: [{ n: 139, c: '#5DA687' }] },
]
const BEN = [
  { t: 'Centralización de la información', Icon: Database },
  { t: 'Mayor trazabilidad', Icon: GitBranch },
  { t: 'Atención más organizada', Icon: Route },
  { t: 'Apoyo a los protocolos', Icon: ListChecks },
  { t: 'Mejores decisiones', Icon: BarChart3 },
]

function DotField({ parts, delay }: { parts: { n: number; c: string }[]; delay: number }) {
  const dots = parts.flatMap((p) => Array.from({ length: p.n }, () => p.c))
  return (
    <div className="grid grid-cols-[repeat(14,20px)] gap-[7px]">
      {dots.map((c, i) => (
        <motion.span key={i} className="h-5 w-5 rounded-full" style={{ background: c }}
          initial={{ scale: 0, opacity: 0, y: -40 }} animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.012, type: 'spring', stiffness: 260, damping: 14 }} />
      ))}
    </div>
  )
}

/** Contador vivo: un caso cada vez que pasa una fracción del día (77 al día, en promedio). */
function DailyTicker() {
  const [n, setN] = useState(0)
  useEffect(() => { const t = setInterval(() => setN((x) => (x >= 77 ? 0 : x + 1)), 120); return () => clearInterval(t) }, [])
  return (
    <div className="mt-3 flex items-center gap-3">
      <div className="relative h-3 w-[200px] overflow-hidden rounded-full bg-navy/10"><motion.div className="h-full bg-sage" animate={{ width: `${(n / 77) * 100}%` }} transition={{ duration: 0.1 }} /></div>
      <span className="font-display text-[20px] font-extrabold tabular text-sage-ink">{n}/77 hoy</span>
    </div>
  )
}

/** 04 · Justificación: magnitud del fenómeno con campos de puntos (1 punto = 100 casos). */
export default function Slide04({ step }: SlideProps) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[100px] flex w-[1700px] items-end justify-between">
        <div>
          <SlideHeader id={4} label="Justificación" />
          <MaskText text="Una respuesta oportuna necesita información confiable" stagger={0.05} delay={0.3} highlight={[4, 5]} className="title-xl mt-5 max-w-[1250px] text-[64px] leading-[1.04]" />
        </div>
        <motion.div className="mb-2 flex items-center gap-3 rounded-full bg-white/80 px-5 py-2.5" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }}>
          <span className="h-5 w-5 rounded-full bg-blue" /><span className="font-display text-[20px] font-bold text-navy">= 100 casos</span>
        </motion.div>
      </div>

      <div className="absolute left-[110px] top-[330px] grid w-[1700px] grid-cols-3 gap-14">
        {STATS.map((s, i) => (
          <AnimatePresence key={s.label}>
            {step >= i && (
              <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
                <p className="font-grotesk text-[18px] font-bold uppercase tracking-[0.18em] text-teal">{s.period}</p>
                <p className="title-xl mt-1 text-[96px] leading-none"><CountUp to={s.v} delay={0.2} duration={2.2} /></p>
                <p className="mt-2 font-display text-[28px] font-extrabold leading-tight text-navy">{s.label}</p>
                <p className="mt-1 text-[21px] leading-snug text-ink">{s.what}</p>
                {i === 2 && <DailyTicker />}
                <div className="mt-6"><DotField parts={s.parts} delay={0.5} /></div>
                {'l' in s.parts[0] && (
                  <div className="mt-4 flex gap-6">{s.parts.map((p) => <span key={p.c} className="flex items-center gap-2 text-[19px] font-semibold text-ink"><span className="h-4 w-4 rounded-full" style={{ background: p.c }} />{(p as { l?: string }).l}</span>)}</div>
                )}
                <SourceNote className="mt-4 !text-[16px]">Fuente: {s.src}</SourceNote>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {step >= 3 && (
          <motion.div className="absolute inset-0 grid place-items-center bg-ivory/85 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-[1500px] text-center">
              <p className="eyebrow !text-[18px]">Beneficios esperados del sistema</p>
              <div className="relative mx-auto mt-10 h-[460px] w-[1400px]">
                <motion.div className="absolute left-1/2 top-1/2 grid h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-[0_40px_80px_-30px_rgba(21,50,79,.6)]"
                  style={{ background: 'radial-gradient(circle at 30% 25%, #3D78C4, #15324F)' }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
                  <span className="font-display text-[30px] font-extrabold leading-tight">Sistema<br />web</span>
                </motion.div>
                {BEN.map(({ t, Icon }, i) => {
                  const a = (i / BEN.length) * Math.PI * 2 - Math.PI / 2
                  const x = Math.cos(a) * 560, y = Math.sin(a) * 190
                  return (
                    <motion.div key={t} className="chip absolute left-1/2 top-1/2 flex items-center gap-4 py-3 pl-3 pr-7"
                      initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }} animate={{ x: x - 170, y: y - 34, opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 90, damping: 13 }}>
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-mint text-teal"><Icon size={28} /></span>
                      <span className="font-display text-[25px] font-extrabold text-navy">{t}</span>
                    </motion.div>
                  )
                })}
              </div>
              <SourceNote className="mt-2 !text-[17px] italic">Las cifras son de contexto, citadas en el documento; no son resultados del proyecto.</SourceNote>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
