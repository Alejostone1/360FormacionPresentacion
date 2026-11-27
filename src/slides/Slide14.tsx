import { motion } from 'motion/react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const COSTS = [
  { r: 'Dominio web', v: 80000, d: 'Registro de un nombre de dominio durante un año' },
  { r: 'Hosting', v: 450000, d: 'Alojamiento para desplegar el sistema durante pruebas y presentación' },
  { r: 'Almacenamiento y copias de seguridad', v: 120000, d: 'Respaldos de la base de datos y archivos del sistema' },
  { r: 'Conectividad a internet', v: 150000, d: 'Desarrollo, consultas, despliegue y pruebas' },
  { r: 'Papelería e impresiones', v: 50000, d: 'Documentos, formatos de revisión y material de presentación' },
  { r: 'Transporte', v: 100000, d: 'Entrevistas, reuniones y validación en la institución' },
]
const MAXV = 450000

const GANTT = [
  { t: 'Definición de requerimientos', s: 0, e: 1 },
  { t: 'Diseño de arquitectura, componentes, interfaces y base de datos', s: 1, e: 2 },
  { t: 'Codificación e integración de módulos', s: 2, e: 4 },
  { t: 'Testing y pruebas de aceptación', s: 4, e: 5 },
  { t: 'Documentación técnica y de usuarios', s: 5, e: 6 },
]

const money = (n: number) => '$' + n.toLocaleString('es-CO')

/** 14 · Costos y cronograma */
export default function Slide14() {
  const [hc, setHc] = useState<number | null>(null)
  const [hg, setHg] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={14} />
      <div className="absolute left-[96px] top-[150px]">
        <p className="eyebrow mb-3">Aspectos administrativos</p>
        <MaskText text="Costos y cronograma" className="font-display text-[56px] font-semibold tracking-[-0.02em]" />
      </div>
      <motion.div aria-hidden className="absolute left-[960px] top-[300px] h-[640px] w-px origin-top bg-white/10" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: EASE }} />

      {/* Presupuesto */}
      <div className="absolute left-[96px] top-[300px] w-[800px]">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Presupuesto estimado (COP)</p>
        <ul className="mt-4">
          {COSTS.map((c, i) => (
            <motion.li key={c.r} onMouseEnter={() => setHc(i)} onMouseLeave={() => setHc(null)} className="relative border-b border-white/8 py-2.5" title={c.d}
              initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.6, ease: EASE }}>
              <div className="flex items-baseline justify-between">
                <span className={`font-manrope text-[20px] font-medium ${hc === i ? 'text-cyan' : 'text-frost/90'}`}>{c.r}</span>
                <span className="font-grotesk text-[22px] tabular text-frost"><CountUp to={c.v} prefix="$" delay={0.8 + i * 0.1} duration={1.4} /></span>
              </div>
              <div className="mt-1.5 h-[4px] w-full bg-white/5">
                <motion.div className="h-full bg-gradient-to-r from-electric to-cyan" initial={{ width: 0 }} animate={{ width: `${(c.v / MAXV) * 100}%` }} transition={{ delay: 1 + i * 0.1, duration: 1, ease: EASE }} />
              </div>
              {hc === i && <motion.p className="mt-1 font-manrope text-[15px] text-steel" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{c.d}</motion.p>}
            </motion.li>
          ))}
        </ul>
        <Rise delay={1.6} className="mt-4 space-y-1 font-grotesk text-[19px] tabular">
          <div className="flex justify-between text-frost/75"><span>Subtotal</span><span>{money(950000)}</span></div>
          <div className="flex justify-between text-frost/75"><span>Imprevistos (10 %)</span><span>{money(95000)}</span></div>
        </Rise>
        <Rise delay={1.9} className="mt-4 flex items-end justify-between border-t-2 border-cyan pt-3">
          <span className="font-grotesk text-[14px] uppercase tracking-[0.3em] text-cyan">Total estimado</span>
          <span className="font-display text-[64px] font-semibold leading-none tracking-[-0.03em]"><CountUp to={1045000} prefix="$" delay={2} duration={2} /></span>
        </Rise>
      </div>

      {/* Cronograma tipo Gantt */}
      <div className="absolute left-[1024px] top-[300px] w-[800px]">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Cronograma · seis meses</p>
        <div className="mt-5 grid grid-cols-[260px_1fr]">
          <div />
          <div className="grid grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((m) => <span key={m} className="border-l border-white/10 pl-2 font-grotesk text-[14px] uppercase tracking-[0.15em] text-steel">Mes {m}</span>)}
          </div>
        </div>
        <div className="relative mt-2">
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[260px] right-0 grid grid-cols-6">
            {[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className="border-l border-white/10" />)}
          </div>
          {GANTT.map((g, i) => (
            <motion.div key={g.t} className="relative grid grid-cols-[260px_1fr] items-center py-3.5" onMouseEnter={() => setHg(i)} onMouseLeave={() => setHg(null)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.15 }}>
              <span className={`pr-4 font-manrope text-[17px] font-medium leading-tight ${hg === i ? 'text-cyan' : 'text-frost/85'}`}>{g.t}</span>
              <div className="relative h-[46px]">
                <motion.div className="absolute inset-y-0 flex items-center justify-end overflow-hidden pr-3"
                  style={{ left: `${(g.s / 6) * 100}%`, width: `${((g.e - g.s) / 6) * 100}%`, background: hg === i ? 'linear-gradient(90deg,#2878F0,#38D9F5)' : 'linear-gradient(90deg,rgba(40,120,240,.75),rgba(56,217,245,.75))', boxShadow: hg === i ? '0 0 30px rgba(56,217,245,.5)' : undefined }}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 1.2 + i * 0.25, duration: 0.9, ease: EASE }}>
                  <span className="font-grotesk text-[13px] font-semibold text-night">{g.e - g.s > 1 ? `Meses ${g.s + 1}–${g.e}` : `Mes ${g.e}`}</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
        <Rise delay={2.6} className="mt-6 font-manrope text-[16px] leading-snug text-steel">
          Cada fila corresponde a un objetivo específico. Se priorizan herramientas de software libre o versiones gratuitas para reducir costos.
        </Rise>
      </div>
    </div>
  )
}
