import { AnimatePresence, motion } from 'motion/react'
import { MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const C = [
  { n: 'SIGED', full: 'Sistemas de Información y Gestión Educativa', x: 190, y: 360, r: 82, bg: '#DEE8F5', d: 'Plataformas digitales integradas que superan el manejo fragmentado de registros en papel, con seguimiento nominal a la trayectoria de cada estudiante y datos en tiempo real.', s: 'BID (2023)' },
  { n: 'Convivencia escolar', full: 'Convivencia escolar', x: 400, y: 300, r: 92, bg: '#D8EDE3', d: 'Interrelación pacífica, democrática y formativa entre los miembros de la comunidad educativa, orientada al respeto de los derechos humanos y a la prevención de la violencia escolar, el acoso y el ciberacoso.', s: 'Fernández Suárez et al. (2024); Medina Carbajal y Ortega Cabrejos (2025)' },
  { n: 'Ruta de Atención Integral', full: 'Ruta de Atención Integral', x: 640, y: 340, r: 98, bg: '#F8EACB', d: 'Establecida por la Ley 1620 y el Decreto 1965 de 2013; está conformada por los componentes de promoción, prevención, atención y seguimiento.', s: 'Congreso de Colombia (2013)' },
  { n: 'Ley 1620 de 2013', full: 'Ley 1620 de 2013', x: 260, y: 540, r: 80, bg: '#F7DFD2', d: 'Crea el Sistema Nacional de Convivencia Escolar. Su artículo 4 dispone que las estadísticas e informes del sistema sirvan de base para reorientar las estrategias de convivencia.', s: 'Congreso de Colombia (2013)' },
  { n: 'Decreto 1965 de 2013', full: 'Decreto 1965 de 2013', x: 470, y: 510, r: 76, bg: '#DDD6F1', d: 'Junto con la Ley 1620 establece la Ruta de Atención Integral y la clasificación de situaciones Tipo I, II y III; contempla al Coordinador de Convivencia como líder de la Ruta.', s: 'Congreso de Colombia (2013)' },
  { n: 'Decreto 1421 de 2017', full: 'Decreto 1421 de 2017', x: 690, y: 540, r: 78, bg: '#D8EDE3', d: 'Integra la educación inclusiva mediante la formulación y el seguimiento del Plan Individual de Ajustes Razonables (PIAR), liderado por el docente de apoyo.', s: 'Meyer et al. (2025)' },
  { n: 'MTSS', full: 'Sistemas de Apoyo de Niveles Múltiples', x: 150, y: 720, r: 70, bg: '#F8EACB', d: 'Coordinan intervenciones escalonadas entre docentes, orientadores y profesionales de salud mental ante problemas socioemocionales, conductuales, consumo de SPA o violencia intrafamiliar.', s: 'Evans et al. (2022); Nygaard et al. (2024)' },
  { n: 'Trazabilidad', full: 'Trazabilidad institucional', x: 340, y: 740, r: 78, bg: '#DEE8F5', d: 'Registro cronológico e inalterable de todas las actuaciones, derivaciones y evidencias de un expediente desde su apertura hasta su cierre.', s: 'Acosta Núñez (2021); Keeton et al. (2024)' },
  { n: 'RBAC', full: 'Control de acceso basado en roles', x: 530, y: 730, r: 68, bg: '#F7DFD2', d: 'Restringe y adapta la visualización y edición de datos sensibles según las competencias de cada cargo institucional.', s: 'Abduraham et al. (2026)' },
  { n: 'Alertas tempranas', full: 'Sistemas de alertas tempranas', x: 730, y: 740, r: 80, bg: '#DDD6F1', d: 'Notifican automáticamente sobre casos críticos, reincidencias o vencimiento de tiempos de respuesta, para decisiones preventivas basadas en evidencia.', s: 'Canabal Guzmán et al. (2026)' },
]
const RAI = [['Promoción', '#2F7357'], ['Prevención', '#22706D'], ['Atención', '#2A5DA8'], ['Seguimiento', '#15324F']]
const TYPES = [
  { t: 'Tipo I', d: 'Conflictos manejados inadecuadamente', c: '#2F7357', h: 120 },
  { t: 'Tipo II', d: 'Agresiones, bullying y ciberacosos repetitivos que no constituyen delito', c: '#8F560E', h: 150 },
  { t: 'Tipo III', d: 'Conductas constitutivas de presuntos delitos', c: '#A94A32', h: 180 },
]

/** 13 · Marco teórico: ecosistema conceptual, Ruta de Atención Integral y tipos de situación. */
export default function Slide13(_: SlideProps) {
  const [sel, setSel] = useState(2)
  const c = C[sel]
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[100px]">
        <SlideHeader id={12} label="Marco teórico · Fundamentos" />
        <MaskText text="Conceptos que guían la gestión" stagger={0.06} delay={0.3} highlight={[0]} className="title-xl mt-5 text-[56px]" />
      </div>
      <Rise delay={1.2} className="absolute left-[110px] top-[245px] flex items-center gap-2 font-grotesk text-[16px] uppercase tracking-[0.2em] text-muted"><MousePointerClick size={15} className="text-teal" /> Toque un concepto</Rise>

      {C.map((k, i) => {
        const on = sel === i
        return (
          <motion.button key={k.n} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={on}
            className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full px-3 text-center" style={{ left: k.x + 40, top: k.y, width: k.r * 2, height: k.r * 2, background: k.bg, zIndex: on ? 5 : 1 }}
            initial={{ scale: 0 }} animate={{ scale: on ? 1.15 : 1, y: on ? 0 : [0, -7, 0], boxShadow: on ? '0 30px 60px -20px rgba(21,50,79,.45)' : '0 10px 24px -16px rgba(21,50,79,.3)' }}
            transition={{ scale: { delay: on ? 0 : 0.3 + i * 0.07, type: 'spring', stiffness: 160, damping: 13 }, y: { duration: 4 + (i % 4), repeat: Infinity, ease: 'easeInOut' } }}>
            <span className={`font-display font-extrabold leading-tight text-navy ${k.n.length > 14 ? 'text-[19px]' : 'text-[22px]'}`}>{k.n}</span>
          </motion.button>
        )
      })}

      <div className="absolute left-[1000px] top-[110px] w-[820px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="float-card px-9 py-7" initial={{ opacity: 0, x: 40, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.45, ease: EASE }}>
            <span className="inline-block h-3 w-16 rounded-full" style={{ background: c.bg }} />
            <h3 className="mt-3 font-display text-[36px] font-extrabold leading-tight text-navy">{c.full}</h3>
            <p className="mt-3 text-[23px] leading-[1.5] text-ink">{c.d}</p>
            <p className="mt-3 font-grotesk text-[17px] text-muted">{c.s}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <Rise delay={1} className="absolute left-[1000px] top-[500px] w-[820px]">
        <p className="eyebrow mb-4">Ruta de Atención Integral</p>
        <svg viewBox="0 0 820 90" className="h-[90px] w-full overflow-visible" aria-hidden>
          <motion.path d="M 40 60 C 200 0, 300 100, 420 50 S 650 10, 780 50" fill="none" stroke="#E7DDCD" strokeWidth="16" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1.4 }} />
        </svg>
        <div className="-mt-[78px] flex justify-between px-2">
          {RAI.map(([t, col], i) => (
            <motion.span key={t} className="rounded-full px-5 py-2.5 font-display text-[21px] font-extrabold text-white" style={{ background: col }}
              initial={{ scale: 0 }} animate={{ scale: 1, y: [0, i % 2 ? 8 : -8, 0] }} transition={{ scale: { delay: 1.5 + i * 0.15, type: 'spring' }, y: { duration: 4, repeat: Infinity } }}>{t}</motion.span>
          ))}
        </div>
      </Rise>

      <Rise delay={1.4} className="absolute left-[1000px] top-[660px] w-[820px]">
        <p className="eyebrow mb-3">Clasificación de situaciones</p>
        <div className="flex items-end gap-5">
          {TYPES.map((t, i) => (
            <motion.div key={t.t} className="flex flex-1 flex-col justify-end rounded-[30px_30px_14px_14px] px-5 pb-4 text-white" style={{ background: t.c }}
              initial={{ height: 0 }} animate={{ height: t.h }} transition={{ delay: 1.8 + i * 0.2, duration: 0.9, ease: EASE }}>
              <p className="font-display text-[24px] font-extrabold">{t.t}</p>
              <p className="text-[17px] leading-snug">{t.d}</p>
            </motion.div>
          ))}
        </div>
      </Rise>
    </div>
  )
}
