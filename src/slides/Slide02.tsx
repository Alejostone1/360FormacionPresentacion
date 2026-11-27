import { AnimatePresence, motion } from 'motion/react'
import { Ban, Brain, Hand, HeartCrack, Home, MessageSquareWarning, Pill, UserMinus } from 'lucide-react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { CAST, Person } from '../components/illustrations/Person'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'

const SITUATIONS = [
  { t: 'Acoso escolar (bullying)', Icon: Ban, c: '#F7DFD2', x: 1060, y: 250 },
  { t: 'Ciberacoso', Icon: MessageSquareWarning, c: '#DDD6F1', x: 1330, y: 190 },
  { t: 'Violencia física y psicológica', Icon: Hand, c: '#F8EACB', x: 1640, y: 270 },
  { t: 'Maltrato intrafamiliar', Icon: Home, c: '#DEE8F5', x: 1040, y: 450 },
  { t: 'Consumo de sustancias psicoactivas', Icon: Pill, c: '#D8EDE3', x: 1720, y: 470 },
  { t: 'Afectaciones a la salud mental', Icon: Brain, c: '#DDD6F1', x: 1060, y: 660 },
  { t: 'Intentos de deserción escolar', Icon: UserMinus, c: '#F7DFD2', x: 1690, y: 670 },
  { t: 'Problemas de convivencia', Icon: HeartCrack, c: '#F8EACB', x: 1350, y: 330 },
]

/** 02 · Descripción del problema: el entorno escolar y las situaciones que requieren intervención. */
export default function Slide02({ step }: SlideProps) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[120px] w-[760px]">
        <SlideHeader id={2} label="Descripción del problema" />
        <MaskText text="Situaciones que exigen respuesta institucional" stagger={0.06} delay={0.3}
          className="title-xl mt-8 text-[76px] leading-[1.02]" highlight={[4]} />
        <Rise delay={0.9} className="mt-8">
          <p className="text-[25px] leading-[1.5] text-ink">
            Las instituciones educativas forman integralmente y promueven <b className="text-navy">ambientes seguros</b> para el desarrollo físico,
            psicológico y social de niños, niñas y adolescentes. Por eso deben responder oportunamente a situaciones que requieren intervención institucional.
          </p>
        </Rise>
        <AnimatePresence>
          {step >= 2 && (
            <motion.div className="mt-10" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
              <div className="flex items-end gap-6">
                <p className="title-xl grad-text text-[118px] leading-none"><CountUp to={13429} duration={2.2} /></p>
                <p className="pb-3 text-[20px] leading-snug text-ink">casos registrados en el SIUCE<br /><span className="text-muted">entre 2020 y junio de 2025</span></p>
              </div>
              <SourceNote className="mt-2">Acoso escolar, ciberacoso y agresión escolar en el país · Ministerio de Educación Nacional (2025)</SourceNote>
              <div className="mt-6 rounded-[24px] bg-peach/70 px-6 py-4">
                <p className="text-[17px] leading-snug text-ink">
                  <b className="text-coral">Pereira, 24 de febrero de 2024.</b> Un hecho de violencia escolar en la I. E. Alfredo García evidenció la urgencia de
                  fortalecer la identificación, atención y seguimiento oportuno de estas situaciones (El Tiempo, 2024).
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Escena: patio escolar */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.path d="M860 900 Q1340 820 1880 880 L1880 1080 L860 1080 Z" fill="#E7DDCD" opacity=".55" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 0.55 }} transition={{ duration: 1.2, ease: EASE }} />
        <motion.ellipse cx="1350" cy="470" rx="300" ry="300" fill="#FFFFFF" opacity=".5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, duration: 1.4, ease: EASE }} style={{ transformOrigin: '1350px 470px' }} />
        {step >= 1 && SITUATIONS.map((s, i) => (
          <motion.path key={i} d={`M1350 560 Q ${(1350 + s.x) / 2} ${s.y + 120} ${s.x} ${s.y}`} stroke="#15324F" strokeOpacity=".14" strokeWidth="2" fill="none" className="flow-dash"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.12, duration: 0.8 }} />
        ))}
      </svg>
      <motion.div className="absolute left-[1130px] top-[530px] flex items-end gap-4" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1, ease: EASE }}>
        <Person look={CAST.estudianteC} height={200} talking />
        <Person look={CAST.estudianteA} height={190} flip />
        <Person look={CAST.docente} height={250} pose="talk" talking flip />
        <Person look={{ ...CAST.estudianteD, mood: 'concern' }} height={185} />
      </motion.div>

      {step >= 1 && SITUATIONS.map(({ t, Icon, c, x, y }, i) => (
        <motion.div key={t} className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full py-3 pl-3 pr-6 shadow-[0_18px_40px_-20px_rgba(21,50,79,.45)]"
          style={{ left: x, top: y, background: c }}
          initial={{ opacity: 0, scale: 0.3, y: 60 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{ opacity: { delay: i * 0.12 }, scale: { delay: i * 0.12, type: 'spring', stiffness: 170, damping: 12 }, y: { delay: 1 + i * 0.2, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          whileHover={{ scale: 1.1 }}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-navy"><Icon size={21} /></span>
          <span className="max-w-[260px] font-display text-[19px] font-bold leading-tight text-navy">{t}</span>
        </motion.div>
      ))}
    </div>
  )
}
