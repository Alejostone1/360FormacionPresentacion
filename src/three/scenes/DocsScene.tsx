import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { CAST } from '../../components/illustrations/Person'
import { ROLES } from '../../data/roles'
import { Avatar } from '../Avatar'
import { Folder3D } from '../Props3D'
import { CameraRig, Ground, SNAP, Stage3D } from '../Stage3D'

export const CATS3D = [
  { n: 4, color: '#8FA0B3', label: 'Descartados' },
  { n: 6, color: '#2A5DA8', label: 'Aportan parcialmente' },
  { n: 10, color: '#22706D', label: 'Corpus central' },
]
const STACK_X = [-3.2, 0, 3.2]

/** Un documento (estudio) que viaja entre estados de la escena. */
function Doc({ i, cat, k, step, sel }: { i: number; cat: number; k: number; step: number; sel: number }) {
  const g = useRef<THREE.Group>(null!)
  const target = useMemo(() => new THREE.Vector3(), [])
  const euler = useMemo(() => new THREE.Euler(), [])
  const q = useMemo(() => new THREE.Quaternion(), [])
  const start = useMemo<[number, number, number]>(() => [(Math.random() - 0.5) * 12, 6, -3], [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (step === 0) {
      const a = (i / 20) * Math.PI * 2 + t * 0.25
      target.set(Math.sin(a) * 3.3, 1.7 + Math.sin(a * 2 + t) * 0.25, Math.cos(a) * 1.8)
      euler.set(0, a, Math.sin(t + i) * 0.1)
    } else if (step === 3) {
      const a = (i / 20) * Math.PI * 2 + t * 0.8
      target.set(Math.sin(a) * 0.6, 2.6 + (i % 5) * 0.05, Math.cos(a) * 0.6)
      euler.set(0, a, 0)
    } else {
      const focus = step === 2 && cat === 2
      const x = STACK_X[cat] + (focus ? (k - 4.5) * 0.55 : 0)
      const y = focus ? 1.9 + Math.sin(t * 2 + k) * 0.08 : 0.35 + k * 0.1
      const z = focus ? 1.6 - Math.abs(k - 4.5) * 0.12 : 0
      target.set(x, y + (sel === cat && step === 1 ? 0.25 : 0), z)
      euler.set(focus ? 0 : -Math.PI / 2, focus ? (k - 4.5) * -0.08 : (k % 2 ? 0.15 : -0.1), 0)
    }
    g.current.position.lerp(target, SNAP ? 1 : 0.06)
    q.setFromEuler(euler)
    g.current.quaternion.slerp(q, SNAP ? 1 : 0.08)
    const vis = step === 3 ? 0.4 : step === 2 && cat !== 2 ? 0.75 : 1
    g.current.scale.lerp(new THREE.Vector3(vis, vis, vis), 0.08)
  })
  const color = CATS3D[cat].color
  return (
    <group ref={g} position={start}>
      <RoundedBox args={[0.5, 0.66, 0.03]} radius={0.02} castShadow><meshStandardMaterial color="#FFFFFF" roughness={0.4} /></RoundedBox>
      <mesh position={[0, 0.24, 0.02]}><boxGeometry args={[0.38, 0.07, 0.005]} /><meshStandardMaterial color={step >= 1 ? color : '#C9D2DC'} /></mesh>
      {[0.08, -0.04, -0.16].map((y, j) => <mesh key={j} position={[-0.04 + (j === 2 ? -0.05 : 0), y, 0.02]}><boxGeometry args={[j === 2 ? 0.24 : 0.36, 0.035, 0.005]} /><meshStandardMaterial color="#E7DDCD" /></mesh>)}
    </group>
  )
}

/** Haz de luz que "escanea" los documentos durante la revisión. */
function Scanner({ on }: { on: boolean }) {
  const m = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    m.current.rotation.y = clock.elapsedTime * 1.2
    const mat = m.current.material as THREE.MeshBasicMaterial
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, on ? 0.22 : 0, 0.08)
  })
  return (
    <mesh ref={m} position={[0, 1.7, 0]}>
      <cylinderGeometry args={[3.6, 3.6, 0.04, 48, 1, true, 0, 0.5]} />
      <meshBasicMaterial color="#38D9F5" transparent opacity={0} side={THREE.DoubleSide} />
    </mesh>
  )
}

export default function DocsScene({ step, sel, onSel }: { step: number; sel: number; onSel: (i: number) => void }) {
  const docs = useMemo(() => CATS3D.flatMap((c, ci) => Array.from({ length: c.n }, (_, k) => ({ cat: ci, k }))), [])
  const cam: [number, number, number] = step === 0 ? [0, 3.6, 11.5] : step === 1 ? [0, 6.2, 14] : step === 2 ? [2.2, 4.6, 11.5] : [0, 5.2, 13]
  const look: [number, number, number] = step === 0 ? [0, 1.6, 0] : step === 2 ? [2.6, 1.5, 0.6] : [0, 0.9, 0]
  return (
    <Stage3D camera={[0, 6, 15]} fov={34} shadowScale={14}>
      <CameraRig pos={cam} look={look} ease={0.03} />
      <Ground r={4.4} />
      <Scanner on={step === 0} />
      {docs.map((d, i) => <Doc key={i} i={i} cat={d.cat} k={d.k} step={step} sel={sel} />)}
      {(step === 1 || step === 2) && CATS3D.map((c, i) => (
        <group key={c.label}>
          <mesh position={[STACK_X[i], 0.06, 0]} receiveShadow onClick={(e) => { e.stopPropagation(); onSel(i) }}
            onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
            <cylinderGeometry args={[0.75, 0.85, 0.12, 40]} /><meshStandardMaterial color={c.color} roughness={0.4} />
          </mesh>
          {step === 1 && (
            <Html position={[STACK_X[i], 0.35 + c.n * 0.1 + 0.7, 0]} center zIndexRange={[20, 0]}>
              <button type="button" onClick={() => onSel(i)} className={`whitespace-nowrap rounded-[20px] px-5 py-2 text-center shadow-[0_14px_30px_-14px_rgba(21,50,79,.6)] transition ${sel === i ? 'scale-110 bg-navy text-white' : 'bg-white text-navy'}`}>
                <span className="block font-display text-[38px] font-extrabold leading-none">{c.n}</span>
                <span className="block font-display text-[17px] font-bold">{c.label}</span>
              </button>
            </Html>
          )}
        </group>
      ))}
      {step === 3 && (
        <>
          <mesh position={[0, 0.12, 0]} receiveShadow><cylinderGeometry args={[1.1, 1.25, 0.24, 6]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <Folder3D position={[0, 1.4, 0]} scale={1.2} glow />
          {ROLES.map((r, i) => {
            const a = (i / ROLES.length) * Math.PI * 2 + Math.PI / 6
            return <Avatar key={r.name} look={CAST[r.cast]} from={[Math.sin(a) * 7, Math.cos(a) * 7]} to={[Math.sin(a) * 2.6, Math.cos(a) * 2.6]} face={a + Math.PI} mode={i % 2 ? 'wave' : 'talk'} speed={2.6} scale={0.9} />
          })}
        </>
      )}
    </Stage3D>
  )
}
