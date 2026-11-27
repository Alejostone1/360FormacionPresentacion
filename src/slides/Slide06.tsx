import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, MousePointerClick } from 'lucide-react'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { MODULES } from '../data/modules'
import { Folder3D } from '../three/Props3D'
import { CameraRig, Ground, Stage3D } from '../three/Stage3D'

const COLORS = ['#2A5DA8', '#22706D', '#2F7357', '#8F560E', '#7C6BC4', '#A94A32']
const R = 3.3

/** Plataforma 3D: núcleo con el expediente y seis módulos-isla conectados por puentes de luz. */
function Platform({ sel, onSel }: { sel: number; onSel: (i: number) => void }) {
  const ring = useRef<THREE.Group>(null!)
  const rot = useRef(0)
  useFrame((_, dt) => {
    const target = -(sel / MODULES.length) * Math.PI * 2
    let diff = target - rot.current
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    rot.current += diff * Math.min(1, dt * 2.5)
    ring.current.rotation.y = rot.current
  })
  return (
    <group>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow><cylinderGeometry args={[1.25, 1.4, 0.5, 6]} /><meshStandardMaterial color="#FFFFFF" roughness={0.4} /></mesh>
      <mesh position={[0, 0.52, 0]}><cylinderGeometry args={[1.05, 1.05, 0.04, 6]} /><meshStandardMaterial color="#DEE8F5" /></mesh>
      <Folder3D position={[0, 1.55, 0]} scale={1.3} glow />
      <group ref={ring}>
        {MODULES.map((m, i) => {
          const a = (i / MODULES.length) * Math.PI * 2
          const x = Math.sin(a) * R, z = Math.cos(a) * R
          const on = sel === i
          return (
            <group key={m.name}>
              <mesh position={[x / 2, 0.08, z / 2]} rotation={[0, a, 0]}>
                <boxGeometry args={[0.12, 0.06, R - 2.2]} />
                <meshStandardMaterial color={COLORS[i]} emissive={COLORS[i]} emissiveIntensity={on ? 0.8 : 0.1} />
              </mesh>
              <Island x={x} z={z} color={COLORS[i]} on={on} onClick={() => onSel(i)} />
              <Html position={[x, on ? 1.5 : 1.6, z + (on ? 0.4 : 0)]} center zIndexRange={[20, 0]}>
                <button type="button" onClick={() => onSel(i)} className={`whitespace-nowrap rounded-full px-5 py-2 font-display text-[19px] font-extrabold shadow-[0_12px_28px_-12px_rgba(21,50,79,.55)] transition ${on ? 'scale-110 text-white' : 'bg-white/90 text-navy'}`} style={{ background: on ? COLORS[i] : undefined }}>
                  {m.n} · {m.name}
                </button>
              </Html>
            </group>
          )
        })}
      </group>
    </group>
  )
}

function Island({ x, z, color, on, onClick }: { x: number; z: number; color: string; on: boolean; onClick: () => void }) {
  const g = useRef<THREE.Group>(null!)
  useFrame(({ clock }, dt) => {
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, on ? 0.55 : 0.15, 0.08) + Math.sin(clock.elapsedTime * 1.5 + x) * 0.004
    if (on) g.current.rotation.y += dt * 0.8
  })
  return (
    <group ref={g} position={[x, 0.15, z]} onClick={(e) => { e.stopPropagation(); onClick() }}
      onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
      <RoundedBox args={[1.25, 0.32, 1.25]} radius={0.12} castShadow><meshStandardMaterial color={color} roughness={0.35} /></RoundedBox>
      <RoundedBox args={[0.8, 0.5, 0.8]} radius={0.12} position={[0, 0.35, 0]} castShadow><meshStandardMaterial color="#FFFFFF" roughness={0.3} /></RoundedBox>
      <mesh position={[0, 0.66, 0]}><sphereGeometry args={[0.16, 20, 20]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={on ? 0.6 : 0.15} /></mesh>
    </group>
  )
}

/** 06 · Alcance funcional en 3D: seleccione un módulo y la plataforma gira hacia él. */
export default function Slide06(_: SlideProps) {
  const [sel, setSel] = useState(0)
  const m = MODULES[sel]
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-y-0 left-0 w-[1220px]">
        <Stage3D camera={[0, 9, 16]} fov={34}>
          <CameraRig pos={[0, 8.2, 14.8]} look={[0, 1.3, 0.4]} />
          <Ground r={5.2} />
          <Platform sel={sel} onSel={setSel} />
        </Stage3D>
      </div>
      <div className="pointer-events-none absolute left-[110px] top-[100px]">
        <SlideHeader id={6} label="Alcance funcional" />
        <MaskText text="Seis módulos, una plataforma" stagger={0.06} delay={0.3} highlight={[3, 4]} className="title-xl mt-5 text-[70px]" />
        <motion.p className="mt-2 flex items-center gap-2 font-grotesk text-[17px] uppercase tracking-[0.2em] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}><MousePointerClick size={18} className="text-teal" /> Toque un módulo</motion.p>
      </div>

      <div className="absolute right-[90px] top-[150px] w-[620px]">
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="float-card relative overflow-hidden px-10 py-9" style={{ transformPerspective: 1200 }}
            initial={{ opacity: 0, x: 60, rotateY: -20 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -30, rotateY: 15 }} transition={{ duration: 0.5, ease: EASE }}>
            <motion.span className="absolute -right-12 -top-12 h-48 w-48 rounded-full" style={{ background: COLORS[sel] }} initial={{ scale: 0, opacity: 0.4 }} animate={{ scale: 1, opacity: 0.18 }} transition={{ duration: 0.8 }} />
            <p className="font-grotesk text-[18px] font-bold" style={{ color: COLORS[sel] }}>Módulo {m.n}</p>
            <h3 className="mt-1 font-display text-[42px] font-extrabold leading-[1.05] text-navy">{m.name}</h3>
            <p className="mt-3 text-[22px] leading-snug text-muted">{m.summary}</p>
            <ul className="mt-6 space-y-3.5">
              {m.items.map((it, k) => (
                <motion.li key={it} className="flex gap-3 text-[21px] leading-snug text-ink" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.08 }}>
                  <span className="mt-[9px] h-3 w-3 shrink-0 rounded-full" style={{ background: COLORS[sel] }} />{it}
                </motion.li>
              ))}
            </ul>
            {m.note && (
              <div className="mt-5 flex gap-3 rounded-[20px] bg-butter px-5 py-4 text-[17px] leading-snug text-ink">
                <AlertTriangle size={22} className="mt-0.5 shrink-0 text-amber-ink" /> {m.note}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
