import { motion } from 'motion/react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const TEAM = [
  { name: 'Sophia Vanegas', ini: 'SV', role: 'Análisis y levantamiento de requerimientos', d: 'Identifica las necesidades de los actores institucionales.', phases: [0] },
  { name: 'Sebastián Patiño', ini: 'SP', role: 'Diseño del sistema, arquitectura y modelado de la base de datos', d: 'Asume principalmente las actividades de diseño.', phases: [1] },
  { name: 'Kevin Quiroga', ini: 'KQ', role: 'Desarrollo e integración de módulos, pruebas y documentación', d: 'Desarrolla e integra los módulos y apoya las pruebas y la documentación.', phases: [2, 3, 4] },
]
const PHASES = ['Requerimientos', 'Diseño', 'Desarrollo', 'Pruebas', 'Documentación']

/** 13 · Aspectos administrativos: equipo de trabajo */
export default function Slide13() {
  const [sel, setSel] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={13} />
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(900px 600px at 50% 60%, rgba(18,58,92,.45), transparent 70%)' }} />
      <div className="absolute left-[96px] top-[150px] w-[1728px]">
        <p className="eyebrow mb-3">Aspectos administrativos · Personal involucrado</p>
        <div className="flex items-end justify-between">
          <MaskText text="Equipo de trabajo" className="font-display text-[56px] font-semibold tracking-[-0.02em]" />
          <Rise delay={0.4} className="pb-2 text-right font-manrope text-[19px] text-frost/70">
            Estudiantes de Ingeniería en Sistemas y Telecomunicaciones<br />Universidad Católica de Pereira
          </Rise>
        </div>
      </div>

      <div className="absolute left-[96px] top-[340px] grid w-[1728px] grid-cols-3">
        {TEAM.map((p, i) => {
          const on = sel === i
          return (
            <motion.div key={p.name} role="button" tabIndex={0} onMouseEnter={() => setSel(i)} onMouseLeave={() => setSel(null)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
              className={`relative px-12 py-4 ${i > 0 ? 'border-l border-white/10' : ''}`}
              initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.2, duration: 0.9, ease: EASE }}>
              <div className="flex items-center gap-6">
                <motion.span className="grid h-[104px] w-[104px] place-items-center rounded-full border-2 font-display text-[34px] font-semibold"
                  animate={{ borderColor: on ? '#38D9F5' : 'rgba(143,163,184,.35)', boxShadow: on ? '0 0 50px rgba(56,217,245,.45)' : '0 0 0 rgba(0,0,0,0)' }}
                  style={{ background: 'linear-gradient(145deg, #123A5C, #07111F)' }}>
                  <span className={on ? 'text-cyan' : 'text-frost'}>{p.ini}</span>
                </motion.span>
                <span className="font-display text-[110px] font-semibold leading-none text-white/[0.06]">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-[44px] font-semibold leading-tight tracking-[-0.02em]">{p.name}</h3>
              <p className={`mt-3 font-manrope text-[23px] font-medium leading-snug transition ${on ? 'text-cyan' : 'text-frost/85'}`}>{p.role}</p>
              <p className="mt-3 font-manrope text-[18px] leading-snug text-frost/60">{p.d}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Ciclo colaborativo */}
      <Rise delay={1.5} className="absolute left-[96px] top-[770px] w-[1100px]">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Responsabilidad principal por fase · trabajo colaborativo de los tres integrantes</p>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {PHASES.map((ph, k) => {
            const owner = TEAM.findIndex((t) => t.phases.includes(k))
            const hl = sel === null ? true : sel === owner
            return (
              <div key={ph} className="relative">
                <motion.div className="h-[6px] origin-left" style={{ background: ['#38D9F5', '#2878F0', '#F4F7FB'][owner] }}
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1, opacity: hl ? 1 : 0.18 }} transition={{ delay: 1.7 + k * 0.12, duration: 0.6 }} />
                <p className={`mt-2 font-manrope text-[17px] font-semibold ${hl ? 'text-frost' : 'text-frost/30'}`}>{ph}</p>
                <p className={`font-grotesk text-[13px] ${hl ? 'text-steel' : 'text-steel/30'}`}>{TEAM[owner].ini}</p>
              </div>
            )
          })}
        </div>
      </Rise>

      <Rise delay={1.9} className="absolute left-[1300px] top-[760px] w-[524px] border-l-2 border-cyan pl-8">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-cyan">Acompañamiento institucional</p>
        <p className="mt-2 font-display text-[30px] font-semibold">Elder Vanegas Marín</p>
        <p className="mt-1 font-manrope text-[18px] leading-snug text-frost/75">Coordinador de convivencia de la Institución Educativa Boyacá. Orientador institucional: aporta experiencia, procesos, protocolos y recomendaciones para los requerimientos.</p>
      </Rise>
    </div>
  )
}
