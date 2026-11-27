import { AnimatePresence, motion } from 'motion/react'
import { Database, Monitor, Server } from 'lucide-react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const LAYERS = [
  { k: 'Frontend', tech: 'React', role: 'Capa de presentación', Icon: Monitor, c: '#2A5DA8', top: '#DEE8F5',
    pts: ['Interfaces interactivas con componentes reutilizables y DOM Virtual', 'Dashboards adaptados a los permisos de cada rol', 'Formularios de registro y escalamiento, filtros e indicadores'] },
  { k: 'Backend', tech: 'Python', role: 'Lógica de negocio · API REST', Icon: Server, c: '#2B7F7C', top: '#D8EDE3',
    pts: ['API REST que comunica React con la base de datos', 'Autenticación y control de acceso basado en roles', 'Clasificación normativa, motor de alertas e informes PDF y Excel'] },
  { k: 'Base de datos', tech: 'MySQL', role: 'Repositorio relacional centralizado', Icon: Database, c: '#E9A23B', top: '#F8EACB',
    pts: ['RDBMS con SQL y propiedades ACID', 'Usuarios, roles, expedientes y actuaciones', 'PIAR, anexos y registros de auditoría'] },
]
const LY = [250, 470, 690]

function LayerArt({ i }: { i: number }) {
  if (i === 0) return (
    <div className="flex h-full gap-3 p-5">
      <div className="w-1/4 space-y-2">{[0, 1, 2, 3].map((k) => <div key={k} className={`h-3 rounded-full ${k === 1 ? 'bg-blue' : 'bg-white'}`} />)}</div>
      <div className="flex flex-1 items-end gap-2">{[50, 75, 40, 90, 60, 80].map((h, k) => <motion.div key={k} className="flex-1 rounded-t-md bg-blue/70" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.6 + k * 0.08 }} />)}</div>
    </div>
  )
  if (i === 1) return (
    <div className="grid h-full grid-cols-2 gap-3 p-5">{['Autenticación', 'Roles', 'Normativa', 'Alertas'].map((t) => <div key={t} className="grid place-items-center rounded-2xl bg-white/80 font-display text-[17px] font-extrabold text-teal">{t}</div>)}</div>
  )
  return (
    <div className="grid h-full grid-cols-4 gap-2 p-5">{['usuarios', 'roles', 'expedientes', 'actuaciones', 'PIAR', 'anexos', 'auditoría'].map((t) => <div key={t} className="grid place-items-center rounded-xl bg-white/80 font-grotesk text-[11px] font-bold text-amber">{t}</div>)}</div>
  )
}

/** 12 · Marco teórico: arquitectura cliente-servidor en tres capas isométricas. */
export default function Slide12({ step }: SlideProps) {
  const focus = Math.min(step, 2)
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px] w-[760px]">
        <SlideHeader id={12} label="Marco teórico · Tecnologías" />
        <MaskText text="Tres capas, una fuente institucional de información" stagger={0.06} delay={0.3} highlight={[4, 5]} className="title-xl mt-6 text-[58px] leading-[1.05]" />
        <motion.p className="mt-6 text-[23px] leading-[1.5] text-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          Arquitectura cliente-servidor desacoplada: las capas se comunican mediante HTTP/HTTPS y APIs REST, centralizan la información y permiten acceso concurrente desde cualquier navegador.
        </motion.p>
      </div>

      {/* Pila isométrica */}
      <div className="absolute left-[930px] top-[150px] h-[820px] w-[640px]" style={{ perspective: 1800 }}>
        {LAYERS.map((l, i) => (
          <AnimatePresence key={l.k}>
            {step >= i && (
              <motion.div className="absolute left-[60px] h-[300px] w-[480px] rounded-[40px]" style={{ top: LY[i] - 150, background: l.top, transformStyle: 'preserve-3d', boxShadow: `0 60px 80px -40px ${l.c}99`, border: `3px solid ${l.c}55` }}
                initial={{ opacity: 0, rotateX: 58, rotateZ: -38, y: -220, scale: 0.8 }} animate={{ opacity: focus === i || step >= 3 ? 1 : 0.55, rotateX: 58, rotateZ: -38, y: [0, -10, 0], scale: 1 }}
                exit={{ opacity: 0, y: -200 }}
                transition={{ opacity: { duration: 0.5 }, scale: { type: 'spring', stiffness: 90, damping: 13 }, y: { delay: 1, duration: 5 + i, repeat: Infinity, ease: 'easeInOut' } }}>
                <LayerArt i={i} />
              </motion.div>
            )}
          </AnimatePresence>
        ))}
        {/* Paquetes de datos */}
        {step >= 3 && [0, 1, 2, 3].map((k) => (
          <motion.span key={k} className="absolute left-[296px] h-4 w-4 rounded-full" style={{ background: k % 2 ? '#2B7F7C' : '#2A5DA8', boxShadow: '0 0 16px currentColor' }}
            initial={{ top: k % 2 ? LY[2] : LY[0], opacity: 0 }} animate={{ top: k % 2 ? [LY[2], LY[0]] : [LY[0], LY[2]], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, delay: k * 0.6, repeat: Infinity, ease: 'easeInOut' }} />
        ))}
        {LAYERS.map((l, i) => step >= i && (
          <motion.div key={'lab' + i} className="absolute -right-[40px] flex items-center gap-3" style={{ top: LY[i] - 30 }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <span className="grid h-14 w-14 place-items-center rounded-full text-white" style={{ background: l.c }}><l.Icon size={26} /></span>
            <div><p className="font-display text-[34px] font-extrabold leading-none text-navy">{l.tech}</p><p className="font-grotesk text-[16px] uppercase tracking-[0.2em] text-muted">{l.k}</p></div>
          </motion.div>
        ))}
      </div>

      {/* Explicación de la capa activa */}
      <div className="absolute left-[110px] top-[610px] w-[720px]">
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.div key={focus} className="float-card px-8 py-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: EASE }}>
              <p className="font-grotesk text-[17px] font-bold uppercase tracking-[0.2em]" style={{ color: LAYERS[focus].c }}>{LAYERS[focus].k} · {LAYERS[focus].role}</p>
              <p className="mt-1 font-display text-[40px] font-extrabold text-navy">{LAYERS[focus].tech}</p>
              <ul className="mt-3 space-y-2">{LAYERS[focus].pts.map((p) => <li key={p} className="flex gap-3 text-[22px] leading-snug text-ink"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: LAYERS[focus].c }} />{p}</li>)}</ul>
            </motion.div>
          ) : (
            <motion.div key="flow" className="float-card px-8 py-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
              <p className="eyebrow">Los datos viajan entre capas</p>
              <p className="mt-3 font-display text-[26px] font-extrabold leading-snug text-navy">React <span className="text-teal">⇄</span> Python (API REST) <span className="text-teal">⇄</span> MySQL</p>
              <p className="mt-2 text-[21px] leading-snug text-ink">Cada vista consulta y registra información a través de la API; la base de datos es el repositorio único que elimina la dispersión documental.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
