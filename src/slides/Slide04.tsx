import { motion } from 'motion/react'
import { BarChart3, Database, GitBranch, ListChecks, Route } from 'lucide-react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { DrawLine, EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, SourceNote } from '../components/ui/SlideHeader'

const STATS = [
  {
    value: 13429, label: 'casos registrados en el SIUCE', period: '2020 – junio de 2025',
    detail: 'Asociados a acoso escolar, ciberacoso y agresión escolar en el país.',
    source: 'Ministerio de Educación Nacional (2025)',
  },
  {
    value: 9695, label: 'situaciones de violencia escolar', period: 'Año 2023',
    detail: '6.185 de tipo II y 3.510 de tipo III.', split: [6185, 3510],
    source: 'Procuraduría General de la Nación (2024)',
  },
  {
    value: 13864, label: 'alertas por violencia y abuso en colegios de Bogotá', period: 'Primer semestre de 2024',
    detail: 'Un promedio de 77 casos diarios.',
    source: 'Secretaría de Educación del Distrito (2024)',
  },
]
const MAX = 13864

const BENEFITS = [
  { Icon: Database, t: 'Centralización de la información' },
  { Icon: GitBranch, t: 'Mayor trazabilidad' },
  { Icon: Route, t: 'Atención institucional más organizada' },
  { Icon: ListChecks, t: 'Apoyo a la aplicación de protocolos' },
  { Icon: BarChart3, t: 'Mejor toma de decisiones' },
]

/** 04 · Justificación de la investigación */
export default function Slide04() {
  const [sel, setSel] = useState(0)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={4} />
      <div className="absolute left-[96px] top-[150px] w-[1100px]">
        <MaskText text="¿Por qué desarrollar el sistema?" className="font-display text-[60px] font-semibold tracking-[-0.02em]" />
        <Rise delay={0.5}>
          <p className="mt-4 max-w-[1000px] font-manrope text-[22px] leading-relaxed text-frost/75">
            La baja eficiencia en la gestión de los casos se traduce en un aumento de riesgos para el bienestar, la convivencia y la
            protección integral de los estudiantes. Las cifras documentadas dimensionan el fenómeno:
          </p>
        </Rise>
      </div>

      <div className="absolute left-[96px] top-[400px] grid w-[1728px] grid-cols-3 gap-14">
        {STATS.map((s, i) => (
          <motion.button key={s.label} type="button" onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)}
            className="group relative text-left"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.2, duration: 0.9, ease: EASE }}>
            <p className="font-grotesk text-[14px] uppercase tracking-[0.25em] text-cyan">{s.period}</p>
            <p className={`mt-2 font-display text-[132px] font-semibold leading-none tracking-[-0.04em] transition ${sel === i ? 'text-frost' : 'text-frost/55'}`}>
              <CountUp to={s.value} delay={1 + i * 0.2} duration={2.4} />
            </p>
            <p className="mt-3 font-manrope text-[24px] font-medium leading-snug text-frost/90">{s.label}</p>

            {/* Barra comparativa */}
            <div className="mt-6 h-[10px] w-full overflow-hidden rounded-full bg-white/5">
              {s.split ? (
                <div className="flex h-full" style={{ width: `${(s.value / MAX) * 100}%` }}>
                  <motion.div className="h-full bg-electric" initial={{ width: 0 }} animate={{ width: `${(s.split[0] / s.value) * 100}%` }} transition={{ delay: 1.6, duration: 1.4, ease: EASE }} />
                  <motion.div className="h-full bg-alert" initial={{ width: 0 }} animate={{ width: `${(s.split[1] / s.value) * 100}%` }} transition={{ delay: 2.6, duration: 1, ease: EASE }} />
                </div>
              ) : (
                <motion.div className="h-full bg-gradient-to-r from-electric to-cyan" initial={{ width: 0 }} animate={{ width: `${(s.value / MAX) * 100}%` }} transition={{ delay: 1.4 + i * 0.2, duration: 1.6, ease: EASE }} />
              )}
            </div>
            <p className="mt-4 text-[18px] leading-snug text-frost/70">
              {s.split ? (<><span className="text-electric">■</span> 6.185 tipo II · <span className="text-alert">■</span> 3.510 tipo III</>) : s.detail}
            </p>
            <SourceNote className="mt-3">Fuente: {s.source}</SourceNote>
            <motion.span className="absolute -left-6 top-0 h-full w-[2px] bg-cyan" animate={{ opacity: sel === i ? 1 : 0, scaleY: sel === i ? 1 : 0.3 }} transition={{ duration: 0.4 }} />
          </motion.button>
        ))}
      </div>

      <div className="absolute bottom-[120px] left-[96px] w-[1728px]">
        <DrawLine delay={2.4} className="mb-8" />
        <div className="flex items-start justify-between">
          <Rise delay={2.5} className="w-[300px]">
            <p className="font-grotesk text-[14px] uppercase tracking-[0.25em] text-steel">Beneficios esperados</p>
          </Rise>
          {BENEFITS.map(({ Icon, t }, i) => (
            <Rise key={t} delay={2.6 + i * 0.12} className="flex w-[250px] items-start gap-4">
              <Icon size={26} className="mt-1 shrink-0 text-cyan" strokeWidth={1.5} />
              <span className="font-manrope text-[20px] font-medium leading-snug text-frost/90">{t}</span>
            </Rise>
          ))}
        </div>
        <SourceNote className="mt-6 italic">
          Cifras de contexto tomadas de las fuentes citadas en el documento. No corresponden a resultados obtenidos por el proyecto.
        </SourceNote>
      </div>
    </div>
  )
}
