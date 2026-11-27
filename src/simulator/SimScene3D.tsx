import { Html, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type Dispatch } from 'react'
import * as THREE from 'three'
import { CAST } from '../components/illustrations/Person'
import { ROLES } from '../data/roles'
import { Avatar } from '../three/Avatar'
import { Folder3D, Office3D } from '../three/Props3D'
import { CameraRig, Ground } from '../three/Stage3D'
import { ASSIGNABLE, DASH } from './data'
import type { Action, SimState } from './state'

/** Luz de alerta que palpita cuando el tiempo de respuesta se vence. */
function AlertLight({ on }: { on: boolean }) {
  const l = useRef<THREE.PointLight>(null!)
  useFrame(({ clock }) => { l.current.intensity = on ? 6 + Math.sin(clock.elapsedTime * 8) * 4 : 0 })
  return <pointLight ref={l} position={[0.8, 2.4, 1]} color="#E9A23B" distance={7} />
}

/** Barras 3D del panel de indicadores (casos por estado, datos ficticios). */
function Bars({ s }: { s: SimState }) {
  const data = DASH[s.period].estado
  const g = useRef<THREE.Group>(null!)
  useFrame(() => g.current.children.forEach((b, i) => {
    const h = data[i][1] / 6
    b.scale.y = THREE.MathUtils.lerp(b.scale.y, h, 0.08)
    b.position.y = b.scale.y / 2
  }))
  return (
    <group position={[-1.6, 0, -0.6]}>
      <group ref={g}>
        {data.map(([, , c], i) => (
          <mesh key={i} position={[i * 1.05, 0.5, 0]} scale={[1, 0.01, 1]} castShadow><boxGeometry args={[0.7, 1, 0.7]} /><meshStandardMaterial color={c} roughness={0.35} /></mesh>
        ))}
      </group>
      {data.map(([k, v], i) => (
        <Html key={k} position={[i * 1.05, v / 6 + 0.45, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-[14px] bg-white/90 px-3 py-1 text-center shadow-md">
            <p className="font-display text-[24px] font-extrabold leading-none text-navy">{v}</p>
            <p className="font-grotesk text-[13px] text-muted">{k}</p>
          </div>
        </Html>
      ))}
    </group>
  )
}

export function SimScene3D({ s, d }: { s: SimState; d: Dispatch<Action> }) {
  const sc = s.scenario
  /* ── Escenario 2: los seis roles ── */
  if (sc === 1) {
    return (
      <>
        <CameraRig pos={[0, 3.4, 12.5]} look={[0, -0.5, 0]} />
        <Ground r={5} />
        <Folder3D position={[0, 2.6, -0.4]} scale={0.9} glow key={s.events.length} />
        {ROLES.map((r, i) => {
          const a = (-80 + i * 32) * (Math.PI / 180)
          const p: [number, number] = [Math.sin(a) * 3.1, -Math.cos(a) * 1.2 + 0.4]
          const on = s.s2role === i
          const contributed = s.contributors.includes(r.short)
          return (
            <group key={r.name}>
              <Avatar look={CAST[r.cast]} from={[p[0] * 2, 5]} to={on ? [p[0] * 0.6, 1.9] : p} mode={on ? 'talk' : contributed ? 'wave' : 'idle'} selected={on} speed={2.4} onClick={() => d({ t: 's2role', v: i })} />
              <Html position={[on ? p[0] * 0.6 : p[0], 2.3, on ? 1.9 : p[1]]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
                <span className={`whitespace-nowrap rounded-full px-4 py-1.5 font-display text-[17px] font-extrabold shadow-md ${on ? 'bg-teal text-white' : contributed ? 'bg-mint text-teal' : 'bg-white/90 text-navy'}`}>{contributed ? '✓ ' : ''}{r.short}</span>
              </Html>
            </group>
          )
        })}
      </>
    )
  }
  /* ── Escenario 4: panel de indicadores ── */
  if (sc === 3) {
    return (
      <>
        <CameraRig pos={[0.6, 3.6, 11.5]} look={[0.6, -0.2, 0]} />
        <Ground r={5} />
        <Bars s={s} />
        <Avatar look={CAST.rector} to={[-3.2, 1.2]} face={0.5} mode="point" />
        <Avatar look={CAST.coordinadorConvivencia} to={[3.6, 1.3]} face={-0.5} mode="talk" />
      </>
    )
  }
  /* ── Escenarios 1 y 3: oficina de convivencia ── */
  const s1 = s.s1
  const teacherTo: [number, number] = sc === 0 ? (s1 === 0 ? [0.4, 1.2] : [0.2, 1.4]) : [-3.6, 0.6]
  const assigned = ASSIGNABLE.filter((a) => s.assigned.includes(a.name))
  const closed = s.status === 5
  return (
    <>
      <CameraRig pos={sc === 2 ? [0.4, 4, 10.2] : s1 >= 4 ? [-0.6, 4.2, 10.6] : [-1.6, 3.6, 9.4]} look={sc === 2 ? [-0.4, 1.1, -0.3] : [-1.6, 1.2, -0.3]} />
      <Office3D position={[0, 0, 0]} screen={s.alert ? '#F8EACB' : closed ? '#D8EDE3' : '#DEE8F5'} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[9, 6]} /><meshStandardMaterial color="#EFE7DA" /></mesh>
      <RoundedBox args={[1.1, 2.1, 0.08]} radius={0.05} position={[-3.1, 1.05, -1.9]}><meshStandardMaterial color="#2B7F7C" /></RoundedBox>
      <AlertLight on={s.alert && sc === 2} />
      <Avatar look={CAST.docente} from={[-3.2, -0.9]} to={teacherTo} face={0.9} mode={sc === 0 ? (s1 === 0 ? 'talk' : 'idle') : closed ? 'jump' : 'idle'} />
      <Avatar look={{ ...CAST.coordinadorConvivencia, mood: s.alert ? 'concern' : 'smile' }} to={[1.9, 0.5]} face={-0.9}
        mode={sc === 2 ? (s.alert ? 'think' : closed ? 'jump' : 'talk') : s1 >= 4 ? 'point' : s1 >= 1 ? 'talk' : 'idle'} />
      {(sc === 2 || s1 >= 1) && <Folder3D position={[1.1, 2.75, 0.8]} scale={0.8} color={closed ? '#5DA687' : s.alert ? '#E9A23B' : '#2B7F7C'} glow key={`f${s.events.length}`} />}
      {sc === 0 && assigned.map((a, i) => (
        <Avatar key={a.name} look={CAST[a.cast]} from={[5, 1.5]} to={[2.9 + i * 0.6, 1.6 + (i % 2) * 0.5]} face={-1.2} mode="wave" scale={0.95} />
      ))}
      {sc === 2 && <Avatar look={CAST.psicorientador} from={[4.5, 2]} to={[2.7, 1.1]} face={-1.1} mode={closed ? 'jump' : 'talk'} />}
      {sc === 2 && s.escalated && <Avatar look={CAST.rector} from={[-5, 2]} to={[-2.3, 1.4]} face={0.8} mode="point" />}
    </>
  )
}
