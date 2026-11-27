import { AnimatePresence, motion } from 'motion/react'
import { BarChart3, Check, FileWarning, Gamepad2, PartyPopper, Play, RotateCcw, Target, TimerReset, Users } from 'lucide-react'
import { useEffect, useReducer, useState } from 'react'
import type { SlideProps } from '../components/ui/SlideHeader'
import { CasePanel } from '../simulator/CasePanel'
import { Scenario1, Scenario2, Scenario3, Scenario4 } from '../simulator/Scenarios'
import { SimScene3D } from '../simulator/SimScene3D'
import { initial, reducer } from '../simulator/state'
import { mission } from '../simulator/mission'
import { Stage3D } from '../three/Stage3D'

const TABS = [
  { t: 'Reporte', Icon: FileWarning, c: '#A94A32' },
  { t: 'Intervención', Icon: Users, c: '#22706D' },
  { t: 'Seguimiento', Icon: TimerReset, c: '#2A5DA8' },
  { t: 'Indicadores', Icon: BarChart3, c: '#2F7357' },
]

/** 08 · Simulador jugable Convivencia 360: escena 3D + interfaz de juego + expediente vivo. */
export default function Slide08(_: SlideProps) {
  const [s, d] = useReducer(reducer, initial)
  const Hud = [Scenario1, Scenario2, Scenario3, Scenario4][s.scenario]
  const m = mission(s, d)
  const [celebrate, setCelebrate] = useState(false)
  useEffect(() => {
    if (!m.done) return
    setCelebrate(true)
    const t = setTimeout(() => setCelebrate(false), 3800)
    return () => clearTimeout(t)
  }, [m.done])
  const pct = Math.round((s.done.filter(Boolean).length / 4) * 100)
  return (
    <div className="relative h-full w-full">
      {/* Barra superior tipo juego */}
      <div className="absolute left-[50px] right-[50px] top-[34px] flex items-center justify-between">
        <div className="flex items-center gap-5">
          <motion.span className="grid h-[72px] w-[72px] place-items-center rounded-[24px] bg-navy text-amber-ink shadow-[0_10px_0_#0B1E31]" initial={{ rotate: -30, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.3 }}>
            <Gamepad2 size={38} />
          </motion.span>
          <div>
            <p className="font-grotesk text-[16px] font-bold uppercase tracking-[0.24em] text-[#9A5E12]">08 · Simulador interactivo</p>
            <p className="title-xl whitespace-nowrap text-[40px]">Convivencia 360 <span className="grad-text">· Case Simulator</span></p>
          </div>
          <div className="ml-4 flex items-center gap-3 rounded-full bg-white/80 px-4 py-2">
            <div className="h-3 w-[90px] overflow-hidden rounded-full bg-navy/10"><motion.div className="h-full bg-gradient-to-r from-teal to-sage" animate={{ width: `${pct}%` }} /></div>
            <span className="font-display text-[18px] font-extrabold text-navy">{pct}%</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {TABS.map(({ t, Icon, c }, i) => {
            const on = s.scenario === i
            return (
              <motion.button key={t} onClick={() => d({ t: 'scenario', v: i as 0 | 1 | 2 | 3 })} aria-pressed={on}
                className="relative flex items-center gap-2 whitespace-nowrap rounded-[22px] px-4 py-3 font-display text-[18px] font-extrabold"
                animate={{ backgroundColor: on ? c : 'rgba(255,255,255,.9)', color: on ? '#FFFFFF' : '#15324F', y: on ? -4 : 0 }}
                style={{ boxShadow: on ? `0 8px 0 ${c}99` : '0 6px 0 #E3DACB' }} whileHover={{ y: -5 }} whileTap={{ y: 4 }}>
                <Icon size={22} /> {i + 1}. {t}
                {s.done[i] && <motion.span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-sage-ink text-white" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }}><Check size={15} /></motion.span>}
              </motion.button>
            )
          })}
          <motion.button onClick={() => d({ t: 'reset' })} className="ml-1 grid h-14 w-14 place-items-center rounded-full bg-white text-navy shadow-[0_6px_0_#E3DACB]" whileHover={{ rotate: -120 }} aria-label="Reiniciar simulación" title="Reiniciar simulación">
            <RotateCcw size={22} />
          </motion.button>
        </div>
      </div>

      {/* Escena 3D + interfaz */}
      <motion.div className="absolute bottom-[176px] left-[50px] top-[140px] w-[1250px] overflow-hidden rounded-[40px] shadow-[0_40px_90px_-40px_rgba(21,50,79,.55)]"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F3EEE4 100%)' }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
        <div className="absolute inset-0">
          <Stage3D camera={[0, 3.2, 8]} fov={36} shadowScale={12}>
            <SimScene3D s={s} d={d} />
          </Stage3D>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={s.scenario} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Hud s={s} d={d} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.div className="absolute bottom-[40px] right-[50px] top-[140px] w-[540px]" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
        <CasePanel s={s} />
      </motion.div>
      {/* Barra de misión: siempre dice qué hacer y permite hacerlo con un toque */}
      <div className="absolute bottom-[44px] left-[50px] flex h-[118px] w-[1250px] items-center gap-6 rounded-[32px] px-7 text-white shadow-[0_30px_60px_-30px_rgba(21,50,79,.7)]"
          style={{ background: m.done ? 'linear-gradient(100deg,#2B7F7C,#5DA687)' : 'linear-gradient(100deg,#15324F,#2A5DA8)' }}
          >
          <motion.span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/15" animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            {m.done ? <PartyPopper size={32} /> : <Target size={32} />}
          </motion.span>
          <AnimatePresence mode="wait">
            <motion.div key={m.text} className="min-w-0 flex-1" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              <p className="font-grotesk text-[16px] font-bold uppercase tracking-[0.2em] text-amber-ink">Misión · {m.step}</p>
              <p className="font-display text-[27px] font-extrabold leading-tight">{m.text}</p>
            </motion.div>
          </AnimatePresence>
          <motion.button onClick={m.run} className="flex shrink-0 items-center gap-3 rounded-full bg-amber px-7 py-4 font-display text-[22px] font-extrabold text-navy"
            whileHover={{ y: -3, scale: 1.04 }} whileTap={{ y: 5 }}
            animate={{ boxShadow: ['0 7px 0 #B97A1C, 0 0 0 0 rgba(233,162,59,.6)', '0 7px 0 #B97A1C, 0 0 0 18px rgba(233,162,59,0)'] }} transition={{ boxShadow: { repeat: Infinity, duration: 1.4 } }}>
            {m.cta} <Play size={20} fill="currentColor" />
          </motion.button>
      </div>
      <p className="absolute bottom-[12px] left-[50px] font-grotesk text-[14px] text-muted">Simulación conceptual con datos ficticios. No reemplaza los protocolos institucionales ni constituye dictamen profesional.</p>

      {/* Celebración final */}
      <AnimatePresence>
        {celebrate && (
          <motion.div className="pointer-events-none absolute left-[50px] top-[140px] grid h-[764px] w-[1250px] place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {Array.from({ length: 36 }, (_, i) => (
              <motion.span key={i} className="absolute h-4 w-4 rounded-sm" style={{ background: ['#2A5DA8', '#2B7F7C', '#5DA687', '#E9A23B', '#E27D5F'][i % 5], left: '50%', top: '45%' }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: Math.cos(i) * (300 + (i % 7) * 60), y: Math.sin(i * 1.7) * 300 + 200, opacity: 0, rotate: 360 * (i % 3 ? 1 : -1) }} transition={{ duration: 2.4, delay: (i % 6) * 0.05, ease: 'easeOut' }} />
            ))}
            <motion.div className="float-card px-12 py-9 text-center" initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
              <p className="font-display text-[48px] font-extrabold text-navy">¡Simulación completa!</p>
              <p className="mt-2 text-[22px] text-ink">Reporte, intervención multiactor, seguimiento con alertas e indicadores.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
