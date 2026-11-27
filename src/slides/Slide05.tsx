import { Html } from '@react-three/drei'
import { AnimatePresence, motion } from 'motion/react'
import { CAST } from '../components/illustrations/Person'
import { EASE, MaskText } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'
import { Avatar } from '../three/Avatar'
import { Token } from '../three/Props3D'
import { CameraRig, Ground, Stage3D } from '../three/Stage3D'

const OBJ = [
  { verb: 'Definir', m: 'Mes 1', c: '#2A5DA8', t: 'los requerimientos funcionales y no funcionales del sistema de información web, mediante el levantamiento de información con los actores institucionales.' },
  { verb: 'Diseñar', m: 'Mes 2', c: '#22706D', t: 'la arquitectura del sistema, sus componentes y las interfaces de usuario, definiendo el modelo de base de datos y los flujos de interacción entre los distintos roles institucionales.' },
  { verb: 'Codificar', m: 'Meses 3–4', c: '#2F7357', t: 'los módulos del sistema con base en los requerimientos definidos, incluyendo la gestión de casos, la aplicación de los protocolos institucionales y la generación de reportes e indicadores.' },
  { verb: 'Realizar', m: 'Mes 5', c: '#8F560E', t: 'un proceso de testing que incluya pruebas de sistema y de aceptación, verificando el funcionamiento de cada módulo y la información registrada.' },
  { verb: 'Documentar', m: 'Mes 6', c: '#A94A32', t: 'el sistema desarrollado mediante manuales técnicos y de usuarios dirigidos a los actores institucionales encargados de la gestión de los casos.' },
]
/** Estaciones del camino (x, z) en zigzag. */
const ST: [number, number][] = [[-4.4, 1.2], [-2.2, -0.6], [0, 1.0], [2.2, -0.6], [4.4, 1.2]]

function Path() {
  return (
    <group>
      {ST.slice(0, -1).map(([x, z], i) => {
        const [x2, z2] = ST[i + 1]
        const len = Math.hypot(x2 - x, z2 - z), ang = Math.atan2(x2 - x, z2 - z)
        return (
          <mesh key={i} position={[(x + x2) / 2, 0.02, (z + z2) / 2]} rotation={[-Math.PI / 2, 0, ang]} receiveShadow>
            <planeGeometry args={[0.7, len]} /><meshStandardMaterial color="#D9CBB4" />
          </mesh>
        )
      })}
    </group>
  )
}

/** 05 · Objetivos: el general como protagonista; los específicos como un recorrido 3D que un personaje transita. */
export default function Slide05({ step, setStep }: SlideProps) {
  const cur = Math.max(0, step - 1)
  const at = step === 0 ? [-5.8, 2.9] as [number, number] : [ST[cur][0] - 0.75, ST[cur][1] + 0.6] as [number, number]
  return (
    <div className="relative h-full w-full">
      <motion.div className="absolute inset-x-0 bottom-0" animate={{ top: step === 0 ? 470 : 300 }} transition={{ duration: 1.2, ease: EASE }}>
        <Stage3D camera={[0, 7, 13]} fov={34}>
          <CameraRig pos={step === 0 ? [0, 6.5, 12] : [ST[cur][0] * 0.55, 4.6, 9.2]} look={step === 0 ? [0, 0.6, 0] : [ST[cur][0] * 0.6, 0.9, 0.2]} ease={0.03} />
          <Ground r={7} />
          <Path />
          {OBJ.map((o, i) => (
            <group key={o.verb}>
              <Token position={[ST[i][0], 0.35, ST[i][1]]} color={step >= i + 1 ? o.c : '#C9D2DC'} size={1.25} active={step === i + 1} onClick={() => setStep(i + 1)} />
              <Html position={[ST[i][0], 2.0, ST[i][1]]} center zIndexRange={[20, 0]}>
                <button type="button" onClick={() => setStep(i + 1)} className={`whitespace-nowrap rounded-[20px] px-5 py-2 text-center shadow-[0_12px_30px_-14px_rgba(21,50,79,.6)] transition ${step === i + 1 ? 'scale-110 text-white' : 'bg-white/90 text-navy'}`}
                  style={{ background: step === i + 1 ? o.c : undefined }}>
                  <span className="block font-display text-[24px] font-extrabold leading-none">{o.verb}</span>
                  <span className="block font-grotesk text-[14px] opacity-80">{o.m}</span>
                </button>
              </Html>
            </group>
          ))}
          <Avatar look={CAST.estudianteB} to={at} from={[-7, 3]} face={0.4} mode={step >= 1 ? 'wave' : 'idle'} speed={2.4} scale={0.95} />
        </Stage3D>
      </motion.div>

      <div className="pointer-events-none absolute left-[110px] top-[100px]"><SlideHeader id={5} label="Objetivos" /></div>
      <motion.div className="pointer-events-none absolute left-[110px] top-[160px] w-[1700px] origin-top-left" animate={{ scale: step === 0 ? 1 : 0.52 }} transition={{ duration: 1, ease: EASE }}>
        <p className="eyebrow !text-[18px]">Objetivo general</p>
        <h2 className="title-xl mt-3 text-[82px] leading-[1.04]">
          <motion.span className="relative inline-block" initial={{ opacity: 0, y: 40, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.4, duration: 0.9, ease: EASE }}>
            <span className="relative z-10 grad-text">Desarrollar</span>
            <motion.span className="absolute -bottom-1 left-0 h-6 w-full origin-left rounded-full bg-mint" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: 0.8, ease: EASE }} />
          </motion.span>{' '}
          <MaskText as="span" delay={0.8} stagger={0.03} text="un sistema de información web para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas." />
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {step >= 1 && (
          <motion.div key={cur} className="float-card absolute right-[90px] top-[150px] w-[720px] px-10 py-8"
            initial={{ opacity: 0, x: 80, rotate: 3 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -40, rotate: -2 }} transition={{ duration: 0.55, ease: EASE }}>
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-full font-display text-[34px] font-extrabold text-white" style={{ background: OBJ[cur].c }}>{cur + 1}</span>
              <span className="font-grotesk text-[17px] font-bold uppercase tracking-[0.2em] text-muted">Objetivo específico · {OBJ[cur].m}</span>
            </div>
            <p className="mt-5 text-[27px] leading-[1.45] text-ink"><b className="font-display font-extrabold" style={{ color: OBJ[cur].c }}>{OBJ[cur].verb}</b> {OBJ[cur].t}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
