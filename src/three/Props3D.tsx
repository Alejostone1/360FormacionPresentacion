import { Float, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

const C = { navy: '#15324F', blue: '#2A5DA8', roof: '#1F4C88', teal: '#2B7F7C', sage: '#5DA687', wall: '#FBFAF7', glass: '#CFE0EE', trunk: '#8A7360', amber: '#E9A23B', coral: '#E27D5F' }

/** Colegio 3D (identidad de la portada), construido con primitivas. */
export function School3D({ position = [0, 0, 0], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
  const flag = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => { flag.current.rotation.y = Math.sin(clock.elapsedTime * 2.2) * 0.35 })
  const win = (x: number, y: number, z: number, k: string) => <RoundedBox key={k} args={[0.34, 0.34, 0.05]} radius={0.03} position={[x, y, z]}><meshStandardMaterial color={C.glass} roughness={0.2} /></RoundedBox>
  return (
    <group position={position} scale={scale}>
      {/* Alas */}
      {[-1.55, 1.55].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <RoundedBox args={[1.5, 1.35, 1.1]} radius={0.06} position={[0, 0.675, 0]} castShadow receiveShadow><meshStandardMaterial color={C.wall} /></RoundedBox>
          <RoundedBox args={[1.62, 0.1, 1.22]} radius={0.03} position={[0, 1.39, 0]} castShadow><meshStandardMaterial color={C.navy} /></RoundedBox>
          {[-0.35, 0.35].flatMap((wx) => [0.45, 0.98].map((wy) => win(wx, wy, 0.56, `${x}${wx}${wy}`)))}
        </group>
      ))}
      {/* Cuerpo central */}
      <RoundedBox args={[1.6, 1.9, 1.3]} radius={0.06} position={[0, 0.95, 0.05]} castShadow receiveShadow><meshStandardMaterial color={C.wall} /></RoundedBox>
      {[-0.45, 0, 0.45].map((x) => win(x, 1.45, 0.71, `c${x}`))}
      <RoundedBox args={[0.5, 0.8, 0.06]} radius={0.12} position={[0, 0.4, 0.72]}><meshStandardMaterial color={C.teal} /></RoundedBox>
      <mesh position={[0, 2.25, 0.05]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.25, 0.8, 4]} /><meshStandardMaterial color={C.roof} /></mesh>
      <mesh position={[0, 2.12, 0.62]}><cylinderGeometry args={[0.17, 0.17, 0.05, 24]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <mesh position={[0, 2.12, 0.62]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 24]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <mesh position={[0, 2.95, 0.05]}><cylinderGeometry args={[0.02, 0.02, 0.7, 8]} /><meshStandardMaterial color={C.navy} /></mesh>
      <mesh ref={flag} position={[0.16, 3.18, 0.05]}><boxGeometry args={[0.3, 0.18, 0.01]} /><meshStandardMaterial color={C.teal} /></mesh>
      {/* Árboles */}
      {[[-2.9, 0.6, 0.4], [2.9, 0.5, 0.45], [-3.4, 0.4, 0.3]].map(([x, z, r], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.35, 0]} castShadow><cylinderGeometry args={[0.05, 0.07, 0.7, 8]} /><meshStandardMaterial color={C.trunk} /></mesh>
          <Float speed={2} floatIntensity={0.2} rotationIntensity={0.1}><mesh position={[0, 0.85, 0]} castShadow><sphereGeometry args={[r, 20, 20]} /><meshStandardMaterial color={C.sage} roughness={0.8} /></mesh></Float>
        </group>
      ))}
    </group>
  )
}

/** Expediente digital 3D: carpeta flotante con hojas. */
export function Folder3D({ position = [0, 0, 0], scale = 1, color = C.teal, glow = false }: { position?: [number, number, number]; scale?: number; color?: string; glow?: boolean }) {
  const g = useRef<THREE.Group>(null!)
  useFrame(({ clock }) => { g.current.rotation.y = Math.sin(clock.elapsedTime * 0.8) * 0.4; g.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.6) * 0.08 })
  return (
    <group ref={g} position={position} scale={scale}>
      <RoundedBox args={[0.9, 0.66, 0.06]} radius={0.04} position={[0, 0, -0.04]} castShadow><meshStandardMaterial color={color} /></RoundedBox>
      <RoundedBox args={[0.32, 0.12, 0.06]} radius={0.03} position={[-0.27, 0.36, -0.04]}><meshStandardMaterial color={color} /></RoundedBox>
      {[0, 1].map((k) => <mesh key={k} position={[0.02 * k, 0.08 + k * 0.03, 0.0 + k * 0.01]} rotation={[0, 0, -0.06 + k * 0.08]}><boxGeometry args={[0.72, 0.56, 0.01]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
      <RoundedBox args={[0.9, 0.48, 0.05]} radius={0.04} position={[0, -0.09, 0.05]} castShadow><meshStandardMaterial color={color} /></RoundedBox>
      {glow && <pointLight position={[0, 0, 0.6]} intensity={2} distance={2.5} color="#D8EDE3" />}
    </group>
  )
}

/** Oficina de convivencia en 3D. */
export function Office3D({ position = [0, 0, 0], screen = C.glass }: { position?: [number, number, number]; screen?: string }) {
  const bars = useRef<THREE.Group>(null!)
  useFrame(({ clock }) => bars.current.children.forEach((b, i) => { b.scale.y = 0.6 + Math.abs(Math.sin(clock.elapsedTime * 1.5 + i)) * 0.8 }))
  return (
    <group position={position}>
      {/* Pared y piso */}
      <RoundedBox args={[7.4, 3.4, 0.2]} radius={0.08} position={[0, 1.7, -2]} receiveShadow><meshStandardMaterial color="#F4F1EA" /></RoundedBox>
      <RoundedBox args={[1.5, 1.05, 0.06]} radius={0.06} position={[-1.9, 2.1, -1.88]}><meshStandardMaterial color="#DEE8F5" /></RoundedBox>
      <RoundedBox args={[1.6, 1.0, 0.06]} radius={0.06} position={[1.6, 2.1, -1.88]}><meshStandardMaterial color={C.teal} /></RoundedBox>
      {[0, 1, 2].map((k) => <mesh key={k} position={[1.35 + k * 0.0, 2.3 - k * 0.22, -1.84]}><boxGeometry args={[0.9 - k * 0.2, 0.06, 0.01]} /><meshStandardMaterial color="#D8EDE3" /></mesh>)}
      {/* Escritorio */}
      <RoundedBox args={[2.1, 0.1, 0.9]} radius={0.04} position={[1.2, 0.78, -0.9]} castShadow receiveShadow><meshStandardMaterial color={C.navy} /></RoundedBox>
      {[[0.25, -0.5], [2.15, -0.5], [0.25, -1.3], [2.15, -1.3]].map(([x, z], i) => <mesh key={i} position={[x, 0.38, z]} castShadow><boxGeometry args={[0.07, 0.76, 0.07]} /><meshStandardMaterial color="#2A3F56" /></mesh>)}
      <RoundedBox args={[1.0, 0.62, 0.06]} radius={0.04} position={[1.2, 1.25, -1.1]} castShadow><meshStandardMaterial color={C.navy} /></RoundedBox>
      <mesh position={[1.2, 1.25, -1.065]}><planeGeometry args={[0.88, 0.5]} /><meshStandardMaterial color={screen} emissive={screen} emissiveIntensity={0.25} /></mesh>
      <group ref={bars} position={[0.92, 1.06, -1.06]}>{[0, 1, 2, 3, 4].map((k) => <mesh key={k} position={[k * 0.14, 0.1, 0]} scale={[1, 1, 1]}><boxGeometry args={[0.08, 0.2, 0.01]} /><meshStandardMaterial color={[C.teal, C.sage, C.blue, C.amber, C.teal][k]} /></mesh>)}</group>
      <mesh position={[1.2, 0.88, -1.1]}><boxGeometry args={[0.1, 0.18, 0.05]} /><meshStandardMaterial color={C.navy} /></mesh>
      {/* Planta */}
      <group position={[-3, 0, -1.3]}>
        <mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.22, 0.17, 0.5, 16]} /><meshStandardMaterial color={C.coral} /></mesh>
        <Float speed={1.5} floatIntensity={0.15}><mesh position={[0, 0.78, 0]} castShadow><sphereGeometry args={[0.36, 16, 16]} /><meshStandardMaterial color={C.sage} roughness={0.8} /></mesh></Float>
      </group>
    </group>
  )
}

/** Ficha flotante con color (para módulos, etapas, etc.). */
export function Token({ position, color, size = 0.6, active = false, onClick }: { position: [number, number, number]; color: string; size?: number; active?: boolean; onClick?: () => void }) {
  const g = useRef<THREE.Group>(null!)
  useFrame(({ clock }, dt) => {
    const k = active ? 1.25 : 1
    g.current.scale.lerp(new THREE.Vector3(k, k, k), 0.12)
    g.current.position.y = position[1] + (active ? 0.35 : 0) + Math.sin(clock.elapsedTime * 1.4 + position[0]) * 0.06
    g.current.rotation.y += dt * (active ? 1.2 : 0.3)
  })
  return (
    <group ref={g} position={position} onClick={onClick ? (e) => { e.stopPropagation(); onClick() } : undefined}
      onPointerOver={onClick ? () => { document.body.style.cursor = 'pointer' } : undefined} onPointerOut={onClick ? () => { document.body.style.cursor = '' } : undefined}>
      <RoundedBox args={[size, size * 0.32, size]} radius={size * 0.12} castShadow><meshStandardMaterial color={color} roughness={0.35} /></RoundedBox>
      <RoundedBox args={[size * 0.62, size * 0.12, size * 0.62]} radius={size * 0.05} position={[0, size * 0.2, 0]}><meshStandardMaterial color="#FFFFFF" roughness={0.3} /></RoundedBox>
    </group>
  )
}

export const COLORS3D = C
