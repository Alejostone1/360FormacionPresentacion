import { Html } from '@react-three/drei'
import { AnimatePresence, motion } from 'motion/react'
import { MousePointerClick } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EASE, MaskText } from '../components/animations/Reveal'
import { CAST } from '../components/illustrations/Person'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { ROLES } from '../data/roles'
import { Avatar } from '../three/Avatar'
import { Folder3D } from '../three/Props3D'
import { CameraRig, Ground, Stage3D } from '../three/Stage3D'

const FLOW = ['Reporte', 'Clasificación', 'Asignación', 'Intervención', 'Seguimiento', 'Cierre o escalamiento']
/** Rol que lidera cada etapa (ilustrativo, según las funciones del apartado 4.1.1). */
const FLOW_ROLE = [4, 0, 0, 2, 1, 3]
const spot = (i: number): [number, number] => {
  const a = (-95 + (i * 190) / (ROLES.length - 1)) * (Math.PI / 180)
  return [Math.sin(a) * 3.4, -Math.cos(a) * 1.5 - 0.4]
}

/** 07 · Roles: seis personajes 3D alrededor del expediente; al elegir uno, da un paso al frente. */
export default function Slide07({ step }: SlideProps) {
  const [sel, setSel] = useState(0)
  const [f, setF] = useState(0)
  useEffect(() => {
    if (step < 1) return
    const t = setInterval(() => setF((s) => (s + 1) % FLOW.length), 2200)
    return () => clearInterval(t)
  }, [step])
  const active = step >= 1 ? FLOW_ROLE[f] : sel
  const r = ROLES[active]
  const folderAt = step >= 1 ? spot(FLOW_ROLE[f]) : [0, 0.4]

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-y-0 left-0 w-[1280px]">
        <Stage3D camera={[0, 6, 14]} fov={32}>
          <CameraRig pos={[spot(active)[0] * 0.25, 4.6, 11]} look={[spot(active)[0] * 0.2, 1.1, 0]} ease={0.035} />
          <Ground r={5.2} />
          <Folder3D position={[folderAt[0] * 0.92, step >= 1 ? 2.35 : 1.5, folderAt[1] + (step >= 1 ? 0.1 : 0)]} scale={step >= 1 ? 0.8 : 1.15} glow />
          {ROLES.map((role, i) => {
            const p = spot(i), on = active === i
            return (
              <group key={role.name}>
                <Avatar look={CAST[role.cast]} from={[p[0] * 2.5, 6]} to={on && step < 1 ? [p[0] * 0.55, 1.6] : p} face={0}
                  mode={on ? 'wave' : i % 2 ? 'talk' : 'idle'} selected={on} speed={2.2} onClick={() => { setSel(i) }} />
                <Html position={[on && step < 1 ? p[0] * 0.55 : p[0], 2.35, on && step < 1 ? 1.6 : p[1]]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
                  <span className={`whitespace-nowrap rounded-full px-4 py-1.5 font-display text-[18px] font-extrabold shadow-[0_10px_24px_-12px_rgba(21,50,79,.5)] transition-all ${on ? 'scale-110 bg-teal text-white' : 'bg-white/90 text-navy'}`}>{role.short}</span>
                </Html>
              </group>
            )
          })}
        </Stage3D>
      </div>

      <div className="pointer-events-none absolute left-[110px] top-[100px]">
        <SlideHeader id={7} label="Roles y flujo de atención" />
        <MaskText text="Un expediente, seis responsables" stagger={0.06} delay={0.3} highlight={[3, 4]} className="title-xl mt-5 text-[66px]" />
        <motion.p className="mt-3 flex items-center gap-2 font-grotesk text-[17px] uppercase tracking-[0.2em] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          <MousePointerClick size={18} className="text-teal" /> Toque un personaje
        </motion.p>
      </div>

      {/* Panel del rol */}
      <div className="absolute right-[90px] top-[170px] w-[560px]">
        <AnimatePresence mode="wait">
          <motion.div key={active} className="float-card relative px-10 py-9" initial={{ opacity: 0, x: 60, rotateY: -18 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -30, rotateY: 12 }} transition={{ duration: 0.5, ease: EASE }} style={{ transformPerspective: 1200 }}>
            <p className="font-grotesk text-[16px] font-bold uppercase tracking-[0.2em] text-teal">{step >= 1 ? `Etapa: ${FLOW[f]}` : `Rol ${active + 1} de 6`}</p>
            <h3 className="mt-2 font-display text-[44px] font-extrabold leading-[1.05] text-navy">{r.name}</h3>
            <ul className="mt-6 space-y-4">
              {r.items.map((it, k) => (
                <motion.li key={it} className="flex gap-4 text-[22px] leading-snug text-ink" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.09 }}>
                  <span className="mt-[9px] h-3 w-3 shrink-0 rounded-full bg-sage" />{it}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <p className="mt-6 px-2 text-[19px] leading-snug text-muted">Ningún caso queda bajo la gestión exclusiva de un único rol: el expediente surte actuaciones sucesivas y/o paralelas.</p>
      </div>

      <AnimatePresence>
        {step >= 1 && (
          <motion.div className="absolute bottom-[110px] left-[90px] w-[1740px]" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="flex items-center justify-between rounded-full bg-white/80 px-4 py-3 shadow-[0_24px_60px_-30px_rgba(21,50,79,.5)] backdrop-blur">
              {FLOW.map((t, i) => (
                <div key={t} className="flex items-center">
                  <motion.span className="rounded-full px-6 py-3 font-display text-[22px] font-extrabold"
                    animate={{ backgroundColor: i <= f ? '#2B7F7C' : 'rgba(255,255,255,0)', color: i <= f ? '#FFFFFF' : '#6B7C8F', scale: i === f ? 1.1 : 1 }} transition={{ duration: 0.4 }}>{t}</motion.span>
                  {i < FLOW.length - 1 && <span className="mx-2 text-[24px] text-sage-ink">→</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
