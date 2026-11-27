import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'
import { MODULES } from '../data/modules'

const CX = 560, CY = 600, R = 285
const pos = (i: number) => {
  const a = (i / MODULES.length) * Math.PI * 2 - Math.PI / 2
  return { x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R }
}

/** 06 · Alcance funcional: arquitectura modular interactiva */
export default function Slide06() {
  const [sel, setSel] = useState(0)
  const m = MODULES[sel]
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={6} />
      <div className="absolute left-[96px] top-[150px]">
        <MaskText text="Alcance funcional" className="font-display text-[60px] font-semibold tracking-[-0.02em]" />
      </div>
      <Rise delay={0.4} className="absolute left-[1080px] top-[175px] w-[744px]">
        <p className="font-manrope text-[24px] text-frost/75">Seis módulos integrados en una plataforma centralizada.</p>
      </Rise>

      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.polygon points={MODULES.map((_, i) => { const p = pos(i); return `${p.x},${p.y}` }).join(' ')}
          fill="none" stroke="#2878F0" strokeOpacity=".35" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1.6, ease: EASE }} />
        {MODULES.map((_, i) => {
          const p = pos(i); const on = sel === i
          return (
            <g key={i}>
              <motion.line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={on ? '#38D9F5' : '#8FA3B8'} strokeOpacity={on ? 0.9 : 0.25} strokeWidth={on ? 2 : 1}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1 + i * 0.1, duration: 0.8 }} />
              {on && <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="#38D9F5" strokeWidth="3" className="flow-dash" />}
            </g>
          )
        })}
        <circle cx={CX} cy={CY} r="120" fill="rgba(18,58,92,.5)" stroke="#38D9F5" strokeOpacity=".5" />
        <circle cx={CX} cy={CY} r="120" fill="none" stroke="#38D9F5" strokeOpacity=".4" className="pulse-ring" />
      </svg>

      <motion.div className="absolute grid place-items-center text-center" style={{ left: CX - 110, top: CY - 110, width: 220, height: 220 }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: 'spring', stiffness: 100, damping: 14 }}>
        <div>
          <p className="font-grotesk text-[12px] uppercase tracking-[0.25em] text-cyan">Plataforma</p>
          <p className="font-display text-[24px] font-semibold leading-tight">centralizada</p>
          <p className="mt-1 font-grotesk text-[12px] uppercase tracking-[0.2em] text-steel">Expediente digital</p>
        </div>
      </motion.div>

      {MODULES.map(({ name, Icon, n }, i) => {
        const p = pos(i); const on = sel === i
        return (
          <motion.button key={name} type="button" onClick={() => setSel(i)} onFocus={() => setSel(i)}
            aria-pressed={on} aria-label={`Módulo ${name}`}
            className="group absolute flex w-[230px] flex-col items-center text-center"
            style={{ left: p.x - 115, top: p.y - 46 }}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 + i * 0.12, duration: 0.7, ease: EASE }}
            whileHover={{ scale: 1.06 }}>
            <span className={`grid h-[92px] w-[92px] place-items-center rounded-full border-2 transition ${on ? 'border-cyan bg-electric/30 text-cyan shadow-[0_0_40px_rgba(56,217,245,.55)]' : 'border-frost/25 bg-night/90 text-frost/80 group-hover:border-cyan/60'}`}>
              <Icon size={34} strokeWidth={1.5} />
            </span>
            <span className={`mt-3 font-grotesk text-[13px] tabular ${on ? 'text-cyan' : 'text-steel'}`}>{n}</span>
            <span className={`font-manrope text-[18px] font-semibold leading-tight ${on ? 'text-frost' : 'text-frost/75'}`}>{name}</span>
          </motion.button>
        )
      })}

      {/* Panel desplegable del módulo seleccionado */}
      <div className="absolute left-[1080px] top-[300px] w-[744px]">
        <Rise delay={1.6} className="mb-6 flex items-center gap-3 font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">
          <MousePointerClick size={16} className="text-cyan" /> Seleccione un módulo
        </Rise>
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="relative border-l-2 border-cyan pl-10"
            initial={{ opacity: 0, x: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: EASE }}>
            <p className="font-grotesk text-[15px] tabular text-cyan">Módulo {m.n}</p>
            <h3 className="mt-2 font-display text-[44px] font-semibold leading-tight tracking-[-0.02em]">{m.name}</h3>
            <p className="mt-4 font-manrope text-[22px] leading-snug text-frost/75">{m.summary}</p>
            <ul className="mt-7 space-y-4">
              {m.items.map((it, k) => (
                <motion.li key={it} className="flex gap-4 text-[20px] leading-snug text-frost/90"
                  initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.07 }}>
                  <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rotate-45 bg-cyan" />{it}
                </motion.li>
              ))}
            </ul>
            {m.note && (
              <div className="mt-8 flex gap-4 border-t border-alert/40 pt-5 text-[17px] leading-snug text-alert/95">
                <AlertTriangle size={22} className="mt-0.5 shrink-0" /> {m.note}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
