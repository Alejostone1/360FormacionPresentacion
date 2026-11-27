import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { CaseFolder } from '../components/illustrations/School'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { MODULES } from '../data/modules'

const CX = 690, CY = 620, RX = 470, RY = 270
const COLORS = ['#2A5DA8', '#2B7F7C', '#5DA687', '#E9A23B', '#7C6BC4', '#E27D5F']
const pos = (i: number) => {
  const a = (i / MODULES.length) * Math.PI * 2 - Math.PI / 2
  return { x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY, depth: (Math.sin(a) + 1) / 2 }
}

/** 06 · Alcance: seis módulos orbitando una plataforma centralizada (selección por clic). */
export default function Slide06(_: SlideProps) {
  const [sel, setSel] = useState(0)
  const m = MODULES[sel]
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px] w-[900px]">
        <SlideHeader id={6} label="Alcance funcional" />
        <MaskText text="Seis módulos, una plataforma" stagger={0.06} delay={0.3} highlight={[3, 4]} className="title-xl mt-6 text-[68px]" />
      </div>

      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#15324F" strokeOpacity=".12" strokeWidth="2" strokeDasharray="3 10"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 2, ease: EASE }} />
        <ellipse cx={CX} cy={CY} rx={RX - 150} ry={RY - 90} fill="#FFFFFF" opacity=".35" />
        {MODULES.map((_, i) => {
          const p = pos(i)
          return <motion.line key={i} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={COLORS[i]} strokeWidth={sel === i ? 3 : 1.5} strokeOpacity={sel === i ? 0.8 : 0.25}
            className={sel === i ? 'flow-dash' : undefined} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1 + i * 0.1 }} />
        })}
      </svg>

      {/* Núcleo: expediente digital */}
      <motion.div className="absolute grid place-items-center" style={{ left: CX - 120, top: CY - 120, width: 240, height: 240 }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 90, damping: 12 }}>
        <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 32% 28%, #FFFFFF, #DEE8F5 55%, #B9CDE6)', boxShadow: '0 40px 80px -30px rgba(21,50,79,.55), inset -14px -18px 40px rgba(42,93,168,.18)' }} />
        <svg className="pulse-ring absolute inset-0 h-full w-full" viewBox="0 0 240 240" aria-hidden><circle cx="120" cy="120" r="118" fill="none" stroke="#2A5DA8" strokeOpacity=".4" /></svg>
        <div className="relative flex flex-col items-center">
          <div className="float-y"><CaseFolder size={96} /></div>
          <p className="mt-1 font-display text-[18px] font-extrabold text-navy">Plataforma centralizada</p>
        </div>
      </motion.div>

      {MODULES.map(({ name, Icon, n }, i) => {
        const p = pos(i), on = sel === i
        const size = 108 + p.depth * 34
        return (
          <motion.button key={name} type="button" onClick={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={on} aria-label={`Módulo ${n}: ${name}`}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: p.x, top: p.y, zIndex: Math.round(p.depth * 10) }}
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{ opacity: { delay: 1.2 + i * 0.13 }, scale: { delay: 1.2 + i * 0.13, type: 'spring', stiffness: 140, damping: 12 }, y: { delay: 2.5 + i * 0.4, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
            whileHover={{ scale: 1.1 }}>
            <motion.span className="grid place-items-center rounded-full text-white" style={{ width: size, height: size, background: `radial-gradient(circle at 32% 28%, ${COLORS[i]}AA, ${COLORS[i]} 65%)` }}
              animate={{ boxShadow: on ? `0 0 0 12px ${COLORS[i]}30, 0 30px 50px -20px ${COLORS[i]}` : `0 26px 40px -24px ${COLORS[i]}` }}>
              <Icon size={size * 0.36} strokeWidth={1.6} />
            </motion.span>
            <span className="mt-2 w-[220px] text-center font-display text-[18px] font-extrabold leading-tight text-navy">{name}</span>
          </motion.button>
        )
      })}

      {/* Panel desplegable */}
      <div className="absolute left-[1270px] top-[230px] w-[560px]">
        <Rise delay={1.8} className="mb-4 flex items-center gap-2 font-grotesk text-[13px] uppercase tracking-[0.22em] text-muted"><MousePointerClick size={15} className="text-teal" /> Toque un módulo</Rise>
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="float-card relative overflow-hidden px-9 py-8"
            initial={{ opacity: 0, x: 40, rotateY: -20 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -30, rotateY: 15 }} transition={{ duration: 0.5, ease: EASE }} style={{ transformPerspective: 1000 }}>
            <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20" style={{ background: COLORS[sel] }} />
            <p className="font-grotesk text-[14px] font-bold" style={{ color: COLORS[sel] }}>Módulo {m.n}</p>
            <h3 className="mt-1 font-display text-[36px] font-extrabold leading-tight text-navy">{m.name}</h3>
            <p className="mt-3 text-[19px] leading-snug text-muted">{m.summary}</p>
            <ul className="mt-5 space-y-3">
              {m.items.map((it, k) => (
                <motion.li key={it} className="flex gap-3 text-[18px] leading-snug text-ink" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.07 }}>
                  <span className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COLORS[sel] }} />{it}
                </motion.li>
              ))}
            </ul>
            {m.note && (
              <div className="mt-5 flex gap-3 rounded-[18px] bg-butter px-4 py-3 text-[15px] leading-snug text-ink">
                <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber" /> {m.note}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
