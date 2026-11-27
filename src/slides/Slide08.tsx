import { motion } from 'motion/react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const DIMS = [
  { k: 'Paradigma', v: 'Positivista', d: 'Estudio sistemático de la gestión y el seguimiento de los casos a partir de información verificable: tiempos de registro y consulta, disponibilidad de la información, cumplimiento de procedimientos.' },
  { k: 'Enfoque', v: 'Mixto', d: 'Combina técnicas de recolección y análisis cualitativas y cuantitativas para comprender la problemática desde diferentes perspectivas.' },
  { k: 'Propósito', v: 'Aplicado', d: 'Usa los conocimientos adquiridos para proponer una solución tecnológica a una problemática concreta: transformar necesidades en requisitos y desarrollar la herramienta.' },
  { k: 'Alcance', v: 'Correlacional', d: 'Principalmente correlacional, complementado con componentes exploratorios y descriptivos. Ej.: relación entre centralización de la información y facilidad de consulta.' },
]

const QUAL = ['Entrevistas', 'Preguntas abiertas', 'Observación de procesos']
const QUANT = ['Encuestas estructuradas', 'Frecuencias de respuesta', 'Tiempos de atención y seguimiento', 'Registros con dificultades de consulta']

const FY = 790
/** 08 · Metodología de investigación */
export default function Slide08() {
  const [sel, setSel] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={8} />
      <div className="absolute left-[96px] top-[150px]">
        <MaskText text="Metodología de investigación" className="font-display text-[56px] font-semibold tracking-[-0.02em]" />
      </div>

      {/* Cuatro dimensiones conectadas */}
      <div className="absolute left-[96px] top-[285px] w-[1728px]">
        <svg viewBox="0 0 1728 20" className="h-[20px] w-full" aria-hidden>
          <motion.line x1="20" y1="10" x2="1708" y2="10" stroke="#38D9F5" strokeOpacity=".6" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 1.6, ease: EASE }} />
          {DIMS.map((_, i) => <motion.circle key={i} cx={20 + i * (1688 / 3)} cy="10" r="7" fill="#07111F" stroke="#38D9F5" strokeWidth="2"
            initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${20 + i * (1688 / 3)}px 10px` }} transition={{ delay: 0.8 + i * 0.3 }} />)}
        </svg>
        <div className="mt-6 grid grid-cols-4 gap-12">
          {DIMS.map((d, i) => (
            <motion.button key={d.k} type="button" onMouseEnter={() => setSel(i)} onMouseLeave={() => setSel(null)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
              className="text-left" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.3, duration: 0.8, ease: EASE }}>
              <p className="font-grotesk text-[14px] uppercase tracking-[0.3em] text-steel">0{i + 1} · {d.k}</p>
              <p className={`mt-2 font-display text-[54px] font-semibold tracking-[-0.03em] transition ${sel === i ? 'text-cyan' : 'text-frost'}`}>{d.v}</p>
              {i === 3 && <p className="font-manrope text-[17px] text-steel">+ exploratorio y descriptivo</p>}
              <p className="mt-3 font-manrope text-[18px] leading-snug text-frost/70">{d.d}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Dos flujos que convergen */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="q1" x1="0" x2="1"><stop offset="0" stopColor="#38D9F5" stopOpacity=".2" /><stop offset="1" stopColor="#38D9F5" /></linearGradient>
          <linearGradient id="q2" x1="0" x2="1"><stop offset="0" stopColor="#2878F0" stopOpacity=".2" /><stop offset="1" stopColor="#2878F0" /></linearGradient>
        </defs>
        {[{ y: FY - 120, g: 'url(#q1)', c: '#38D9F5' }, { y: FY + 120, g: 'url(#q2)', c: '#2878F0' }].map((f, i) => {
          const d = `M 700 ${f.y} C 1050 ${f.y}, 1100 ${FY}, 1330 ${FY}`
          return (
            <g key={i}>
              <motion.path d={d} fill="none" stroke={f.g} strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.4 + i * 0.2, duration: 1.4, ease: EASE }} />
              <path d={d} fill="none" stroke={f.c} strokeWidth="3" className="flow-dash" opacity=".7" />
            </g>
          )
        })}
        <motion.circle cx="1330" cy={FY} r="10" fill="#38D9F5" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `1330px ${FY}px` }} transition={{ delay: 3.6 }} />
        <circle cx="1330" cy={FY} r="10" fill="#38D9F5" className="pulse-ring" />
      </svg>

      {[{ t: 'Cualitativo', items: QUAL, y: FY - 120, c: 'text-cyan' }, { t: 'Cuantitativo', items: QUANT, y: FY + 120, c: 'text-electric' }].map((f, i) => (
        <Rise key={f.t} delay={2.2 + i * 0.25} className="absolute left-[96px] w-[600px] -translate-y-1/2" style={{ top: f.y }}>
          <p className={`font-display text-[32px] font-semibold ${f.c}`}>{f.t}</p>
          <p className="mt-1 font-manrope text-[19px] leading-snug text-frost/75">{f.items.join(' · ')}</p>
        </Rise>
      ))}

      <Rise delay={3.6} className="absolute left-[1370px] w-[460px] -translate-y-1/2" style={{ top: FY }}>
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Convergencia</p>
        <p className="mt-2 font-display text-[34px] font-semibold leading-tight">Desarrollo del sistema de información web</p>
        <p className="mt-3 font-manrope text-[18px] leading-snug text-frost/70">La integración de ambos componentes identifica necesidades funcionales y criterios de mejora que orientan el diseño.</p>
      </Rise>

    </div>
  )
}
