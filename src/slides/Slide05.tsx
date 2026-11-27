import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const STEPS = [
  { verb: 'Definir', short: 'Requerimientos', full: 'Definir los requerimientos funcionales y no funcionales del sistema de información web, mediante el levantamiento de información con los actores institucionales.' },
  { verb: 'Diseñar', short: 'Arquitectura', full: 'Diseñar la arquitectura del sistema, sus componentes y las interfaces de usuario, definiendo el modelo de base de datos y los flujos de interacción entre los distintos roles institucionales.' },
  { verb: 'Codificar', short: 'Módulos', full: 'Codificar los módulos del sistema con base en los requerimientos definidos, incluyendo la gestión de casos, la aplicación de los protocolos institucionales y la generación de reportes e indicadores.' },
  { verb: 'Realizar', short: 'Testing', full: 'Realizar un proceso de testing que incluya pruebas de sistema y de aceptación, verificando el funcionamiento de cada módulo y la información registrada.' },
  { verb: 'Documentar', short: 'Manuales', full: 'Documentar el sistema desarrollado mediante manuales técnicos y de usuarios dirigidos a los actores institucionales encargados de la gestión de los casos.' },
]

const X0 = 180, X1 = 1740
const sx = (i: number) => X0 + (i * (X1 - X0)) / (STEPS.length - 1)
const LY = 690

/** 05 · Objetivos */
export default function Slide05() {
  const [sel, setSel] = useState(0)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={5} />
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(1000px 500px at 50% 30%, rgba(40,120,240,.16), transparent 70%)' }} />

      <div className="absolute left-[96px] top-[150px] w-[1728px]">
        <Rise delay={0.2}><p className="eyebrow">Objetivo general</p></Rise>
        <h2 className="mt-6 font-display text-[64px] font-semibold leading-[1.08] tracking-[-0.025em]">
          <motion.span className="relative inline-block text-cyan"
            initial={{ opacity: 0, letterSpacing: '0.2em', filter: 'blur(12px)' }} animate={{ opacity: 1, letterSpacing: '-0.025em', filter: 'blur(0px)' }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}>
            Desarrollar
            <motion.span className="absolute -bottom-2 left-0 h-[4px] w-full origin-left bg-cyan" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }} />
          </motion.span>{' '}
          <MaskText as="span" delay={0.9} stagger={0.035} className="text-frost"
            text="un sistema de información web para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas." />
        </h2>
      </div>

      <Rise delay={1.8} className="absolute left-[96px] top-[560px]"><p className="eyebrow !text-steel">Objetivos específicos · ciclo de desarrollo de software</p></Rise>

      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <line x1={X0} y1={LY} x2={X1} y2={LY} stroke="#8FA3B8" strokeOpacity=".2" strokeWidth="2" />
        <motion.line x1={X0} y1={LY} x2={X1} y2={LY} stroke="#38D9F5" strokeWidth="2"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2, duration: 1.8, ease: EASE }} />
        <motion.circle r="6" cy={LY} fill="#38D9F5" initial={{ cx: X0 }} animate={{ cx: sx(sel) }} transition={{ type: 'spring', stiffness: 120, damping: 18 }} />
      </svg>

      {STEPS.map((s, i) => {
        const on = sel === i
        return (
          <motion.button key={s.verb} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)}
            className="absolute flex w-[300px] -translate-x-1/2 flex-col items-center text-center"
            style={{ left: sx(i), top: LY - 100 }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1 + i * 0.22, duration: 0.8, ease: EASE }}>
            <span className={`font-grotesk text-[15px] tabular transition ${on ? 'text-cyan' : 'text-steel/70'}`}>0{i + 1}</span>
            <span className={`mt-1 font-grotesk text-[13px] uppercase tracking-[0.25em] transition ${on ? 'text-frost' : 'text-steel/70'}`}>{s.short}</span>
            <span className={`mt-[34px] grid h-[44px] w-[44px] place-items-center rounded-full border-2 transition ${on ? 'border-cyan bg-cyan/20 shadow-[0_0_30px_rgba(56,217,245,.6)]' : 'border-steel/50 bg-night'}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${on ? 'bg-cyan' : 'bg-steel/60'}`} />
            </span>
            <span className={`mt-6 font-display text-[40px] font-semibold tracking-[-0.02em] transition ${on ? 'text-frost' : 'text-frost/45'}`}>{s.verb}</span>
          </motion.button>
        )
      })}

      <div className="absolute left-1/2 top-[870px] w-[1200px] -translate-x-1/2 text-center">
        <AnimatePresence mode="wait">
          <motion.p key={sel} className="font-manrope text-[25px] leading-[1.5] text-frost/85"
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.4 }}>
            <span className="text-cyan">{STEPS[sel].verb}</span>{STEPS[sel].full.slice(STEPS[sel].verb.length)}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
