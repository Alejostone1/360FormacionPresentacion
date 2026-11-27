import { motion } from 'motion/react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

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

const TOP = 290, H = 540
const CY = TOP + H / 2
const causeY = (i: number) => TOP + 40 + i * ((H - 80) / (CAUSES.length - 1))
const effY = (i: number) => TOP + 20 + i * ((H - 40) / (EFFECTS.length - 1))
const CX = 960, R = 190

/** 03 · Causas → problema central → efectos */
export default function Slide03() {
  const [hc, setHc] = useState<number | null>(null)
  const [he, setHe] = useState<number | null>(null)
  const T_CAUSE = 0.6, T_LINES = 1.6, T_CORE = 2.3, T_EFF_L = 2.9, T_EFF = 3.2

  return (
    <div className="relative h-full w-full">
      <SlideHeader id={3} />
      <div className="absolute left-[96px] top-[150px] flex w-[1728px] items-end justify-between">
        <MaskText text="Causas, problema central y efectos" className="font-display text-[56px] font-semibold tracking-[-0.02em]" />
        <Rise delay={0.4} className="flex gap-10 pb-3 font-grotesk text-[14px] uppercase tracking-[0.25em]">
          <span className="text-steel">● Causas</span><span className="text-cyan">● Problema</span><span className="text-alert">● Efectos</span>
        </Rise>
      </div>

      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="pc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2878F0" stopOpacity=".55" />
            <stop offset="70%" stopColor="#123A5C" stopOpacity=".5" />
            <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
          </radialGradient>
        </defs>
        {CAUSES.map((_, i) => {
          const y = causeY(i)
          const d = `M 600 ${y} C 720 ${y}, 700 ${CY}, ${CX - R} ${CY}`
          const on = hc === i
          return (
            <g key={i}>
              <motion.path d={d} fill="none" stroke={on ? '#F4F7FB' : '#8FA3B8'} strokeOpacity={on ? 1 : 0.5} strokeWidth={on ? 2.5 : 1.5}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: T_LINES + i * 0.08, ease: EASE }} />
              <motion.path d={d} fill="none" stroke="#38D9F5" strokeWidth={2} className="flow-dash"
                initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ delay: T_CORE + 0.3 }} />
            </g>
          )
        })}
        {EFFECTS.map((_, i) => {
          const y = effY(i)
          const d = `M ${CX + R} ${CY} C 1240 ${CY}, 1220 ${y}, 1330 ${y}`
          const on = he === i
          return (
            <motion.path key={i} d={d} fill="none" stroke="#F5A524" strokeOpacity={on ? 1 : 0.45} strokeWidth={on ? 2.5 : 1.5}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: T_EFF_L + i * 0.07, ease: EASE }} />
          )
        })}
        <motion.circle cx={CX} cy={CY} r={R + 70} fill="url(#pc)" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${CX}px ${CY}px` }} transition={{ delay: T_CORE - 0.2, duration: 1.2, ease: EASE }} />
        <motion.circle cx={CX} cy={CY} r={R} fill="#07111F" stroke="#38D9F5" strokeWidth={2} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${CX}px ${CY}px` }} transition={{ delay: T_CORE, type: 'spring', stiffness: 90, damping: 14 }} />
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#38D9F5" strokeOpacity=".4" className="pulse-ring" />
      </svg>

      {/* Causas */}
      {CAUSES.map((c, i) => (
        <motion.button key={c} type="button" onMouseEnter={() => setHc(i)} onMouseLeave={() => setHc(null)} onFocus={() => setHc(i)} onBlur={() => setHc(null)}
          className={`absolute left-[96px] flex w-[500px] -translate-y-1/2 items-center justify-end gap-5 text-right transition ${hc === i ? 'text-frost' : 'text-frost/80'}`}
          style={{ top: causeY(i) }}
          initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: T_CAUSE + i * 0.12, duration: 0.7, ease: EASE }}>
          <span className="font-manrope text-[23px] font-medium leading-tight">{c}</span>
          <span className="font-grotesk text-[14px] tabular text-steel">C{i + 1}</span>
          <span className={`h-3 w-3 shrink-0 rounded-full border-2 ${hc === i ? 'border-frost bg-frost' : 'border-steel'}`} />
        </motion.button>
      ))}

      {/* Problema central */}
      <motion.div className="absolute grid place-items-center text-center" style={{ left: CX - R + 20, top: CY - R + 20, width: (R - 20) * 2, height: (R - 20) * 2 }}
        initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: T_CORE + 0.2, duration: 0.8, ease: EASE }}>
        <div>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-cyan">Problema central</p>
          <p className="mt-3 font-display text-[25px] font-semibold uppercase leading-[1.18] tracking-[-0.01em] text-frost">Baja eficiencia en la gestión y seguimiento de los casos institucionales críticos</p>
        </div>
      </motion.div>

      {/* Efectos */}
      {EFFECTS.map((e, i) => (
        <motion.button key={e} type="button" onMouseEnter={() => setHe(i)} onMouseLeave={() => setHe(null)} onFocus={() => setHe(i)} onBlur={() => setHe(null)}
          className={`absolute left-[1330px] flex w-[500px] -translate-y-1/2 items-center gap-5 text-left transition ${he === i ? 'text-frost' : 'text-frost/80'}`}
          style={{ top: effY(i) }}
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: T_EFF + i * 0.1, duration: 0.7, ease: EASE }}>
          <span className={`h-3 w-3 shrink-0 rounded-full border-2 ${he === i ? 'border-alert bg-alert' : 'border-alert/70'}`} />
          <span className="font-grotesk text-[14px] tabular text-alert/80">E{i + 1}</span>
          <span className={`font-manrope font-medium leading-tight ${i === EFFECTS.length - 1 ? 'text-[21px] text-alert' : 'text-[23px]'}`}>{e}</span>
        </motion.button>
      ))}

      <Rise delay={4} className="absolute bottom-[96px] left-1/2 w-[1300px] -translate-x-1/2 text-center">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Pregunta de investigación</p>
        <p className="mt-2 font-manrope text-[21px] italic leading-snug text-frost/85">
          ¿Es posible desarrollar un sistema de información web que permita optimizar la gestión y el seguimiento de los casos que afectan el bienestar
          estudiantil en las instituciones educativas mediante la centralización del registro, control y monitoreo de la información?
        </p>
      </Rise>
    </div>
  )
}
