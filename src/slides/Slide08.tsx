import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, ArrowUpRight, BarChart3, CheckCircle2, FileText, FolderOpen, Scale, Users } from 'lucide-react'
import { EASE } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { CASE } from '../simulator/data'
import { SimScene3D } from '../simulator/SimScene3D'
import { initial, type SimState } from '../simulator/state'
import { Stage3D } from '../three/Stage3D'

/** Seis momentos del recorrido de un caso ficticio por el sistema propuesto (según el alcance del documento). */
const BEATS = [
  { k: 'Reporte', mod: '4.2 Registro y gestión de casos', Icon: FolderOpen, c: '#2A5DA8', title: 'Un docente reporta una situación',
    text: 'Se crea el expediente digital con código único, los datos del estudiante, los testigos y los soportes.',
    log: 'Reporte recibido. Expediente creado con código único.', who: 'Docente de aula' },
  { k: 'Clasificación', mod: '4.3 Normativa e informes', Icon: Scale, c: '#22706D', title: 'El coordinador clasifica el caso',
    text: 'El sistema identifica el tipo de caso y muestra la normativa aplicable (Ley 1620, Decreto 1965) y la guía de actuación.',
    log: 'Clasificación del caso con orientación normativa.', who: 'Coord. convivencia' },
  { k: 'Asignación', mod: '4.1 Usuarios y roles', Icon: Users, c: '#7C6BC4', title: 'Se asignan responsables',
    text: 'El caso se deriva a psicorientación y dirección de grupo. Ningún caso queda en manos de una sola persona.',
    log: 'Actuaciones asignadas a psicorientador y director de grupo.', who: 'Coord. convivencia' },
  { k: 'Seguimiento', mod: '4.4 Seguimiento y escalamiento', Icon: FileText, c: '#2F7357', title: 'Cada actor registra su actuación',
    text: 'Entrevistas, plan de intervención y comunicación con la familia quedan en el historial del expediente.',
    log: 'Valoración profesional y plan de intervención registrados.', who: 'Psicorientador' },
  { k: 'Alerta', mod: 'Alertas y notificaciones', Icon: AlertTriangle, c: '#8F560E', title: 'Una actuación vence: salta la alerta',
    text: 'El sistema avisa cuando se supera el tiempo de respuesta y permite escalar el caso a rectoría con soporte documental.',
    log: 'Alerta por tiempo de respuesta. Caso escalado a rectoría.', who: 'Sistema' },
  { k: 'Cierre e indicadores', mod: '4.5 Reportes e indicadores', Icon: BarChart3, c: '#A94A32', title: 'Cierre y decisiones con datos',
    text: 'El caso se cierra al completar las actuaciones obligatorias; los indicadores apoyan la toma de decisiones.',
    log: 'Cierre con actuaciones obligatorias completas.', who: 'Psicorientador' },
]

/** Estado de la escena 3D para cada momento (reutiliza la oficina y los personajes). */
function stateFor(step: number): SimState {
  const base = { ...initial }
  if (step === 0) return { ...base, scenario: 0, s1: 0 }
  if (step === 1) return { ...base, scenario: 0, s1: 3, category: 'Acoso escolar' }
  if (step === 2) return { ...base, scenario: 0, s1: 5, assigned: ['Psicorientador / psicólogo', 'Director de grupo'] }
  if (step === 3) return { ...base, scenario: 2, status: 3 }
  if (step === 4) return { ...base, scenario: 2, status: 4, alert: true, escalated: true }
  return { ...base, scenario: 3, period: 'Mes 3' }
}
const noop = () => {}

/** 08 · Recorrido de un caso por el sistema propuesto (historia animada, datos ficticios). */
export default function Slide08({ step }: SlideProps) {
  const b = BEATS[step]
  const icons = [FolderOpen, Scale, Users, FileText, ArrowUpRight, CheckCircle2]
  return (
    <div className="relative h-full w-full">
      {/* Escena 3D a sangre */}
      <div className="absolute inset-0">
        <Stage3D camera={[0, 3.6, 10]} fov={34} shadowScale={12}>
          <group position={[step >= 5 ? 3.3 : step >= 3 ? 1.8 : 0.4, 0, 0]}>
            <SimScene3D s={stateFor(step)} d={noop} />
          </group>
        </Stage3D>
      </div>

      {/* Relato del momento */}
      <div className="absolute left-[100px] top-[96px] z-30 w-[680px]">
        <SlideHeader id={8} label="Recorrido de un caso" />
        <div className="mt-6 flex gap-2">
          {BEATS.map((x, i) => (
            <motion.span key={x.k} className="h-2 rounded-full" animate={{ width: i === step ? 56 : 22, backgroundColor: i <= step ? x.c : 'rgba(21,50,79,.15)' }} transition={{ duration: 0.5 }} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={step} className="float-card mt-6 px-9 py-8" initial={{ opacity: 0, x: -50, rotateY: 12 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.6, ease: EASE }} style={{ transformPerspective: 1200 }}>
            <div className="flex items-center gap-4">
              <motion.span className="grid h-16 w-16 place-items-center rounded-[20px] text-white" style={{ background: b.c }} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}>
                <b.Icon size={32} />
              </motion.span>
              <div>
                <p className="font-grotesk text-[17px] font-bold uppercase tracking-[0.2em]" style={{ color: b.c }}>Paso {step + 1} · {b.k}</p>
                <p className="font-grotesk text-[16px] text-muted">Módulo: {b.mod}</p>
              </div>
            </div>
            <h2 className="title-xl mt-5 text-[50px] leading-[1.06]">{b.title}</h2>
            <p className="mt-4 text-[25px] leading-[1.45] text-ink">{b.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Expediente que se va llenando: línea de tiempo inferior */}
      <div className="absolute bottom-[70px] left-[100px] right-[100px] z-30 flex items-stretch gap-3">
        <motion.div className="float-card flex shrink-0 flex-col justify-center px-6 py-3" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <p className="font-grotesk text-[14px] font-bold uppercase tracking-[0.2em] text-muted">Expediente</p>
          <p className="font-display text-[24px] font-extrabold text-navy">{CASE.code}</p>
        </motion.div>
        <AnimatePresence initial={false}>
          {BEATS.slice(0, step + 1).map((x, i) => {
            const I = icons[i]
            return (
              <motion.div key={x.k} className="float-card flex w-[250px] gap-3 px-4 py-3" initial={{ opacity: 0, y: 40, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: i === step ? 1.04 : 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: x.c }}><I size={18} /></span>
                <div className="min-w-0">
                  <p className="font-grotesk text-[13px] font-bold uppercase tracking-[0.12em]" style={{ color: x.c }}>{x.who}</p>
                  <p className="text-[15px] leading-snug text-ink">{x.log}</p>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
      <p className="absolute bottom-[26px] left-[100px] font-grotesk text-[15px] text-muted">Caso ficticio con fines ilustrativos: muestra cómo se relacionan los módulos del alcance.</p>
    </div>
  )
}
