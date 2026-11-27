import { ContactShadows } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'

/** Modo de revisión (?snap): las transiciones 3D saltan al estado final. */
export const SNAP = typeof location !== "undefined" && location.search.includes("snap")

/** Lienzo 3D preparado para vivir dentro del escenario escalado (usa offsetSize). */
export function Stage3D({ children, camera = [0, 4, 9], fov = 35, className = '', shadowScale = 14 }:
  { children: ReactNode; camera?: [number, number, number]; fov?: number; className?: string; shadowScale?: number }) {
  return (
    <Canvas className={className} shadows dpr={[1, 2]} resize={{ offsetSize: true, scroll: false }}
      camera={{ position: camera, fov, near: 0.1, far: 100 }} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
      <hemisphereLight args={['#FFFFFF', '#E7DDCD', 1.1]} />
      <directionalLight position={[5, 9, 6]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
      <directionalLight position={[-6, 4, -4]} intensity={0.45} color="#DEE8F5" />
      <ContactShadows position={[0, 0.005, 0]} opacity={0.35} scale={shadowScale} blur={2.4} far={4} color="#15324F" />
      {children}
    </Canvas>
  )
}

/** Cámara que se desplaza suavemente hacia una posición y un punto de mira. */
export function CameraRig({ pos, look = [0, 1, 0], ease = 0.04 }: { pos: [number, number, number]; look?: [number, number, number]; ease?: number }) {
  const { camera } = useThree()
  const lk = useRef(new THREE.Vector3(...look))
  useFrame(() => {
    camera.position.lerp(new THREE.Vector3(...pos), SNAP ? 1 : ease)
    lk.current.lerp(new THREE.Vector3(...look), SNAP ? 1 : ease)
    camera.lookAt(lk.current)
  })
  return null
}

/** Suelo redondeado con borde suave. */
export function Ground({ r = 6, color = '#EFE7DA' }: { r?: number; color?: string }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[r, 64]} /><meshStandardMaterial color={color} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}><circleGeometry args={[r + 0.25, 64]} /><meshStandardMaterial color="#E2D6C3" roughness={1} /></mesh>
    </group>
  )
}
