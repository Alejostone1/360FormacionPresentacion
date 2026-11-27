import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { siMysql, siPython, siReact } from 'simple-icons'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const Logo = ({ icon, size, color, className = '' }: { icon: { path: string }; size: number; color: string; className?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden><path d={icon.path} fill={color} /></svg>
)

const LAYERS = [
  { k: 'Frontend', tech: 'React', icon: siReact, color: '#149ECA', glow: '#61DAFB', role: 'Capa de presentación', chips: ['Componentes reutilizables', 'DOM Virtual', 'Dashboards por rol'] },
  { k: 'Backend', tech: 'Python', icon: siPython, color: '#3776AB', glow: '#FFD43B', role: 'Lógica de negocio · API REST', chips: ['Autenticación', 'Control de roles', 'Alertas e informes'] },
  { k: 'Base de datos', tech: 'MySQL', icon: siMysql, color: '#4479A1', glow: '#F29111', role: 'Repositorio relacional centralizado', chips: ['SQL', 'ACID', 'Integridad referencial'] },
]
const CY = [250, 560, 870]
const PIPE_X = 1120

/** Guion de la consola: qué hace cada capa (según el marco teórico del documento). */
const SCRIPT: { tag: string; c: string; line: string }[][] = [
  [
    { tag: 'react', c: '#61DAFB', line: 'Renderiza el panel según el rol que inició sesión' },
    { tag: 'react', c: '#61DAFB', line: 'Formulario de registro y escalamiento de casos' },
    { tag: 'react', c: '#61DAFB', line: 'Filtros en tiempo real e indicadores visuales' },
  ],
  [
    { tag: 'python', c: '#FFD43B', line: 'Expone la API REST que conecta la interfaz y la base de datos' },
    { tag: 'python', c: '#FFD43B', line: 'Autentica credenciales y aplica control de acceso por roles' },
    { tag: 'python', c: '#FFD43B', line: 'Clasificación normativa · motor de alertas · informes PDF y Excel' },
  ],
  [
    { tag: 'mysql', c: '#F29111', line: 'Repositorio único: usuarios, roles y expedientes digitales' },
    { tag: 'mysql', c: '#F29111', line: 'Historial de actuaciones, PIAR, anexos y auditoría' },
    { tag: 'mysql', c: '#F29111', line: 'Propiedades ACID e integridad referencial' },
  ],
  [
    { tag: '01', c: '#61DAFB', line: 'React · el usuario registra una actuación en el expediente' },
    { tag: '02', c: '#FFD43B', line: 'HTTP/HTTPS → API REST en Python: valida rol y reglas' },
    { tag: '03', c: '#F29111', line: 'Python → MySQL: guarda la actuación en el repositorio' },
    { tag: '04', c: '#5DA687', line: 'MySQL → Python → React: la vista se actualiza' },
  ],
]

function Typed({ text, delay }: { text: string; delay: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    setN(0)
    let i = 0
    let iv: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => {
      iv = setInterval(() => { i += 2; setN(i); if (i >= text.length) clearInterval(iv) }, 16)
    }, delay * 1000)
    return () => { clearTimeout(start); clearInterval(iv) }
  }, [text, delay])
  return <>{text.slice(0, n)}{n < text.length && <span className="ml-0.5 inline-block h-[22px] w-[10px] translate-y-1 animate-pulse bg-mint" />}</>
}

/** Paquete que viaja por la tubería entre capas. */
function Packet({ from, to, label, color, delay, up = false }: { from: number; to: number; label: string; color: string; delay: number; up?: boolean }) {
  return (
    <motion.div className="absolute z-20 flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 font-grotesk text-[16px] font-bold text-white shadow-lg"
      style={{ left: PIPE_X, background: color, translate: '-50% -50%' }}
      initial={{ top: from, opacity: 0, scale: 0.6 }} animate={{ top: [from, to], opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.8] }}
      transition={{ duration: 2.2, delay, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}>
      <span className="text-[18px]">{up ? "↑" : "↓"}</span> {label}
    </motion.div>
  )
}

/** 12 · Marco teórico: arquitectura cliente-servidor con React, Python y MySQL. */
export default function Slide12({ step }: SlideProps) {
  const focus = Math.min(step, 2)
  const full = step >= 3
  return (
    <div className="relative h-full w-full">
      {/* Trazas de circuito de fondo */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => {
          const y = 140 + i * 105
          return <motion.path key={i} d={`M 0 ${y} H ${300 + (i % 3) * 140} l 40 40 H ${980 - (i % 4) * 60}`} fill="none" stroke="#2A5DA8" strokeOpacity=".07" strokeWidth="2"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.08, duration: 1.6 }} />
        })}
        {/* Tubería central */}
        <motion.line x1={PIPE_X} y1={CY[0]} x2={PIPE_X} y2={CY[2]} stroke="#DEE8F5" strokeWidth="26" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: step >= 1 ? 1 : 0 }} transition={{ duration: 1 }} />
        <motion.line x1={PIPE_X} y1={CY[0]} x2={PIPE_X} y2={CY[2]} stroke="#2A5DA8" strokeOpacity=".5" strokeWidth="3" className="flow-dash" initial={{ opacity: 0 }} animate={{ opacity: step >= 1 ? 1 : 0 }} />
        {CY.map((y, i) => step >= i && <motion.line key={i} x1={PIPE_X} y1={y} x2={1190} y2={y} stroke="#2A5DA8" strokeOpacity=".35" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 }} />)}
        {step >= 1 && <text x={PIPE_X} y={(CY[0] + CY[1]) / 2 - 60} textAnchor="middle" fontFamily="Space Grotesk Variable" fontWeight="700" fontSize="18" fill="#2A5DA8" opacity=".75">HTTP/HTTPS · API REST</text>}
        {step >= 2 && <text x={PIPE_X} y={(CY[1] + CY[2]) / 2 - 60} textAnchor="middle" fontFamily="Space Grotesk Variable" fontWeight="700" fontSize="18" fill="#2A5DA8" opacity=".75">SQL</text>}
      </svg>

      <div className="absolute left-[110px] top-[100px] w-[860px]">
        <SlideHeader id={12} label="Marco teórico · Tecnologías" />
        <MaskText text="Arquitectura cliente-servidor en tres capas" stagger={0.06} delay={0.3} highlight={[0, 1]} className="title-xl mt-5 text-[62px] leading-[1.04]" />
      </div>

      {/* Consola que narra */}
      <motion.div className="absolute left-[110px] top-[360px] w-[860px] overflow-hidden rounded-[30px] shadow-[0_40px_80px_-40px_rgba(21,50,79,.7)]" style={{ background: '#13263B' }}
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease: EASE }}>
        <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
          {['#E27D5F', '#E9A23B', '#5DA687'].map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full" style={{ background: c }} />)}
          <span className="ml-4 font-grotesk text-[17px] text-white/60">convivencia360 · {full ? 'ciclo de una petición' : LAYERS[focus].tech.toLowerCase()}</span>
        </div>
        <div className="min-h-[380px] px-7 py-6 font-grotesk text-[23px] leading-[1.6]">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {SCRIPT[Math.min(step, 3)].map((l, i) => (
                <div key={i} className="flex gap-4">
                  <span className="shrink-0 font-bold" style={{ color: l.c }}>{full ? l.tag : `${l.tag} ›`}</span>
                  <span className="text-white/90"><Typed text={l.line} delay={0.3 + i * 0.9} /></span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Capas con logos oficiales */}
      {LAYERS.map((l, i) => {
        const on = full || focus === i
        return (
          <AnimatePresence key={l.tech}>
            {step >= i && (
              <motion.div className="absolute z-10 flex w-[640px] items-center gap-7 rounded-[34px] bg-white/90 px-8 py-6 backdrop-blur"
                style={{ left: 1190, top: CY[i] - 105, boxShadow: on ? `0 30px 70px -30px ${l.color}AA, 0 0 0 3px ${l.color}55` : '0 20px 50px -30px rgba(21,50,79,.4)' }}
                initial={{ opacity: 0, x: 120, rotateY: -25, scale: 0.85 }} animate={{ opacity: on ? 1 : 0.55, x: 0, rotateY: 0, scale: on ? 1 : 0.94 }}
                exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 15 }}>
                <div className="relative grid h-[150px] w-[150px] shrink-0 place-items-center rounded-[30px]" style={{ background: `radial-gradient(circle at 30% 25%, ${l.glow}33, ${l.color}14)` }}>
                  <motion.div animate={i === 0 ? { rotate: 360 } : i === 1 ? { y: [0, -8, 0] } : { scale: [1, 1.06, 1] }}
                    transition={i === 0 ? { duration: 8, repeat: Infinity, ease: 'linear' } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
                    <Logo icon={l.icon} size={100} color={l.color} />
                  </motion.div>
                  {on && <motion.span className="absolute inset-0 rounded-[30px]" style={{ border: `2px solid ${l.glow}` }} animate={{ opacity: [0.8, 0], scale: [1, 1.25] }} transition={{ duration: 1.8, repeat: Infinity }} />}
                </div>
                <div className="min-w-0">
                  <p className="font-grotesk text-[17px] font-bold uppercase tracking-[0.2em]" style={{ color: l.color }}>{l.k}</p>
                  <p className="font-display text-[50px] font-extrabold leading-none text-navy">{l.tech}</p>
                  <p className="mt-1 text-[20px] text-ink">{l.role}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {l.chips.map((c) => <span key={c} className="rounded-full px-3 py-1 font-grotesk text-[15px] font-semibold" style={{ background: `${l.color}14`, color: l.color }}>{c}</span>)}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )
      })}

      {/* Paquetes de datos */}
      {step >= 1 && <Packet from={CY[0]} to={CY[1]} label="petición JSON" color="#2A5DA8" delay={0.4} />}
      {step >= 2 && <Packet from={CY[1]} to={CY[2]} label="consulta SQL" color="#4479A1" delay={1.2} />}
      {step >= 3 && <Packet from={CY[2]} to={CY[1]} label="registros" color="#E9A23B" delay={2} up />}
      {step >= 3 && <Packet from={CY[1]} to={CY[0]} label="respuesta" color="#5DA687" delay={2.8} up />}
    </div>
  )
}
