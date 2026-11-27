import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const CONCEPTS = [
  { n: 'SIGED', full: 'Sistemas de Información y Gestión Educativa', x: 120, y: 120, d: 'Plataformas digitales integradas que superan el manejo fragmentado de registros en papel, permiten el seguimiento nominal a la trayectoria de cada estudiante y disponer de datos en tiempo real.', s: 'BID (2023)' },
  { n: 'Convivencia escolar', full: 'Convivencia escolar', x: 420, y: 60, d: 'Interrelación pacífica, democrática y formativa entre los miembros de la comunidad educativa, orientada al respeto de los derechos humanos y a la prevención de la violencia escolar, el acoso y el ciberacoso.', s: 'Fernández Suárez et al. (2024); Medina Carbajal y Ortega Cabrejos (2025)' },
  { n: 'Ruta de Atención Integral', full: 'Ruta de Atención Integral para la Convivencia Escolar', x: 700, y: 150, d: 'Establecida por la Ley 1620 de 2013 y el Decreto 1965 de 2013, conformada por los componentes de promoción, prevención, atención y seguimiento.', s: 'Congreso de Colombia (2013)' },
  { n: 'Ley 1620 de 2013', full: 'Ley 1620 de 2013', x: 260, y: 260, d: 'Crea el Sistema Nacional de Convivencia Escolar. Su artículo 4 establece que las estadísticas e informes del sistema deben servir de base para reorientar las estrategias y programas de convivencia escolar.', s: 'Congreso de Colombia (2013)' },
  { n: 'Decreto 1965 de 2013', full: 'Decreto 1965 de 2013', x: 560, y: 300, d: 'Junto con la Ley 1620, establece la Ruta de Atención Integral y la clasificación de situaciones Tipo I, II y III; contempla al Coordinador de Convivencia como responsable de liderar la Ruta.', s: 'Congreso de Colombia (2013)' },
  { n: 'Decreto 1421 de 2017', full: 'Decreto 1421 de 2017', x: 80, y: 370, d: 'Integra la educación inclusiva al bienestar estudiantil mediante la formulación y el seguimiento del Plan Individual de Ajustes Razonables (PIAR), liderado por el docente de apoyo.', s: 'Meyer et al. (2025)' },
  { n: 'MTSS', full: 'Sistemas de Apoyo de Niveles Múltiples', x: 380, y: 450, d: 'Exige coordinar intervenciones escalonadas entre docentes de aula, orientadores y profesionales de salud mental ante problemas socioemocionales, conductuales, consumo de SPA o violencia intrafamiliar.', s: 'Evans et al. (2022); Nygaard et al. (2024)' },
  { n: 'Trazabilidad', full: 'Trazabilidad institucional', x: 690, y: 430, d: 'Registro cronológico e inalterable de todas las actuaciones, derivaciones y evidencias asociadas a un expediente desde su apertura hasta su cierre.', s: 'Acosta Núñez (2021); Keeton et al. (2024)' },
  { n: 'RBAC', full: 'Control de acceso basado en roles', x: 200, y: 560, d: 'Restringe y adapta la visualización y edición de datos sensibles según las competencias de cada cargo institucional.', s: 'Abduraham et al. (2026)' },
  { n: 'Alertas tempranas', full: 'Sistemas de alertas tempranas', x: 540, y: 580, d: 'Notifican automáticamente sobre casos críticos, reincidencias o vencimiento de los tiempos de respuesta, para tomar decisiones preventivas basadas en evidencia.', s: 'Canabal Guzmán et al. (2026)' },
]
const LINKS: [number, number][] = [[0, 1], [1, 2], [1, 3], [3, 4], [2, 4], [3, 5], [0, 3], [5, 6], [6, 7], [4, 7], [6, 8], [7, 9], [8, 9], [2, 7], [0, 5]]

const RAI = ['Promoción', 'Prevención', 'Atención', 'Seguimiento']
const TYPES = [
  { t: 'Tipo I', d: 'Conflictos manejados inadecuadamente' },
  { t: 'Tipo II', d: 'Agresiones escolares, bullying y ciberacosos repetitivos que no constituyen delito' },
  { t: 'Tipo III', d: 'Conductas constitutivas de presuntos delitos' },
]

/** 12 · Marco teórico: fundamentos conceptuales */
export default function Slide12() {
  const [sel, setSel] = useState(2)
  const c = CONCEPTS[sel]
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={12} />
      <div className="absolute left-[96px] top-[150px]">
        <p className="eyebrow mb-3">Marco teórico · Fundamentos</p>
        <MaskText text="Ecosistema conceptual" className="font-display text-[54px] font-semibold tracking-[-0.02em]" />
      </div>

      {/* Constelación de conceptos */}
      <div className="absolute left-[96px] top-[290px] h-[620px] w-[900px]">
        <svg viewBox="0 0 900 620" className="absolute inset-0 h-full w-full" aria-hidden>
          {LINKS.map(([a, b], i) => {
            const A = CONCEPTS[a], B = CONCEPTS[b]
            const on = sel === a || sel === b
            return <motion.line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={on ? '#38D9F5' : '#8FA3B8'} strokeOpacity={on ? 0.8 : 0.18} strokeWidth={on ? 1.6 : 1}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6 + i * 0.05, duration: 0.8 }} />
          })}
        </svg>
        {CONCEPTS.map((k, i) => {
          const on = sel === i
          return (
            <motion.button key={k.n} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={on}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: k.x, top: k.y }}
              initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.07, duration: 0.6, ease: EASE }}>
              <span className={`h-4 w-4 rounded-full border-2 transition ${on ? 'border-cyan bg-cyan shadow-[0_0_24px_#38D9F5]' : 'border-frost/50 bg-night'}`} />
              <span className={`mt-2 whitespace-nowrap font-manrope text-[19px] font-semibold transition ${on ? 'text-cyan' : 'text-frost/80'}`}>{k.n}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Panel explicativo */}
      <div className="absolute left-[1080px] top-[290px] w-[744px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="border-l-2 border-cyan pl-9"
            initial={{ opacity: 0, x: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -16, filter: 'blur(8px)' }} transition={{ duration: 0.4, ease: EASE }}>
            <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Concepto</p>
            <h3 className="mt-2 font-display text-[40px] font-semibold leading-tight tracking-[-0.02em]">{c.full}</h3>
            <p className="mt-5 font-manrope text-[22px] leading-[1.5] text-frost/85">{c.d}</p>
            <p className="mt-4 font-grotesk text-[14px] text-steel">{c.s}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ruta de Atención Integral + clasificación */}
      <div className="absolute left-[1080px] top-[690px] w-[744px]">
        <Rise delay={1.2}>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.3em] text-cyan">Ruta de Atención Integral</p>
          <div className="mt-3 flex items-center">
            {RAI.map((r, i) => (
              <div key={r} className="flex items-center">
                <span className={`px-4 py-2 font-manrope text-[18px] font-semibold ${i === 2 ? 'bg-electric/40 text-frost' : 'border border-white/15 text-frost/85'}`}>{r}</span>
                {i < RAI.length - 1 && <span className="mx-1 font-grotesk text-cyan">→</span>}
              </div>
            ))}
          </div>
        </Rise>
        <Rise delay={1.5} className="mt-6 grid grid-cols-3 gap-6">
          {TYPES.map((t, i) => (
            <div key={t.t} className="border-t-2 pt-3" style={{ borderColor: ['#38D9F5', '#2878F0', '#F5A524'][i] }}>
              <p className="font-display text-[22px] font-semibold">{t.t}</p>
              <p className="mt-1 font-manrope text-[15px] leading-snug text-frost/75">{t.d}</p>
            </div>
          ))}
        </Rise>
      </div>
    </div>
  )
}
