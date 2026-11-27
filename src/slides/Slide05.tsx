import { AnimatePresence, motion } from 'motion/react'
import { ClipboardList, Code2, FileText, FlaskConical, PenTool } from 'lucide-react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const OBJ = [
  { verb: 'Definir', Icon: ClipboardList, m: 'Mes 1', c: '#2A5DA8', t: 'los requerimientos funcionales y no funcionales del sistema de información web, mediante el levantamiento de información con los actores institucionales.' },
  { verb: 'Diseñar', Icon: PenTool, m: 'Mes 2', c: '#2B7F7C', t: 'la arquitectura del sistema, sus componentes y las interfaces de usuario, definiendo el modelo de base de datos y los flujos de interacción entre los distintos roles institucionales.' },
  { verb: 'Codificar', Icon: Code2, m: 'Meses 3–4', c: '#5DA687', t: 'los módulos del sistema con base en los requerimientos definidos, incluyendo la gestión de casos, la aplicación de los protocolos institucionales y la generación de reportes e indicadores.' },
  { verb: 'Realizar', Icon: FlaskConical, m: 'Mes 5', c: '#E9A23B', t: 'un proceso de testing que incluya pruebas de sistema y de aceptación, verificando el funcionamiento de cada módulo y la información registrada.' },
  { verb: 'Documentar', Icon: FileText, m: 'Mes 6', c: '#E27D5F', t: 'el sistema desarrollado mediante manuales técnicos y de usuarios dirigidos a los actores institucionales encargados de la gestión de los casos.' },
]
const PATH = 'M 120 900 C 420 760, 520 980, 820 860 S 1250 700, 1500 820 S 1760 880, 1840 760'
const PTS = [{ x: 250, y: 838 }, { x: 590, y: 905 }, { x: 960, y: 812 }, { x: 1360, y: 770 }, { x: 1700, y: 830 }]

/** 05 · Objetivos: el general como protagonista; los específicos como un camino de desarrollo. */
export default function Slide05({ step, setStep }: SlideProps) {
  const cur = Math.max(0, step - 1)
  const walker = step === 0 ? { x: 60, y: 880 } : PTS[cur]
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px]"><SlideHeader id={5} label="Objetivos" /></div>

      {/* Objetivo general */}
      <motion.div className="absolute left-[110px] top-[180px] w-[1700px]" animate={{ scale: step === 0 ? 1 : 0.78, y: step === 0 ? 60 : -30 }} transition={{ duration: 1, ease: EASE }} style={{ transformOrigin: 'left top' }}>
        <p className="eyebrow mb-4">Objetivo general</p>
        <h2 className="title-xl text-[74px] leading-[1.06]">
          <motion.span className="relative inline-block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease: EASE }}>
            <span className="relative z-10 grad-text">Desarrollar</span>
            <motion.span className="absolute -bottom-1 left-0 -z-0 h-5 w-full origin-left rounded-full bg-mint" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: 0.8, ease: EASE }} />
          </motion.span>{' '}
          <MaskText as="span" delay={0.8} stagger={0.03}
            text="un sistema de información web para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas." />
        </h2>
      </motion.div>

      {/* Camino de los objetivos específicos */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path d={PATH} fill="none" stroke="#E7DDCD" strokeWidth="44" strokeLinecap="round" />
        <motion.path d={PATH} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="18 20" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 2.4, ease: EASE }} />
      </svg>
      {OBJ.map(({ Icon, verb, c, m }, i) => {
        const on = step >= i + 1, act = step === i + 1
        return (
          <motion.button key={verb} type="button" onClick={() => setStep(i + 1)} aria-label={`Objetivo específico: ${verb}`}
            className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center" style={{ left: PTS[i].x, top: PTS[i].y - 26 }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + i * 0.15 }}>
            <motion.span className="grid h-[74px] w-[74px] place-items-center rounded-full text-white" style={{ background: on ? c : '#C9D2DC' }}
              animate={{ scale: act ? 1.18 : 1, boxShadow: act ? `0 0 0 10px ${c}33` : '0 0 0 0px transparent' }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}>
              <Icon size={32} />
            </motion.span>
            <span className={`mt-2 font-display text-[24px] font-extrabold ${on ? 'text-navy' : 'text-muted/60'}`}>{verb}</span>
            <span className="font-grotesk text-[13px] text-muted">{m}</span>
          </motion.button>
        )
      })}

      <motion.div className="walk absolute z-10" animate={{ left: walker.x - 110, top: walker.y - 110 }} transition={{ duration: 1.4, ease: 'easeInOut' }} initial={false}>
        <Person look={CAST.estudianteB} pose="walk" height={120} />
      </motion.div>

      <AnimatePresence mode="wait">
        {step >= 1 && (
          <motion.div key={cur} className="float-card absolute flex w-[880px] items-start gap-6 px-9 py-7" style={{ left: Math.min(Math.max(PTS[cur].x - 440, 110), 930), top: 430 }}
            initial={{ opacity: 0, y: 30, scale: 0.92, rotate: -1.5 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ duration: 0.55, ease: EASE }}>
            <span className="font-display text-[64px] font-extrabold leading-none" style={{ color: OBJ[cur].c }}>{cur + 1}</span>
            <p className="pt-1 text-[25px] leading-[1.45] text-ink"><b className="font-display font-extrabold" style={{ color: OBJ[cur].c }}>{OBJ[cur].verb}</b> {OBJ[cur].t}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
