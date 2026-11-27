import { useEffect, useState } from 'react'
import { CAST } from '../../components/illustrations/Person'
import { Avatar, type AvatarMode } from '../Avatar'
import { School3D } from '../Props3D'
import { CameraRig, Ground, Stage3D } from '../Stage3D'

type Who = keyof typeof CAST

/**
 * Colegio 3D con personajes que llegan caminando.
 * - cover: estudiantes entran al colegio y el docente saluda (portada).
 * - gather: toda la comunidad se reúne frente al colegio y celebra (cierre).
 */
export default function SchoolScene({ variant }: { variant: 'cover' | 'gather' }) {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 3800)
    const t2 = setTimeout(() => setPhase(2), 7000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const people: { who: Who; from: [number, number]; to: [number, number]; mode: AvatarMode; scale?: number }[] = variant === 'cover'
    ? [
        { who: 'estudianteA', from: [-6, 2.4], to: phase >= 1 ? [-0.5, 0.95] : [-1.4, 1.9], mode: 'idle', scale: 0.8 },
        { who: 'estudianteB', from: [-7, 3.1], to: phase >= 1 ? [0.4, 1.0] : [-0.5, 2.3], mode: 'talk', scale: 0.82 },
        { who: 'estudianteC', from: [6.5, 2.8], to: [1.5, 2.1], mode: phase >= 1 ? 'wave' : 'idle', scale: 0.8 },
        { who: 'docente', from: [7, 1.8], to: [2.4, 1.6], mode: 'wave' },
        { who: 'estudianteD', from: [-7.5, 1.6], to: [-2.4, 1.7], mode: 'talk', scale: 0.8 },
      ]
    : [
        { who: 'estudianteA', from: [-7, 2], to: [-2.6, 1.9], mode: phase >= 2 ? 'jump' : 'idle', scale: 0.82 },
        { who: 'docente', from: [-7.5, 3], to: [-1.8, 2.4], mode: phase >= 2 ? 'wave' : 'idle' },
        { who: 'coordinadorConvivencia', from: [-8, 1.5], to: [-1.0, 2.7], mode: phase >= 2 ? 'wave' : 'talk' },
        { who: 'estudianteB', from: [-6.5, 3.5], to: [-0.3, 2.9], mode: phase >= 2 ? 'jump' : 'idle', scale: 0.82 },
        { who: 'psicorientador', from: [7, 3], to: [0.5, 2.9], mode: phase >= 2 ? 'wave' : 'talk' },
        { who: 'estudianteC', from: [7.5, 2], to: [1.2, 2.7], mode: phase >= 2 ? 'jump' : 'idle', scale: 0.82 },
        { who: 'rector', from: [8, 1.5], to: [2.0, 2.4], mode: phase >= 2 ? 'wave' : 'idle' },
        { who: 'estudianteD', from: [6.5, 3.6], to: [2.7, 1.9], mode: phase >= 2 ? 'jump' : 'idle', scale: 0.82 },
      ]

  return (
    <Stage3D camera={[0, 5, 13]} fov={30} shadowScale={12}>
      <CameraRig pos={variant === 'cover' ? [0.4, 4.2, 10.8] : phase >= 2 ? [0, 6.2, 11.5] : [0, 6.8, 13]} look={variant === 'cover' ? [0, 1.1, 0.4] : [0, 0.9, 0.2]} ease={0.02} />
      <Ground r={4.6} />
      <School3D position={[0, 0, -1.2]} scale={0.95} />
      {people.map((p, i) => <Avatar key={i} look={CAST[p.who]} from={p.from} to={p.to} face={0} mode={p.mode} scale={p.scale ?? 0.95} speed={1.6} />)}
    </Stage3D>
  )
}
