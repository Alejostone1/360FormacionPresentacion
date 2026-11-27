import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { CaseFolder } from '../components/illustrations/School'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { ROLES } from '../data/roles'

const FLOW = ['Reporte', 'Clasificación', 'Asignación', 'Intervención', 'Seguimiento', 'Cierre o escalamiento']
const CX = 600, CY = 520, RX = 410, RY = 170
const pos = (i: number) => {
  const a = Math.PI + (i / (ROLES.length - 1)) * Math.PI
  return { x: CX + Math.cos(a) * RX, y: CY - Math.sin(a) * RY }
}

/** 07 · Roles institucionales alrededor del expediente y flujo de atención. */
export default function Slide07({ step }: SlideProps) {
  const [sel, setSel] = useState(0)
  const [f, setF] = useState(0)
  useEffect(() => {
    if (step < 1) return
    const t = setInterval(() => setF((s) => (s + 1) % FLOW.length), 1500)
    return () => clearInterval(t)
  }, [step])
  const r = ROLES[sel]
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px]">
        <SlideHeader id={7} label="Roles y flujo de atención" />
        <MaskText text="Un expediente, seis responsables" stagger={0.06} delay={0.3} highlight={[3, 4]} className="title-xl mt-6 text-[64px]" />
      </div>

      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <ellipse cx={CX} cy={CY + 230} rx={RX + 60} ry="60" fill="#E7DDCD" opacity=".5" />
        {ROLES.map((_, i) => {
          const p = pos(i)
          return <motion.path key={i} d={`M ${CX} ${CY - 20} Q ${(CX + p.x) / 2} ${CY - 120} ${p.x} ${p.y - 40}`} fill="none"
            stroke={sel === i ? '#2B7F7C' : '#15324F'} strokeOpacity={sel === i ? 0.8 : 0.15} strokeWidth={sel === i ? 3 : 2} className="flow-dash"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9 + i * 0.1 }} />
        })}
      </svg>

      <motion.div className="absolute" style={{ left: CX - 70, top: CY - 120 }} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{ scale: { delay: 0.5, type: 'spring', stiffness: 120, damping: 12 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}>
        <CaseFolder size={140} label="EXP-001" />
      </motion.div>

      {ROLES.map((role, i) => {
        const p = pos(i), on = sel === i
        return (
          <motion.button key={role.name} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={on}
            className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: p.x, top: p.y - 40 }}
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: on ? -14 : 0, scale: on ? 1.12 : 1 }} transition={{ delay: on ? 0 : 0.8 + i * 0.12, type: 'spring', stiffness: 170, damping: 16 }}>
            <Person look={CAST[role.cast]} height={190} pose={on ? 'wave' : 'stand'} talking={on} flip={p.x > CX} />
            <span className={`chip mt-1 whitespace-nowrap px-4 py-1.5 font-display text-[15px] font-extrabold transition ${on ? '!bg-teal text-white' : 'text-navy'}`}>{role.short}</span>
          </motion.button>
        )
      })}

      {/* Burbuja del rol */}
      <div className="absolute left-[1160px] top-[220px] w-[670px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="float-card relative px-10 py-8" initial={{ opacity: 0, scale: 0.85, x: -40 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.45, ease: EASE }}>
            <span className="absolute -left-4 top-16 h-8 w-8 rotate-45 rounded-[6px] bg-white/80" />
            <p className="font-grotesk text-[14px] font-bold uppercase tracking-[0.22em] text-teal">Rol {sel + 1} de 6</p>
            <h3 className="mt-2 font-display text-[40px] font-extrabold leading-tight text-navy">{r.name}</h3>
            <ul className="mt-5 space-y-3">
              {r.items.map((it, k) => (
                <motion.li key={it} className="flex gap-3 text-[20px] leading-snug text-ink" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + k * 0.08 }}>
                  <span className="mt-[8px] h-2.5 w-2.5 shrink-0 rounded-full bg-sage" />{it}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <p className="mt-5 px-2 text-[17px] leading-snug text-muted">Ningún caso queda bajo la gestión exclusiva de un único rol: cada expediente surte actuaciones sucesivas y/o paralelas entre los actores.</p>
      </div>

      {/* Flujo de atención */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div className="absolute bottom-[110px] left-[110px] w-[1700px]" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="relative flex items-center justify-between rounded-full bg-white/70 px-4 py-3 shadow-[0_24px_60px_-30px_rgba(21,50,79,.5)]">
              {FLOW.map((t, i) => (
                <div key={t} className="relative z-10 flex items-center">
                  <motion.span className="rounded-full px-5 py-2.5 font-display text-[19px] font-extrabold"
                    animate={{ backgroundColor: i <= f ? '#2B7F7C' : 'rgba(255,255,255,0)', color: i <= f ? '#FFFFFF' : '#6B7C8F', scale: i === f ? 1.08 : 1 }} transition={{ duration: 0.4 }}>{t}</motion.span>
                  {i < FLOW.length - 1 && <span className="mx-3 text-[22px] text-sage">→</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
