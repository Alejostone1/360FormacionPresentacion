import { Html } from '@react-three/drei'
import { AnimatePresence, motion } from 'motion/react'
import { Ban, Brain, Hand, HeartCrack, Home, MessageSquareWarning, Pill, UserMinus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { CAST } from '../components/illustrations/Person'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'
import { Avatar } from '../three/Avatar'
import { School3D } from '../three/Props3D'
import { CameraRig, Ground, Stage3D } from '../three/Stage3D'

const SITUATIONS = [
  { t: 'Acoso escolar (bullying)', Icon: Ban, c: '#F7DFD2', p: [-2.2, 2.9, 1.2] },
  { t: 'Ciberacoso', Icon: MessageSquareWarning, c: '#DDD6F1', p: [-1.2, 3.6, -0.6] },
  { t: 'Violencia física y psicológica', Icon: Hand, c: '#F8EACB', p: [1.5, 3.7, -0.6] },
  { t: 'Maltrato intrafamiliar', Icon: Home, c: '#DEE8F5', p: [2.0, 3.3, 0.2] },
  { t: 'Consumo de sustancias psicoactivas', Icon: Pill, c: '#D8EDE3', p: [1.2, 0.9, 3.6] },
  { t: 'Afectaciones a la salud mental', Icon: Brain, c: '#DDD6F1', p: [1.0, 2.2, 2.6] },
  { t: 'Intentos de deserción escolar', Icon: UserMinus, c: '#F7DFD2', p: [-1.6, 1.0, 3.6] },
  { t: 'Problemas de convivencia', Icon: HeartCrack, c: '#F8EACB', p: [-0.6, 2.6, 1.6] },
] as const
const WALKERS = ['estudianteA', 'estudianteB', 'estudianteC', 'estudianteD', 'docente', 'estudianteA', 'estudianteC'] as const
const rnd = (): [number, number] => [(Math.random() - 0.5) * 6.8, 0.9 + Math.random() * 2.8]

/** 02 · Descripción del problema: un patio escolar vivo en 3D donde emergen las situaciones. */
export default function Slide02({ step }: SlideProps) {
  const [targets, setTargets] = useState(() => WALKERS.map(rnd))
  useEffect(() => {
    const t = setInterval(() => setTargets((ts) => ts.map((p) => (Math.random() < 0.45 ? rnd() : p) as [number, number]).map((p, i) => (i === 4 ? [1.6, 1.2] : p))), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0">
        <Stage3D camera={[-3.4, 7, 17]} fov={30}>
          <CameraRig pos={step >= 2 ? [-2.4, 7.4, 17] : step >= 1 ? [-3.4, 6.4, 16] : [-3.2, 5.6, 14.6]} look={[-3.6, 1.6, 0.6]} ease={0.025} />
          <group position={[0, 0, 0]}>
          <Ground r={5.6} />
          <School3D position={[0, 0, -2.6]} scale={1.05} />
          {WALKERS.map((k, i) => (
            <Avatar key={i} look={CAST[k]} to={targets[i]} from={[-7 + i, 6]} speed={0.9 + (i % 3) * 0.2} scale={k === 'docente' ? 1 : 0.82}
              mode={k === 'docente' ? 'talk' : i % 3 === 0 ? 'talk' : 'idle'} face={0} />
          ))}
          {step >= 1 && SITUATIONS.map(({ t, Icon, c, p }, i) => (
            <Html key={t} position={p as unknown as [number, number, number]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
              <motion.div className="flex items-center gap-3 whitespace-nowrap rounded-full py-3 pl-3 pr-6 shadow-[0_20px_40px_-18px_rgba(21,50,79,.55)]" style={{ background: c }}
                initial={{ opacity: 0, scale: 0.2, y: 40 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ opacity: { delay: i * 0.18 }, scale: { delay: i * 0.18, type: 'spring', stiffness: 160, damping: 11 }, y: { delay: 1.5 + i * 0.2, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><Icon size={24} /></span>
                <span className="font-display text-[22px] font-extrabold text-navy">{t}</span>
              </motion.div>
            </Html>
          ))}
          </group>
        </Stage3D>
      </div>

      <div className="pointer-events-none absolute left-[110px] top-[110px] w-[720px]">
        <SlideHeader id={2} label="Descripción del problema" />
        <MaskText text="Situaciones que exigen respuesta institucional" stagger={0.06} delay={0.3} className="title-xl mt-7 text-[78px] leading-[1.02]" highlight={[4]} />
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.div key="ctx" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: 0.6, duration: 0.7 }}>
              <p className="mt-8 text-[28px] leading-[1.45] text-ink">
                La escuela forma integralmente y promueve <b className="text-navy">ambientes seguros</b>. Debe responder a tiempo cuando el bienestar o la convivencia de un estudiante se ven afectados.
              </p>
              <Rise delay={1.2} className="mt-8 rounded-[28px] bg-white/70 px-7 py-5 backdrop-blur">
                <p className="font-grotesk text-[16px] font-bold uppercase tracking-[0.2em] text-teal">Ley 1620 de 2013 · SIUCE</p>
                <p className="mt-2 text-[21px] leading-snug text-ink">Sistema Nacional de Convivencia Escolar y sistema unificado para identificar, registrar y hacer seguimiento a los casos.</p>
              </Rise>
            </motion.div>
          ) : (
            <motion.div key="num" className="mt-10" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
              <p className="title-xl grad-text text-[150px] leading-none"><CountUp to={13429} duration={2.4} /></p>
              <p className="mt-3 text-[28px] leading-snug text-ink">casos registrados en el SIUCE <b className="text-navy">entre 2020 y junio de 2025</b></p>
              <SourceNote className="mt-2 !text-[17px]">Acoso escolar, ciberacoso y agresión escolar · Ministerio de Educación Nacional (2025)</SourceNote>
              <div className="mt-7 rounded-[26px] bg-peach/80 px-6 py-5">
                <p className="text-[20px] leading-snug text-ink"><b className="text-coral-ink">Pereira, 24 de febrero de 2024.</b> Un hecho de violencia escolar en la I. E. Alfredo García evidenció la urgencia de fortalecer la identificación, atención y seguimiento oportuno (El Tiempo, 2024).</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
