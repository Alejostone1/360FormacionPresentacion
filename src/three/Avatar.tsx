import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import type { PersonLook } from '../components/illustrations/Person'
import { SNAP } from './Stage3D'

export type AvatarMode = 'idle' | 'walk' | 'wave' | 'talk' | 'jump' | 'point' | 'think'

interface Props {
  look: PersonLook
  /** Posición objetivo en el suelo [x, z]; el personaje camina hasta allí. */
  to: [number, number]
  /** Posición inicial (si se omite, aparece en `to`). */
  from?: [number, number]
  face?: number
  mode?: AvatarMode
  scale?: number
  speed?: number
  selected?: boolean
  onClick?: () => void
  onHover?: (h: boolean) => void
}

const mat = (c: string, rough = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.02 })

/** Personaje 3D estilizado (tipo figura de juguete) construido con primitivas y animado por código. */
export function Avatar({ look, to, from, face = 0, mode = 'idle', scale = 1, speed = 1.2, selected = false, onClick, onHover }: Props) {
  const root = useRef<THREE.Group>(null!)
  const legL = useRef<THREE.Group>(null!), legR = useRef<THREE.Group>(null!)
  const armL = useRef<THREE.Group>(null!), armR = useRef<THREE.Group>(null!)
  const head = useRef<THREE.Group>(null!), body = useRef<THREE.Group>(null!)
  const eyes = useRef<THREE.Group>(null!), ring = useRef<THREE.Mesh>(null!)
  const pos = useRef(new THREE.Vector3(...(from ? [from[0], 0, from[1]] : [to[0], 0, to[1]]) as [number, number, number]))
  const [hover, setHover] = useState(false)
  const seed = useMemo(() => Math.random() * 10, [])
  const acc = Array.isArray(look.accessory) ? look.accessory : [look.accessory ?? 'none']
  const has = (a: string) => acc.includes(a as never)
  const m = useMemo(() => ({
    skin: mat(look.skin, 0.7), hair: mat(look.hairColor, 0.8), top: mat(look.top), bottom: mat(look.bottom),
    shoe: mat(look.shoes ?? '#2A2A33'), eye: mat('#1D2633', 0.3), cheek: mat('#F2A08A', 0.9), white: mat('#FFFFFF'), accent: mat('#E27D5F'),
    dark: mat('#15324F'), screen: mat('#DEE8F5', 0.3),
  }), [look])

  useFrame((st, dt) => {
    const t = st.clock.elapsedTime + seed
    const target = new THREE.Vector3(to[0], 0, to[1])
    const d = target.clone().sub(pos.current)
    const dist = d.length()
    const walking = dist > 0.03
    if (walking) {
      const step = SNAP ? dist : Math.min(dist, speed * dt)
      pos.current.add(d.normalize().multiplyScalar(step))
      const ang = Math.atan2(d.x, d.z)
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, ang, 0.18)
    } else {
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, face, 0.08)
    }
    const jump = mode === 'jump' ? Math.abs(Math.sin(t * 5)) * 0.35 : 0
    root.current.position.set(pos.current.x, jump + (walking ? Math.abs(Math.sin(t * 9)) * 0.05 : 0), pos.current.z)
    const sw = walking ? Math.sin(t * 9) * 0.65 : 0
    legL.current.rotation.x = sw; legR.current.rotation.x = -sw
    armL.current.rotation.x = -sw * 0.8; armR.current.rotation.x = sw * 0.8
    armL.current.rotation.z = 0.08; armR.current.rotation.z = -0.08
    if (!walking) {
      if (mode === 'wave') { armR.current.rotation.z = -2.6 + Math.sin(t * 8) * 0.35; armR.current.rotation.x = 0 }
      if (mode === 'point') { armR.current.rotation.x = -1.4; armR.current.rotation.z = -0.2 }
      if (mode === 'talk') { armR.current.rotation.x = -0.6 + Math.sin(t * 4) * 0.35; armL.current.rotation.x = -0.2 + Math.sin(t * 4 + 1) * 0.15 }
      if (mode === 'think') { armR.current.rotation.x = -2.2; armR.current.rotation.z = 0.5 }
      if (mode === 'jump') { armL.current.rotation.z = 2.4; armR.current.rotation.z = -2.4 }
    }
    body.current.scale.y = 1 + Math.sin(t * 2.2) * 0.015
    head.current.rotation.z = Math.sin(t * 0.9) * 0.06
    head.current.rotation.x = mode === 'talk' ? Math.sin(t * 7) * 0.08 : mode === 'think' ? -0.15 : 0
    eyes.current.scale.y = (t % 4.3) < 0.12 ? 0.1 : 1
    if (ring.current) {
      const on = selected || hover
      ring.current.scale.setScalar(THREE.MathUtils.lerp(ring.current.scale.x, on ? 1 : 0.001, 0.15))
      ring.current.rotation.z += dt
    }
  })

  const hairCap = (<mesh material={m.hair} position={[0, 0.22, -0.01]}><sphereGeometry args={[0.235, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} /></mesh>)
  const hair = {
    short: hairCap,
    side: (<>{hairCap}<mesh material={m.hair} position={[0.1, 0.36, 0.08]} rotation={[0.4, 0, -0.5]}><capsuleGeometry args={[0.07, 0.12, 4, 8]} /></mesh></>),
    long: (<>{hairCap}<mesh material={m.hair} position={[0, 0.06, -0.13]}><boxGeometry args={[0.44, 0.42, 0.12]} /></mesh></>),
    ponytail: (<>{hairCap}<mesh material={m.hair} position={[0, 0.16, -0.27]} rotation={[0.7, 0, 0]}><capsuleGeometry args={[0.07, 0.22, 4, 8]} /></mesh></>),
    bun: (<>{hairCap}<mesh material={m.hair} position={[0, 0.48, -0.06]}><sphereGeometry args={[0.11, 16, 16]} /></mesh></>),
    curly: (<group>{[[0, 0.42, 0], [0.14, 0.38, 0.05], [-0.14, 0.38, 0.05], [0.18, 0.3, -0.08], [-0.18, 0.3, -0.08], [0, 0.36, -0.15], [0.09, 0.42, -0.1], [-0.09, 0.42, -0.1]].map((p, i) => <mesh key={i} material={m.hair} position={p as [number, number, number]}><sphereGeometry args={[0.1, 12, 12]} /></mesh>)}</group>),
    bald: (<><mesh material={m.hair} position={[0.21, 0.2, 0]}><sphereGeometry args={[0.05, 8, 8]} /></mesh><mesh material={m.hair} position={[-0.21, 0.2, 0]}><sphereGeometry args={[0.05, 8, 8]} /></mesh></>),
  }[look.hair]

  return (
    <group ref={root} scale={scale}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick() } : undefined}
      onPointerOver={onClick ? (e) => { e.stopPropagation(); setHover(true); onHover?.(true); document.body.style.cursor = 'pointer' } : undefined}
      onPointerOut={onClick ? () => { setHover(false); onHover?.(false); document.body.style.cursor = '' } : undefined}>
      {/* Anillo de selección */}
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={0.001}>
        <ringGeometry args={[0.42, 0.5, 40, 1, 0, Math.PI * 1.7]} />
        <meshBasicMaterial color="#2B7F7C" transparent opacity={0.9} />
      </mesh>
      {/* Piernas */}
      {[[legL, -0.1], [legR, 0.1]].map(([ref, x], i) => (
        <group key={i} ref={ref as RefObject<THREE.Group>} position={[x as number, 0.82, 0]}>
          <mesh material={m.bottom} position={[0, -0.36, 0]} castShadow><capsuleGeometry args={[0.085, 0.52, 6, 12]} /></mesh>
          <mesh material={m.shoe} position={[0, -0.76, 0.05]} castShadow><boxGeometry args={[0.15, 0.09, 0.27]} /></mesh>
        </group>
      ))}
      <group ref={body}>
        <mesh material={m.bottom} position={[0, 0.86, 0]} castShadow><boxGeometry args={[0.38, 0.16, 0.24]} /></mesh>
        <mesh material={m.top} position={[0, 1.18, 0]} castShadow><capsuleGeometry args={[0.21, 0.36, 8, 16]} /></mesh>
        {has('backpack') && <mesh material={new THREE.MeshStandardMaterial({ color: new THREE.Color(look.top).multiplyScalar(0.7) })} position={[0, 1.16, -0.24]} castShadow><boxGeometry args={[0.34, 0.42, 0.16]} /></mesh>}
        {has('tie') && <mesh material={m.accent} position={[0, 1.2, 0.205]} rotation={[0.1, 0, 0]}><boxGeometry args={[0.06, 0.28, 0.02]} /></mesh>}
        {has('lanyard') && <mesh material={m.white} position={[0, 1.05, 0.215]}><boxGeometry args={[0.1, 0.13, 0.02]} /></mesh>}
        {has('heart') && <mesh material={m.accent} position={[0.1, 1.28, 0.2]}><sphereGeometry args={[0.035, 8, 8]} /></mesh>}
      </group>
      {/* Brazos */}
      {[[armL, -0.29], [armR, 0.29]].map(([ref, x], i) => (
        <group key={i} ref={ref as RefObject<THREE.Group>} position={[x as number, 1.42, 0]}>
          <mesh material={m.top} position={[0, -0.25, 0]} castShadow><capsuleGeometry args={[0.065, 0.36, 6, 10]} /></mesh>
          <mesh material={m.skin} position={[0, -0.52, 0]}><sphereGeometry args={[0.07, 12, 12]} /></mesh>
          {i === 1 && has('tablet') && <mesh material={m.dark} position={[0, -0.56, 0.1]} rotation={[-0.9, 0, 0]}><boxGeometry args={[0.24, 0.17, 0.02]} /></mesh>}
          {i === 1 && has('clipboard') && <mesh material={new THREE.MeshStandardMaterial({ color: '#C9A27A' })} position={[0, -0.58, 0.1]} rotation={[-0.4, 0, 0]}><boxGeometry args={[0.2, 0.26, 0.02]} /></mesh>}
        </group>
      ))}
      {/* Cabeza */}
      <group ref={head} position={[0, 1.55, 0]}>
        <mesh material={m.skin} position={[0, 0.02, 0]}><cylinderGeometry args={[0.07, 0.08, 0.12, 10]} /></mesh>
        <mesh material={m.skin} position={[0, 0.22, 0]} castShadow><sphereGeometry args={[0.22, 32, 32]} /></mesh>
        <mesh material={m.skin} position={[0.22, 0.2, 0]}><sphereGeometry args={[0.045, 10, 10]} /></mesh>
        <mesh material={m.skin} position={[-0.22, 0.2, 0]}><sphereGeometry args={[0.045, 10, 10]} /></mesh>
        {hair}
        <group ref={eyes} position={[0, 0.23, 0.2]}>
          <mesh material={m.eye} position={[-0.075, 0, 0]}><sphereGeometry args={[0.03, 12, 12]} /></mesh>
          <mesh material={m.eye} position={[0.075, 0, 0]}><sphereGeometry args={[0.03, 12, 12]} /></mesh>
        </group>
        <mesh material={m.cheek} position={[-0.12, 0.15, 0.17]} scale={[1, 0.6, 0.4]}><sphereGeometry args={[0.04, 10, 10]} /></mesh>
        <mesh material={m.cheek} position={[0.12, 0.15, 0.17]} scale={[1, 0.6, 0.4]}><sphereGeometry args={[0.04, 10, 10]} /></mesh>
        <mesh material={m.eye} position={[0, 0.13, 0.205]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.04, 0.009, 6, 12, Math.PI]} /></mesh>
        {has('glasses') && (<group position={[0, 0.23, 0.215]}>
          <mesh material={m.eye} position={[-0.075, 0, 0]}><torusGeometry args={[0.05, 0.008, 6, 16]} /></mesh>
          <mesh material={m.eye} position={[0.075, 0, 0]}><torusGeometry args={[0.05, 0.008, 6, 16]} /></mesh>
        </group>)}
      </group>
    </group>
  )
}
