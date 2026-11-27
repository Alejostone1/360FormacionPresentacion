import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const TEAM = [
  { n: 'Sophia Vanegas', i: 'SV', r: 'Análisis y levantamiento de requerimientos', c: '#2A5DA8', shape: 'organic' },
  { n: 'Sebastián Patiño', i: 'SP', r: 'Diseño del sistema, arquitectura y modelado de la base de datos', c: '#22706D', shape: 'organic-2' },
  { n: 'Kevin Quiroga', i: 'KQ', r: 'Desarrollo e integración de módulos, pruebas y documentación', c: '#2F7357', shape: 'organic' },
]
const COSTS = [
  { r: 'Hosting', v: 450000, c: '#2A5DA8' },
  { r: 'Conectividad a internet', v: 150000, c: '#22706D' },
  { r: 'Almacenamiento y copias de seguridad', v: 120000, c: '#2F7357' },
  { r: 'Transporte', v: 100000, c: '#8F560E' },
  { r: 'Dominio web', v: 80000, c: '#7C6BC4' },
  { r: 'Papelería e impresiones', v: 50000, c: '#A94A32' },
  { r: 'Imprevistos (10 %)', v: 95000, c: '#B9C4D0' },
]
const GANTT = [
  { t: 'Definición de requerimientos', s: 0, e: 1, c: '#2A5DA8' },
  { t: 'Diseño: arquitectura, componentes, interfaces y base de datos', s: 1, e: 2, c: '#22706D' },
  { t: 'Codificación e integración de módulos', s: 2, e: 4, c: '#2F7357' },
  { t: 'Testing y pruebas de aceptación', s: 4, e: 5, c: '#8F560E' },
  { t: 'Documentación técnica y de usuarios', s: 5, e: 6, c: '#A94A32' },
]
const money = (n: number) => '$' + n.toLocaleString('es-CO')
const TOTAL = 1045000

/** 14 · Aspectos administrativos: equipo, presupuesto y cronograma. */
export default function Slide14({ step }: SlideProps) {
  const [hc, setHc] = useState<number | null>(null)
  let acc = 0
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[100px] flex w-[1700px] items-end justify-between">
        <div>
          <SlideHeader id={13} label="Aspectos administrativos" />
          <MaskText text="Equipo, costos y cronograma" stagger={0.06} delay={0.3} className="title-xl mt-5 text-[56px]" />
        </div>
        <p className="pb-2 text-right text-[21px] text-muted">Estudiantes de Ingeniería en Sistemas y Telecomunicaciones<br />Universidad Católica de Pereira</p>
      </div>

      {/* Equipo */}
      <div className="absolute left-[110px] top-[260px] flex w-[1700px] items-start gap-10">
        {TEAM.map((p, i) => (
          <motion.div key={p.n} className="flex w-[400px] items-center gap-5" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.15, duration: 0.8, ease: EASE }}>
            <motion.span className={`${p.shape} grid h-[120px] w-[120px] shrink-0 place-items-center font-display text-[40px] font-extrabold text-white`} style={{ background: `radial-gradient(circle at 30% 25%, ${p.c}BB, ${p.c})` }}
              animate={{ rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 10, repeat: Infinity }}>{p.i}</motion.span>
            <div>
              <p className="font-display text-[26px] font-extrabold leading-tight text-navy">{p.n}</p>
              <p className="mt-1 text-[19px] leading-snug text-ink">{p.r}</p>
            </div>
          </motion.div>
        ))}
        <motion.div className="ml-auto w-[330px] rounded-[30px] bg-mint/80 px-6 py-4" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}>
          <p className="font-grotesk text-[12px] font-bold uppercase tracking-[0.2em] text-teal">Acompañamiento institucional</p>
          <p className="mt-1 font-display text-[23px] font-extrabold text-navy">Elder Vanegas Marín</p>
          <p className="text-[17px] leading-snug text-ink">Coordinador de convivencia, Institución Educativa Boyacá</p>
        </motion.div>
      </div>

      {/* Presupuesto */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div className="absolute left-[110px] top-[470px] flex w-[780px] items-center gap-8" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="relative h-[380px] w-[380px] shrink-0">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                {COSTS.map((c, i) => {
                  const start = acc; acc += c.v / TOTAL
                  return <motion.circle key={c.r} cx="50" cy="50" r="38" fill="none" stroke={c.c} strokeWidth={hc === i ? 18 : 14}
                    initial={{ pathLength: 0 }} animate={{ pathLength: c.v / TOTAL - 0.006 }} style={{ rotate: start * 360, transformOrigin: '50px 50px' }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.8 }} onMouseEnter={() => setHc(i)} onMouseLeave={() => setHc(null)} />
                })}
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="font-grotesk text-[12px] font-bold uppercase tracking-[0.2em] text-muted">{hc === null ? 'Total estimado' : COSTS[hc].r}</p>
                  <p className="font-display text-[40px] font-extrabold leading-none text-navy">{hc === null ? <CountUp to={TOTAL} prefix="$" delay={0.4} duration={1.8} /> : money(COSTS[hc].v)}</p>
                  <p className="mt-1 text-[16px] text-muted">COP · subtotal $950.000</p>
                </div>
              </div>
            </div>
            <ul className="space-y-1.5">
              {COSTS.map((c, i) => (
                <motion.li key={c.r} className={`flex items-center gap-3 rounded-full px-3 py-1 text-[19px] transition ${hc === i ? 'bg-white' : ''}`} onMouseEnter={() => setHc(i)} onMouseLeave={() => setHc(null)}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.08 }}>
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: c.c }} />
                  <span className="text-ink">{c.r}</span><b className="ml-auto pl-4 font-display tabular text-navy">{money(c.v)}</b>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cronograma */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div className="absolute left-[960px] top-[500px] w-[860px]" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="grid grid-cols-6 pl-[10px]">{[1, 2, 3, 4, 5, 6].map((m) => <span key={m} className="text-center font-grotesk text-[17px] font-bold uppercase tracking-[0.12em] text-muted">Mes {m}</span>)}</div>
            <div className="relative mt-3 space-y-4">
              <div aria-hidden className="absolute inset-0 grid grid-cols-6">{[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className={k % 2 ? 'bg-white/30' : ''} />)}</div>
              {GANTT.map((g, i) => (
                <div key={g.t} className="relative h-[66px]">
                  <motion.div className="absolute inset-y-0 flex items-center rounded-full px-5 text-white shadow-[0_16px_30px_-16px_rgba(21,50,79,.6)]"
                    style={{ left: `${(g.s / 6) * 100}%`, background: g.c, minWidth: 0 }}
                    initial={{ width: 0, opacity: 0 }} animate={{ width: `${((g.e - g.s) / 6) * 100}%`, opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.25, duration: 0.8, ease: EASE }} whileHover={{ scale: 1.03 }}>
                    <span className="whitespace-nowrap font-display text-[18px] font-extrabold">{g.e - g.s > 1 ? `Meses ${g.s + 1}–${g.e}` : `Mes ${g.e}`}</span>
                  </motion.div>
                  <motion.p className="absolute top-1/2 -translate-y-1/2 text-[18px] font-semibold leading-tight text-navy" style={g.s < 3 ? { left: `calc(${(g.e / 6) * 100}% + 40px)`, width: 330 } : { right: `calc(${((6 - g.s) / 6) * 100}% + 16px)`, width: 330, textAlign: 'right' }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.25 }}>{g.t}</motion.p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
