import { motion } from 'motion/react'
import { useState } from 'react'
import { DrawLine, EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, SourceNote } from '../components/ui/SlideHeader'

const SITUATIONS = [
  'Acoso escolar (bullying)',
  'Ciberacoso',
  'Violencia física y psicológica',
  'Maltrato intrafamiliar',
  'Consumo de sustancias psicoactivas (SPA)',
  'Afectaciones a la salud mental',
  'Intentos de deserción escolar',
  'Problemas de convivencia',
]

const CX = 430, CY = 430, R = 330

/** 02 · Descripción del problema */
export default function Slide02() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={2} />

      <div className="absolute left-[96px] top-[170px] w-[760px]">
        <p className="eyebrow mb-6">Descripción del problema</p>
        <MaskText text="La escuela también protege." className="font-display text-[78px] font-semibold leading-[1.02] tracking-[-0.03em]" />
        <Rise delay={0.7} className="mt-8">
          <p className="font-manrope text-[26px] leading-[1.5] text-frost/85">
            Las instituciones educativas promueven ambientes seguros para el desarrollo físico, psicológico y social de niños,
            niñas y adolescentes, y deben <span className="text-cyan">responder oportunamente</span> a diversas situaciones que
            requieren intervención institucional.
          </p>
        </Rise>
        <DrawLine delay={1.1} className="my-9 w-[560px]" />
        <Rise delay={1.3} className="grid grid-cols-2 gap-10">
          <div>
            <p className="font-grotesk text-[14px] uppercase tracking-[0.25em] text-steel">Ley 1620 de 2013</p>
            <p className="mt-3 text-[19px] leading-[1.5] text-frost/80">Crea el Sistema Nacional de Convivencia Escolar y establece mecanismos para la identificación, atención y seguimiento de las situaciones que afectan la convivencia.</p>
          </div>
          <div>
            <p className="font-grotesk text-[14px] uppercase tracking-[0.25em] text-steel">SIUCE · MEN</p>
            <p className="mt-3 text-[19px] leading-[1.5] text-frost/80">Sistema de Información Unificado de Convivencia Escolar, destinado a la identificación, registro y seguimiento de los casos.</p>
          </div>
        </Rise>
        <Rise delay={1.6} className="mt-10 border-l-2 border-alert/70 pl-6">
          <SourceNote>
            Pereira, 24 de febrero de 2024: un hecho de violencia escolar en la I. E. Alfredo García evidenció la urgencia de fortalecer
            los mecanismos de identificación, atención y seguimiento oportuno (El Tiempo, 2024).
          </SourceNote>
        </Rise>
      </div>

      {/* Ecosistema de situaciones que requieren intervención */}
      <motion.div className="absolute right-[70px] top-[130px] h-[860px] w-[860px]"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}>
        <svg viewBox="0 0 860 860" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#8FA3B8" strokeOpacity=".15" />
          <circle cx={CX} cy={CY} r={R - 110} fill="none" stroke="#2878F0" strokeOpacity=".25" strokeDasharray="3 9" className="spin-slow" />
          <circle cx={CX} cy={CY} r={150} fill="rgba(18,58,92,.35)" stroke="#38D9F5" strokeOpacity=".35" />
          {SITUATIONS.map((_, i) => {
            const a = (i / SITUATIONS.length) * Math.PI * 2 - Math.PI / 2
            const x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R
            const on = hover === i
            return (
              <motion.line key={i} x1={CX + Math.cos(a) * 150} y1={CY + Math.sin(a) * 150} x2={x} y2={y}
                stroke={on ? '#38D9F5' : '#8FA3B8'} strokeOpacity={on ? 1 : 0.3} strokeWidth={on ? 2 : 1}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9 + i * 0.08, duration: 0.8 }} />
            )
          })}
          {/* Edificio escolar estilizado */}
          <g transform={`translate(${CX - 70}, ${CY - 62})`} stroke="#F4F7FB" strokeOpacity=".85" fill="none" strokeWidth="2">
            <path d="M0 50 L70 10 L140 50" />
            <rect x="14" y="50" width="112" height="70" />
            <rect x="58" y="82" width="24" height="38" />
            <rect x="26" y="64" width="18" height="16" /><rect x="96" y="64" width="18" height="16" />
            <circle cx="70" cy="36" r="7" stroke="#38D9F5" />
          </g>
        </svg>
        <p className="absolute left-1/2 top-[505px] -translate-x-1/2 whitespace-nowrap font-grotesk text-[13px] uppercase tracking-[0.25em] text-cyan">Institución educativa</p>

        {SITUATIONS.map((s, i) => {
          const a = (i / SITUATIONS.length) * Math.PI * 2 - Math.PI / 2
          const x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R
          const right = Math.cos(a) > 0.2, left = Math.cos(a) < -0.2
          const on = hover === i
          return (
            <motion.button key={s} type="button"
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              className="absolute flex items-center gap-3"
              style={{ left: x, top: y, translate: `${right ? '-14px' : left ? 'calc(-100% + 14px)' : '-50%'} -50%`, flexDirection: left ? 'row-reverse' : 'row' }}
              initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: EASE }}>
              <span className={`relative grid h-7 w-7 shrink-0 place-items-center rounded-full border transition ${on ? 'border-cyan bg-cyan/30' : 'border-frost/40 bg-night'}`}>
                <span className={`h-2 w-2 rounded-full ${on ? 'bg-cyan' : 'bg-frost/70'}`} />
              </span>
              <span className={`max-w-[230px] font-manrope text-[19px] font-medium leading-tight transition ${on ? 'text-cyan' : 'text-frost/90'} ${left ? 'text-right' : 'text-left'}`}>{s}</span>
            </motion.button>
          )
        })}
      </motion.div>
    </div>
  )
}
