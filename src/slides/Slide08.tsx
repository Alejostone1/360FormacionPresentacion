import { AnimatePresence, motion } from 'motion/react'
import { BarChart3, Check, FileWarning, Gamepad2, RotateCcw, TimerReset, Users } from 'lucide-react'
import { useReducer } from 'react'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { CasePanel } from '../simulator/CasePanel'
import { Scenario1, Scenario2, Scenario3, Scenario4 } from '../simulator/Scenarios'
import { initial, reducer } from '../simulator/state'

const TABS = [
  { t: 'Reporte', Icon: FileWarning, c: '#E27D5F' },
  { t: 'Intervención', Icon: Users, c: '#2B7F7C' },
  { t: 'Seguimiento', Icon: TimerReset, c: '#2A5DA8' },
  { t: 'Indicadores', Icon: BarChart3, c: '#5DA687' },
]

/** 08 · Simulador jugable Convivencia 360 (datos locales, sin backend). */
export default function Slide08(_: SlideProps) {
  const [s, d] = useReducer(reducer, initial)
  const Scene = [Scenario1, Scenario2, Scenario3, Scenario4][s.scenario]
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[90px] right-[90px] top-[60px] flex items-center justify-between">
        <div className="flex items-center gap-5">
          <motion.span className="grid h-16 w-16 place-items-center rounded-[22px] bg-navy text-amber shadow-[0_10px_0_#0B1E31]" initial={{ rotate: -30, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.3 }}>
            <Gamepad2 size={32} />
          </motion.span>
          <div>
            <SlideHeader id={8} label="Simulador interactivo" />
            <p className="title-xl mt-1 text-[44px]">Convivencia 360 <span className="grad-text">· Case Simulator</span></p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {TABS.map(({ t, Icon, c }, i) => {
            const on = s.scenario === i
            return (
              <motion.button key={t} onClick={() => d({ t: 'scenario', v: i as 0 | 1 | 2 | 3 })} aria-pressed={on}
                className="relative flex items-center gap-3 rounded-[22px] px-5 py-3 font-display text-[17px] font-extrabold"
                animate={{ backgroundColor: on ? c : 'rgba(255,255,255,.85)', color: on ? '#FFFFFF' : '#15324F', y: on ? -4 : 0 }}
                style={{ boxShadow: on ? `0 8px 0 ${c}99` : '0 6px 0 #E3DACB' }} whileHover={{ y: -4 }}>
                <Icon size={20} /> <span className="tabular">{i + 1}</span> {t}
                {s.done[i] && <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-sage text-white"><Check size={14} /></span>}
              </motion.button>
            )
          })}
          <motion.button onClick={() => d({ t: 'reset' })} className="ml-2 grid h-12 w-12 place-items-center rounded-full bg-white text-navy shadow-[0_6px_0_#E3DACB]" whileHover={{ rotate: -90 }} aria-label="Reiniciar simulación" title="Reiniciar simulación">
            <RotateCcw size={20} />
          </motion.button>
        </div>
      </div>

      <div className="absolute bottom-[100px] left-[90px] top-[200px] w-[1150px]">
        <AnimatePresence mode="wait">
          <motion.div key={s.scenario} className="h-full" initial={{ opacity: 0, x: 80, rotateY: -8 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -80, rotateY: 8 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 1400 }}>
            <Scene s={s} d={d} />
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.div className="absolute bottom-[100px] right-[90px] top-[200px] w-[570px]" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
        <CasePanel s={s} />
      </motion.div>
      <p className="absolute bottom-[34px] left-[90px] max-w-[1150px] font-grotesk text-[13px] text-muted">
        Simulación conceptual del sistema propuesto con datos ficticios. No reemplaza los protocolos institucionales ni constituye dictamen profesional.
      </p>
    </div>
  )
}
