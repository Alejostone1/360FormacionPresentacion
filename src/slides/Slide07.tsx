import { AnimatePresence, motion } from 'motion/react'
import { BookOpenCheck, Brain, ClipboardList, Crown, FileText, HeartHandshake, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const ROLES = [
  { name: 'Coordinador de convivencia', Icon: ClipboardList, items: ['Revisa y analiza los casos reportados por los docentes', 'Clasifica el nivel de atención (leve, moderado, grave)', 'Define primeras acciones, asigna responsables y deriva el caso', 'Hace seguimiento a los tiempos de respuesta y administra el sistema'] },
  { name: 'Coordinador académico', Icon: BookOpenCheck, items: ['Sigue el desempeño académico del estudiante (asistencia, rendimiento, comportamiento)', 'Aporta observaciones académicas al expediente (p. ej., riesgo de deserción)', 'Registra recomendaciones o ajustes académicos derivados del caso'] },
  { name: 'Psicorientador / psicólogo', Icon: Brain, items: ['Registra entrevistas y valoraciones profesionales', 'Define recomendaciones y plan de intervención', 'Registra sesiones de seguimiento y evolución', 'Realiza el cierre técnico con dictamen profesional'] },
  { name: 'Rector', Icon: Crown, items: ['Revisa el historial completo del expediente digital', 'Autoriza actuaciones administrativas o disciplinarias', 'Genera reportes para entidades externas y escala el caso cuando la normativa lo exige', 'Consulta indicadores consolidados de convivencia'] },
  { name: 'Director de grupo', Icon: Users, items: ['Primer punto de contacto del estudiante dentro de su grupo', 'Reporta y sigue de cerca la situación del estudiante', 'Se comunica con acudientes o familia sobre el proceso', 'Aporta información contextual al expediente'] },
  { name: 'Docente de apoyo', Icon: HeartHandshake, items: ['Seguimiento pedagógico de estudiantes con discapacidad o necesidades educativas especiales', 'Elabora y actualiza el PIAR (Decreto 1421 de 2017)', 'Registra ajustes razonables y estrategias pedagógicas', 'Aporta la perspectiva pedagógica, diferenciada de la clínica'] },
]

const FLOW = ['Reporte', 'Clasificación', 'Asignación', 'Intervención', 'Seguimiento', 'Cierre o escalamiento']

const CX = 500, CY = 530, R = 240
const pos = (i: number) => {
  const a = (i / ROLES.length) * Math.PI * 2 - Math.PI / 2
  return { x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R }
}

/** 07 · Roles institucionales y flujo de atención */
export default function Slide07() {
  const [sel, setSel] = useState(0)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % FLOW.length), 1600)
    return () => clearInterval(t)
  }, [])
  const r = ROLES[sel]

  return (
    <div className="relative h-full w-full">
      <SlideHeader id={7} />
      <div className="absolute left-[96px] top-[150px]">
        <MaskText text="Roles institucionales" className="font-display text-[56px] font-semibold tracking-[-0.02em]" />
      </div>

      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#8FA3B8" strokeOpacity=".15" />
        {ROLES.map((_, i) => {
          const p = pos(i); const on = sel === i
          return (
            <g key={i}>
              <motion.line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={on ? '#38D9F5' : '#2878F0'} strokeOpacity={on ? 1 : 0.35} strokeWidth={on ? 2 : 1}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }} />
              <line x1={p.x} y1={p.y} x2={CX} y2={CY} stroke="#38D9F5" strokeWidth="2" className="flow-dash" opacity={on ? 0.9 : 0.25} />
            </g>
          )
        })}
      </svg>

      <motion.div className="absolute flex flex-col items-center justify-center rounded-full border border-cyan/50 bg-tech/50 text-center backdrop-blur"
        style={{ left: CX - 95, top: CY - 95, width: 190, height: 190, boxShadow: '0 0 70px rgba(56,217,245,.3)' }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 100, damping: 14 }}>
        <FileText size={38} strokeWidth={1.4} className="text-cyan" />
        <p className="mt-2 font-display text-[20px] font-semibold leading-tight">Expediente<br />digital</p>
      </motion.div>

      {ROLES.map(({ name, Icon }, i) => {
        const p = pos(i); const on = sel === i
        return (
          <motion.button key={name} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={on}
            className="group absolute flex w-[210px] flex-col items-center text-center" style={{ left: p.x - 105, top: p.y - 36 }}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.12, duration: 0.7, ease: EASE }}>
            <span className={`grid h-[72px] w-[72px] place-items-center rounded-full border-2 transition ${on ? 'border-cyan bg-electric/30 text-cyan shadow-[0_0_30px_rgba(56,217,245,.6)]' : 'border-frost/25 bg-night text-frost/80 group-hover:border-cyan/60'}`}>
              <Icon size={28} strokeWidth={1.5} />
            </span>
            <span className={`mt-2 font-manrope text-[17px] font-semibold leading-tight ${on ? 'text-frost' : 'text-frost/70'}`}>{name}</span>
          </motion.button>
        )
      })}

      <div className="absolute left-[1020px] top-[260px] w-[800px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }} transition={{ duration: 0.4, ease: EASE }}>
            <p className="font-grotesk text-[14px] uppercase tracking-[0.3em] text-cyan">Rol {String(sel + 1).padStart(2, '0')} / 06</p>
            <h3 className="mt-3 font-display text-[46px] font-semibold leading-tight tracking-[-0.02em]">{r.name}</h3>
            <ul className="mt-7 space-y-4">
              {r.items.map((it) => (
                <li key={it} className="flex gap-4 font-manrope text-[22px] leading-snug text-frost/85"><span className="mt-[11px] h-[6px] w-[6px] shrink-0 rotate-45 bg-cyan" />{it}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <Rise delay={1.6} className="mt-10 border-t border-white/10 pt-5">
          <p className="font-manrope text-[19px] leading-snug text-frost/70">
            Ningún caso queda bajo la gestión exclusiva de un único rol: cada expediente surte un <span className="text-cyan">flujo de actuaciones sucesivas y/o paralelas</span> entre los distintos actores, según el tipo y la gravedad de la situación.
          </p>
        </Rise>
      </div>

      {/* Secuencia de atención */}
      <Rise delay={1.8} className="absolute bottom-[110px] left-[96px] w-[1728px]">
        <p className="mb-4 font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Flujo de atención del expediente</p>
        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10" />
          <motion.div className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-electric to-cyan"
            animate={{ width: `${(step / (FLOW.length - 1)) * 100}%` }} transition={{ duration: 0.8, ease: EASE }} />
          {FLOW.map((f, i) => (
            <button key={f} type="button" onClick={() => setStep(i)}
              className={`relative z-10 border px-5 py-2.5 font-manrope text-[19px] font-semibold transition ${i <= step ? 'border-cyan/70 bg-night text-frost' : 'border-white/10 bg-night text-frost/45'} ${i === step ? 'shadow-[0_0_28px_rgba(56,217,245,.45)]' : ''}`}>
              {f}
            </button>
          ))}
        </div>
      </Rise>
    </div>
  )
}
