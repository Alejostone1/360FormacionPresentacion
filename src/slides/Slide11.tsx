import { motion } from 'motion/react'
import { Database, Monitor, Server } from 'lucide-react'
import { useState } from 'react'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const LAYERS = [
  {
    k: 'Frontend', tech: 'React', role: 'Capa de presentación', Icon: Monitor,
    pts: ['Interfaces interactivas con componentes reutilizables y DOM Virtual', 'Dashboards adaptados a los permisos de cada uno de los seis roles', 'Formularios de registro y escalamiento de casos', 'Filtros en tiempo real y visualización de indicadores'],
  },
  {
    k: 'Backend', tech: 'Python', role: 'Lógica de negocio · API REST', Icon: Server,
    pts: ['API REST que comunica las vistas de React con la base de datos', 'Autenticación segura y control de acceso basado en roles', 'Clasificación normativa automática (Ley 1620 de 2013, Decreto 1421 de 2017)', 'Motor de alertas por vencimiento y generación de informes PDF y Excel'],
  },
  {
    k: 'Base de datos', tech: 'MySQL', role: 'Persistencia relacional centralizada', Icon: Database,
    pts: ['Repositorio único centralizado (RDBMS · SQL · propiedades ACID)', 'Usuarios, roles y expedientes digitales', 'Historial cronológico de actuaciones, PIAR y anexos probatorios', 'Registros de auditoría con integridad referencial'],
  },
]
const LX = [96, 706, 1316]
const W = 508

function MockUI() {
  return (
    <div className="mt-6 h-[150px] border border-white/10 bg-night/70 p-3">
      <div className="mb-2 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-steel/40" />)}</div>
      <div className="flex h-[110px] gap-3">
        <div className="w-[70px] space-y-2">{[0, 1, 2, 3].map((i) => <div key={i} className={`h-2.5 ${i === 1 ? 'bg-cyan/70' : 'bg-steel/25'}`} />)}</div>
        <div className="flex flex-1 items-end gap-2">
          {[40, 65, 35, 80, 55, 90, 60].map((h, i) => (
            <motion.div key={i} className="flex-1 bg-gradient-to-t from-electric to-cyan" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1.6 + i * 0.08, duration: 0.8, ease: EASE }} />
          ))}
        </div>
      </div>
    </div>
  )
}
function MockAPI() {
  const lines = ['autenticación · control de roles', 'clasificación normativa', 'alertas por vencimiento', 'informes PDF · Excel']
  return (
    <div className="mt-6 h-[150px] border border-white/10 bg-night/70 p-4 font-grotesk text-[15px] leading-[1.8]">
      {lines.map((l, i) => (
        <motion.p key={l} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8 + i * 0.15 }}>
          <span className="text-cyan">›</span> <span className="text-frost/80">{l}</span>
        </motion.p>
      ))}
    </div>
  )
}
function MockDB() {
  const t = ['usuarios', 'roles', 'expedientes', 'actuaciones', 'PIAR', 'anexos', 'auditoría']
  return (
    <div className="mt-6 grid h-[150px] grid-cols-4 gap-2 border border-white/10 bg-night/70 p-3">
      {t.map((n, i) => (
        <motion.div key={n} className="flex flex-col justify-between border border-electric/40 px-2 py-1.5" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2 + i * 0.08 }}>
          <span className="font-grotesk text-[13px] text-cyan">{n}</span>
          <span className="h-1 w-3/4 bg-steel/30" />
        </motion.div>
      ))}
    </div>
  )
}
const MOCKS = [MockUI, MockAPI, MockDB]

/** 11 · Marco teórico: arquitectura cliente-servidor y tecnologías */
export default function Slide11() {
  const [sel, setSel] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full">
      <SlideHeader id={11} />
      <div className="absolute left-[96px] top-[150px] flex w-[1728px] items-end justify-between">
        <div>
          <p className="eyebrow mb-3">Marco teórico · Conceptos y herramientas tecnológicas</p>
          <MaskText text="Arquitectura cliente-servidor" className="font-display text-[54px] font-semibold tracking-[-0.02em]" />
        </div>
        <Rise delay={0.6} className="max-w-[640px] pb-2 text-right font-manrope text-[19px] leading-snug text-frost/70">
          Arquitectura desacoplada en tres capas que interactúan mediante servicios web y protocolos estandarizados (HTTP/HTTPS y APIs REST).
        </Rise>
      </div>

      {/* Conexiones con paquetes de datos viajando */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {[0, 1].map((i) => {
          const x1 = LX[i] + W, x2 = LX[i + 1], y = 420
          return (
            <g key={i}>
              <motion.line x1={x1} y1={y} x2={x2} y2={y} stroke="#38D9F5" strokeOpacity=".5" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2 + i * 0.3, duration: 0.8 }} />
              {[0, 1, 2].map((k) => (
                <motion.rect key={k} width="12" height="6" y={y - 9} fill="#38D9F5"
                  initial={{ x: x1, opacity: 0 }} animate={{ x: [x1, x2 - 12], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: 2 + k * 0.47 + i * 0.2, ease: 'linear' }} />
              ))}
              {[0, 1, 2].map((k) => (
                <motion.rect key={'b' + k} width="12" height="6" y={y + 3} fill="#2878F0"
                  initial={{ x: x2 - 12, opacity: 0 }} animate={{ x: [x2 - 12, x1], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: 2.2 + k * 0.47 + i * 0.2, ease: 'linear' }} />
              ))}
              <text x={(x1 + x2) / 2} y={y - 22} textAnchor="middle" fill="#8FA3B8" fontSize="13" fontFamily="Space Grotesk Variable" letterSpacing="2">{i === 0 ? 'HTTP/HTTPS' : 'SQL'}</text>
            </g>
          )
        })}
      </svg>

      {LAYERS.map((l, i) => {
        const Mock = MOCKS[i]
        const on = sel === i
        return (
          <motion.div key={l.k} role="button" tabIndex={0} onMouseEnter={() => setSel(i)} onMouseLeave={() => setSel(null)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}
            className={`glass absolute top-[300px] p-8 transition-shadow ${on ? 'shadow-[0_0_60px_rgba(56,217,245,.25)]' : ''}`}
            style={{ left: LX[i], width: W, borderColor: on ? 'rgba(56,217,245,.6)' : undefined }}
            initial={{ opacity: 0, y: 60, rotateX: 18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.7 + i * 0.25, duration: 1, ease: EASE }}>
            <div className="flex items-center justify-between">
              <p className="font-grotesk text-[14px] uppercase tracking-[0.3em] text-steel">0{i + 1} · {l.k}</p>
              <l.Icon size={26} strokeWidth={1.5} className="text-cyan" />
            </div>
            <p className="mt-3 font-display text-[64px] font-semibold leading-none tracking-[-0.03em]">{l.tech}</p>
            <p className="mt-2 font-manrope text-[18px] text-cyan">{l.role}</p>
            <Mock />
            <ul className="mt-6 space-y-2.5">
              {l.pts.map((p) => <li key={p} className="flex gap-3 font-manrope text-[17px] leading-snug text-frost/85"><span className="mt-[9px] h-[5px] w-[5px] shrink-0 rotate-45 bg-cyan" />{p}</li>)}
            </ul>
          </motion.div>
        )
      })}
    </div>
  )
}
