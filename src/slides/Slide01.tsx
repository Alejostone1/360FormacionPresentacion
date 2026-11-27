import { motion } from 'motion/react'
import { FileText, GraduationCap, School, Stethoscope } from 'lucide-react'
import { DrawLine, EASE, MaskText, Rise } from '../components/animations/Reveal'

const NODES = [
  { label: 'Instituciones', Icon: School, x: 330, y: 90 },
  { label: 'Estudiantes', Icon: GraduationCap, x: 610, y: 340 },
  { label: 'Profesionales', Icon: Stethoscope, x: 330, y: 610 },
  { label: 'Expedientes digitales', Icon: FileText, x: 60, y: 340 },
]
const C = { x: 335, y: 345 }

/** 01 · Portada cinematográfica */
export default function Slide01() {
  return (
    <div className="relative h-full w-full grid-bg">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(900px 700px at 75% 50%, rgba(40,120,240,.22), transparent 65%)' }} />

      <Rise delay={0.2} className="absolute left-[120px] top-[96px] flex items-center gap-4">
        <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_#38D9F5]" />
        <span className="eyebrow">Universidad Católica de Pereira · Anteproyecto de investigación</span>
      </Rise>

      <div className="absolute left-[120px] top-[200px] w-[1060px]">
        <MaskText as="h1" delay={0.5} stagger={0.07}
          text="Desarrollo de un sistema de información web" highlight={[6]}
          className="font-display text-[92px] font-semibold leading-[1.02] tracking-[-0.03em] text-frost" />
        <MaskText as="p" delay={1.25} stagger={0.03}
          text="para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas"
          className="mt-8 max-w-[960px] font-display text-[40px] font-light leading-[1.22] tracking-[-0.01em] text-frost/90" />
      </div>

      <div className="absolute bottom-[150px] left-[120px] w-[1000px]">
        <DrawLine delay={2.1} className="mb-8 w-[520px]" />
        <Rise delay={2.3} className="flex items-end gap-16">
          <div>
            <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Autores</p>
            <p className="mt-2 font-manrope text-[26px] font-medium text-frost">Sebastián Patiño · Kevin Quiroga · Sophia Vanegas</p>
          </div>
          <div>
            <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Lugar y fecha</p>
            <p className="mt-2 font-manrope text-[26px] font-medium text-frost">Pereira, octubre de 2026</p>
          </div>
        </Rise>
      </div>

      {/* Red inteligente de información */}
      <motion.div className="absolute right-[80px] top-[190px] h-[700px] w-[700px]"
        initial={{ opacity: 0, scale: 0.85, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.8, delay: 0.4, ease: EASE }}>
        <svg viewBox="0 0 700 700" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38D9F5" stopOpacity=".9" />
              <stop offset="60%" stopColor="#2878F0" stopOpacity=".35" />
              <stop offset="100%" stopColor="#2878F0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ln" x1="0" x2="1">
              <stop offset="0" stopColor="#38D9F5" stopOpacity=".1" />
              <stop offset=".5" stopColor="#38D9F5" stopOpacity=".9" />
              <stop offset="1" stopColor="#38D9F5" stopOpacity=".1" />
            </linearGradient>
          </defs>
          {[300, 230, 160].map((r, i) => (
            <motion.circle key={r} cx={C.x} cy={C.y} r={r} fill="none" stroke="#8FA3B8" strokeOpacity={0.14 + i * 0.05}
              strokeDasharray={i === 1 ? '2 10' : undefined} className={i === 1 ? 'spin-slow' : undefined}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.6 + i * 0.2, ease: EASE }} />
          ))}
          {NODES.map((n, i) => (
            <g key={n.label}>
              <motion.line x1={C.x} y1={C.y} x2={n.x + 30} y2={n.y + 30} stroke="url(#ln)" strokeWidth={1.5}
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.2, delay: 1.4 + i * 0.15, ease: EASE }} />
              <line x1={C.x} y1={C.y} x2={n.x + 30} y2={n.y + 30} stroke="#38D9F5" strokeWidth={2} className="flow-dash" opacity={0.55} />
            </g>
          ))}
          {NODES.map((n, i) => {
            const m = NODES[(i + 1) % NODES.length]
            return <motion.line key={'r' + i} x1={n.x + 30} y1={n.y + 30} x2={m.x + 30} y2={m.y + 30} stroke="#2878F0" strokeOpacity={0.35} strokeWidth={1}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 2 + i * 0.1 }} />
          })}
          <circle cx={C.x} cy={C.y} r={120} fill="url(#core)" />
          <circle cx={C.x} cy={C.y} r={46} fill="#38D9F5" opacity={0.25} className="pulse-ring" />
        </svg>

        <motion.div className="absolute grid h-[116px] w-[116px] place-items-center rounded-full border border-cyan/60 bg-night/80 text-center"
          style={{ left: C.x - 58, top: C.y - 58, boxShadow: '0 0 60px rgba(56,217,245,.45)' }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring', stiffness: 120, damping: 14 }}>
          <span className="font-grotesk text-[12px] uppercase leading-tight tracking-[0.18em] text-cyan">Sistema<br />web</span>
        </motion.div>

        {NODES.map(({ label, Icon, x, y }, i) => (
          <motion.div key={label} className="drift absolute flex flex-col items-center" style={{ left: x - 30, top: y - 6, width: 120, animationDelay: `${i * 0.8}s` }}
            initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 + i * 0.18, duration: 0.8, ease: EASE }}>
            <span className="grid h-[60px] w-[60px] place-items-center rounded-full border border-frost/25 bg-tech/70 text-frost backdrop-blur">
              <Icon size={24} strokeWidth={1.5} />
            </span>
            <span className="mt-3 whitespace-nowrap font-grotesk text-[14px] uppercase tracking-[0.18em] text-frost/85">{label}</span>
          </motion.div>
        ))}
      </motion.div>

      <Rise delay={2.8} className="absolute bottom-[150px] right-[120px] text-right">
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel/80">Educational Intelligence</p>
        <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-cyan/80">Digital Experience</p>
      </Rise>
    </div>
  )
}
