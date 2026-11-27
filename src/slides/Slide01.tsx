import { motion } from 'motion/react'
import { Bell, FolderOpen, GraduationCap, HeartPulse, Monitor, Users } from 'lucide-react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { School } from '../components/illustrations/School'
import type { SlideProps } from '../components/ui/SlideHeader'

const CX = 1370, CY = 520, R = 360
const CHIPS = [
  { t: 'Estudiantes', Icon: GraduationCap, a: -90, c: '#2A5DA8' },
  { t: 'Docentes', Icon: Users, a: -30, c: '#15324F' },
  { t: 'Bienestar', Icon: HeartPulse, a: 30, c: '#5DA687' },
  { t: 'Expediente', Icon: FolderOpen, a: 90, c: '#2A5DA8' },
  { t: 'Comunicación', Icon: Bell, a: 150, c: '#2B7F7C' },
  { t: 'Tecnología', Icon: Monitor, a: 210, c: '#5DA687' },
]

/** 01 · Portada: el colegio como centro de una red de actores. */
export default function Slide01(_: SlideProps) {
  return (
    <div className="relative h-full w-full">
      {/* Texto */}
      <div className="absolute left-[120px] top-[150px] w-[860px]">
        <Rise delay={0.2} className="flex items-center gap-4">
          <motion.span className="h-[2px] w-16 origin-left bg-teal" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.8 }} />
          <span className="eyebrow">Universidad Católica de Pereira</span>
        </Rise>
        <h1 className="mt-8">
          <MaskText as="span" text="CONVIVENCIA" delay={0.4} stagger={0.05} className="title-xl block text-[128px]" />
          <span className="relative mt-2 flex items-center gap-8">
            <motion.span className="title-xl grad-text text-[230px] leading-[0.85]"
              initial={{ opacity: 0, scale: 0.6, rotate: -8, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.9, duration: 1.3, ease: EASE }}>360</motion.span>
            <motion.span className="mt-10 h-[3px] w-[330px] origin-left rounded-full bg-gradient-to-r from-sage to-transparent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.5, duration: 1.4, ease: EASE }} />
          </span>
        </h1>
        <Rise delay={1.6} className="mt-10 max-w-[760px]">
          <p className="font-sans text-[30px] leading-[1.42] text-ink">
            Desarrollo de un sistema de información web para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas.
          </p>
        </Rise>
        <Rise delay={2} className="mt-10">
          <p className="flex gap-10 font-display text-[26px] font-bold text-navy"><span>Sebastián Patiño</span><span>Kevin Quiroga</span><span>Sophia Vanegas</span></p>
          <p className="mt-2 text-[20px] text-muted">Ingeniería en Sistemas y Telecomunicaciones · Pereira, octubre de 2026</p>
        </Rise>
      </div>

      {/* Órbita 360° */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <circle cx={CX} cy={CY} r={R + 50} fill="none" stroke="#15324F" strokeOpacity=".05" strokeWidth="60" />
        <motion.circle cx={CX} cy={CY} r={R} fill="none" stroke="#2B7F7C" strokeOpacity=".35" strokeWidth="2.5" strokeDasharray="2 12"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 2.4, ease: EASE }} />
        <motion.circle cx={CX} cy={CY} r={R - 110} fill="none" stroke="#2A5DA8" strokeOpacity=".12" strokeWidth="2"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 2 }} />
        <g className="spin-slow">
          <circle cx={CX} cy={CY} r={R + 8} fill="none" />
          <motion.path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX - R * 0.5} ${CY - R * 0.866}`} stroke="#2B7F7C" strokeWidth="6" strokeLinecap="round" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 1.4 }} />
          <motion.path d={`M ${CX + R} ${CY} A ${R} ${R} 0 0 1 ${CX + R * 0.5} ${CY + R * 0.866}`} stroke="#2A5DA8" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".7"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 1.4 }} />
          <circle cx={CX} cy={CY - R} r="8" fill="#5DA687" /><circle cx={CX - R} cy={CY + 40} r="6" fill="#2A5DA8" />
        </g>
      </svg>

      <div className="absolute" style={{ left: CX - 270, top: CY - 210 }}><School width={540} delay={0.5} /></div>

      {/* Personajes llegando al colegio */}
      <motion.div className="walk absolute" style={{ top: CY + 62 }} initial={{ left: CX - 560 }} animate={{ left: CX - 175 }} transition={{ delay: 1.2, duration: 4.2, ease: 'easeOut' }}>
        <div className="flex items-end gap-1">
          <Person look={CAST.estudianteA} pose="walk" height={118} />
          <Person look={CAST.estudianteB} pose="walk" height={124} />
        </div>
      </motion.div>
      <motion.div className="absolute" style={{ left: CX + 95, top: CY + 46 }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.4, duration: 0.9 }}>
        <Person look={CAST.docente} pose="wave" height={140} flip />
      </motion.div>

      {CHIPS.map(({ t, Icon, a, c }, i) => {
        const rad = (a * Math.PI) / 180
        const x = CX + Math.cos(rad) * R, y = CY + Math.sin(rad) * R
        return (
          <motion.div key={t} className="chip absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 py-2.5 pl-2.5 pr-6" style={{ left: x, top: y }}
            initial={{ opacity: 0, scale: 0.4, y: 20 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1.8 + i * 0.15 }, scale: { delay: 1.8 + i * 0.15, type: 'spring', stiffness: 160, damping: 13 }, y: { delay: 3 + i * 0.3, duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}
            whileHover={{ scale: 1.08 }}>
            <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: c }}><Icon size={20} /></span>
            <span className="font-display text-[19px] font-bold text-navy">{t}</span>
          </motion.div>
        )
      })}
    </div>
  )
}
