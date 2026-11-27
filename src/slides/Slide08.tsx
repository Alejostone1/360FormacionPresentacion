import { AnimatePresence, motion } from 'motion/react'
import { BarChart3, Check, FileWarning, Gamepad2, RotateCcw, TimerReset, Users } from 'lucide-react'
import { useReducer } from 'react'
import type { SlideProps } from '../components/ui/SlideHeader'
import { CasePanel } from '../simulator/CasePanel'
import { Scenario1, Scenario2, Scenario3, Scenario4 } from '../simulator/Scenarios'
import { SimScene3D } from '../simulator/SimScene3D'
import { initial, reducer } from '../simulator/state'
import { Stage3D } from '../three/Stage3D'

const TABS = [
  { t: 'Reporte', Icon: FileWarning, c: '#E27D5F' },
  { t: 'Intervención', Icon: Users, c: '#2B7F7C' },
  { t: 'Seguimiento', Icon: TimerReset, c: '#2A5DA8' },
  { t: 'Indicadores', Icon: BarChart3, c: '#5DA687' },
]

/** 08 · Simulador jugable Convivencia 360: escena 3D + interfaz de juego + expediente vivo. */
export default function Slide08(_: SlideProps) {
  const [s, d] = useReducer(reducer, initial)
  const Hud = [Scenario1, Scenario2, Scenario3, Scenario4][s.scenario]
  const pct = Math.round((s.done.filter(Boolean).length / 4) * 100)
  return (
    <div className="relative h-full w-full">
      {/* Barra superior tipo juego */}
      <div className="absolute left-[50px] right-[50px] top-[34px] flex items-center justify-between">
        <div className="flex items-center gap-5">
          <motion.span className="grid h-[72px] w-[72px] place-items-center rounded-[24px] bg-navy text-amber shadow-[0_10px_0_#0B1E31]" initial={{ rotate: -30, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.3 }}>
            <Gamepad2 size={38} />
          </motion.span>
          <div>
            <p className="font-grotesk text-[16px] font-bold uppercase tracking-[0.24em] text-amber">08 · Simulador interactivo</p>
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
                {s.done[i] && <motion.span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-sage text-white" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }}><Check size={15} /></motion.span>}
              </motion.button>
            )
          })}
          <motion.button onClick={() => d({ t: 'reset' })} className="ml-1 grid h-14 w-14 place-items-center rounded-full bg-white text-navy shadow-[0_6px_0_#E3DACB]" whileHover={{ rotate: -120 }} aria-label="Reiniciar simulación" title="Reiniciar simulación">
            <RotateCcw size={22} />
          </motion.button>
        </div>
      </div>

      {/* Escena 3D + interfaz */}
      <motion.div className="absolute bottom-[86px] left-[50px] top-[140px] w-[1250px] overflow-hidden rounded-[40px] shadow-[0_40px_90px_-40px_rgba(21,50,79,.55)]"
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

      <motion.div className="absolute bottom-[86px] right-[50px] top-[140px] w-[540px]" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
        <CasePanel s={s} />
      </motion.div>
      <p className="absolute bottom-[34px] left-[50px] max-w-[1250px] font-grotesk text-[15px] text-muted">
        Simulación conceptual con datos ficticios. No reemplaza los protocolos institucionales ni constituye dictamen profesional.
      </p>
    </div>
  )
}
