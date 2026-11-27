import type { CSSProperties } from 'react'

export type Hair = 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'ponytail' | 'side'
export type Accessory = 'none' | 'glasses' | 'lanyard' | 'backpack' | 'clipboard' | 'tablet' | 'tie' | 'heart'
export type Pose = 'stand' | 'walk' | 'wave' | 'talk' | 'point'

export interface PersonLook {
  skin: string
  hair: Hair
  hairColor: string
  top: string
  bottom: string
  shoes?: string
  accessory?: Accessory | Accessory[]
  mood?: 'smile' | 'neutral' | 'concern'
}

/** Elenco coherente de personajes de la experiencia (ilustración vectorial plana). */
export const CAST: Record<string, PersonLook> = {
  estudianteA: { skin: '#E9B990', hair: 'ponytail', hairColor: '#4A2E22', top: '#E9A23B', bottom: '#2A5DA8', accessory: 'backpack' },
  estudianteB: { skin: '#B97E58', hair: 'curly', hairColor: '#2B1D18', top: '#5DA687', bottom: '#15324F', accessory: 'backpack' },
  estudianteC: { skin: '#F1CBA8', hair: 'short', hairColor: '#7A4B2C', top: '#E27D5F', bottom: '#3C4E66', accessory: 'backpack' },
  estudianteD: { skin: '#8C5A3C', hair: 'bun', hairColor: '#1F1512', top: '#2A5DA8', bottom: '#6B7C8F', accessory: 'backpack' },
  docente: { skin: '#E3AE86', hair: 'side', hairColor: '#3B2A22', top: '#2B7F7C', bottom: '#15324F', accessory: ['glasses', 'clipboard'] },
  coordinadorConvivencia: { skin: '#C98E66', hair: 'short', hairColor: '#2A1E19', top: '#15324F', bottom: '#2A3F56', accessory: ['lanyard', 'tablet'] },
  coordinadorAcademico: { skin: '#EDC09B', hair: 'long', hairColor: '#6B3E26', top: '#2A5DA8', bottom: '#15324F', accessory: ['glasses', 'lanyard'] },
  psicorientador: { skin: '#A86F4D', hair: 'bun', hairColor: '#24170F', top: '#5DA687', bottom: '#2A3F56', accessory: ['heart', 'lanyard'] },
  rector: { skin: '#D9A07A', hair: 'bald', hairColor: '#5A4032', top: '#2A3F56', bottom: '#15324F', accessory: ['tie', 'glasses'] },
  directorGrupo: { skin: '#F0C7A2', hair: 'curly', hairColor: '#8A5A36', top: '#E9A23B', bottom: '#2A3F56', accessory: 'clipboard' },
  docenteApoyo: { skin: '#B9805D', hair: 'long', hairColor: '#1E1410', top: '#B49BD8', bottom: '#2A3F56', accessory: ['lanyard', 'tablet'] },
}

const darken = (hex: string, f = 0.82) => {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f)
  return `rgb(${r},${g},${b})`
}

function HairBack({ hair, c }: { hair: Hair; c: string }) {
  if (hair === 'long') return <path d="M27 44 Q26 86 34 96 L66 96 Q74 86 73 44 Z" fill={c} />
  if (hair === 'ponytail') return <path d="M70 40 Q86 52 80 78 Q74 70 70 60 Z" fill={c} />
  return null
}
function HairFront({ hair, c }: { hair: Hair; c: string }) {
  switch (hair) {
    case 'short': return <path d="M28 46 Q27 22 50 21 Q73 22 72 46 Q66 34 50 33 Q36 33 28 46 Z" fill={c} />
    case 'side': return <path d="M28 48 Q26 20 52 21 Q74 23 72 44 Q60 30 38 36 Q32 40 28 48 Z" fill={c} />
    case 'long': return <path d="M28 50 Q25 20 50 20 Q75 20 72 50 Q64 31 50 30 Q38 31 28 50 Z" fill={c} />
    case 'ponytail': return <path d="M28 46 Q28 21 50 21 Q72 21 72 46 Q62 33 48 33 Q36 34 28 46 Z" fill={c} />
    case 'bun': return (<><circle cx="50" cy="17" r="10" fill={c} /><path d="M28 46 Q28 22 50 22 Q72 22 72 46 Q63 33 50 33 Q37 33 28 46 Z" fill={c} /></>)
    case 'curly': return (<g fill={c}>{[[33, 32], [42, 25], [52, 23], [62, 27], [69, 36], [30, 42], [71, 45]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} />)}</g>)
    case 'bald': return <path d="M30 42 Q31 36 35 34 M70 42 Q69 36 65 34" stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" />
  }
}

/** Personaje ilustrado y animado. viewBox 100×220, la altura define el tamaño. */
export function Person({ look, pose = 'stand', height = 220, flip = false, style, className = '', talking = false }:
  { look: PersonLook; pose?: Pose; height?: number; flip?: boolean; style?: CSSProperties; className?: string; talking?: boolean }) {
  const acc = Array.isArray(look.accessory) ? look.accessory : [look.accessory ?? 'none']
  const has = (a: Accessory) => acc.includes(a)
  const shoes = look.shoes ?? '#2A2A33'
  const mood = look.mood ?? 'smile'
  return (
    <svg viewBox="0 0 100 220" height={height} width={(height * 100) / 220} aria-hidden
      className={`${pose} overflow-visible ${className}`} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }}>
      <ellipse cx="50" cy="212" rx="30" ry="6" fill="#15324F" opacity=".12" />
      <g className="pc-bob pc-part">
        {/* Piernas */}
        <g className="pc-part pc-leg-a"><rect x="37" y="140" width="12" height="66" rx="6" fill={look.bottom} /><ellipse cx="42" cy="206" rx="10" ry="5.5" fill={shoes} /></g>
        <g className="pc-part pc-leg-b"><rect x="51" y="140" width="12" height="66" rx="6" fill={darken(look.bottom, 0.9)} /><ellipse cx="58" cy="206" rx="10" ry="5.5" fill={shoes} /></g>
        {has('backpack') && <rect x="20" y="84" width="22" height="50" rx="9" fill={darken(look.top, 0.7)} />}
        {/* Brazo trasero */}
        <g className="pc-part pc-arm-a"><rect x="24" y="84" width="12" height="56" rx="6" fill={darken(look.top, 0.88)} /><circle cx="30" cy="140" r="6" fill={look.skin} /></g>
        <g className="pc-part pc-breathe">
          <rect x="32" y="128" width="36" height="22" rx="8" fill={look.bottom} />
          <rect x="28" y="76" width="44" height="66" rx="20" fill={look.top} />
          {has('tie') && <path d="M50 80 L45 90 L50 118 L55 90 Z" fill="#E27D5F" />}
          {has('lanyard') && (<><path d="M41 78 L50 104 L59 78" stroke="#F8F5EF" strokeWidth="2" fill="none" /><rect x="44" y="102" width="12" height="15" rx="3" fill="#F8F5EF" /><rect x="46" y="105" width="8" height="3" rx="1" fill="#2B7F7C" /></>)}
          {has('heart') && <path d="M58 98 q4 -5 8 0 q4 5 -4 10 q-8 -5 -4 -10z" fill="#F7DFD2" />}
        </g>
        {/* Cabeza */}
        <g className={`pc-part ${talking ? 'pc-head-talk' : 'pc-head-idle'}`}>
          <HairBack hair={look.hair} c={look.hairColor} />
          <rect x="45" y="62" width="10" height="16" rx="4" fill={darken(look.skin, 0.9)} />
          <circle cx="50" cy="46" r="22" fill={look.skin} />
          <circle cx="28.5" cy="48" r="4" fill={look.skin} /><circle cx="71.5" cy="48" r="4" fill={look.skin} />
          <HairFront hair={look.hair} c={look.hairColor} />
          <g className="pc-part pc-blink"><circle cx="42" cy="49" r="2.6" fill="#1D2633" /><circle cx="58" cy="49" r="2.6" fill="#1D2633" /></g>
          {has('glasses') && (<g stroke="#1D2633" strokeWidth="1.6" fill="none" opacity=".85"><circle cx="42" cy="49" r="6" /><circle cx="58" cy="49" r="6" /><path d="M48 49 L52 49" /></g>)}
          <circle cx="37" cy="56" r="3.2" fill="#E27D5F" opacity=".25" /><circle cx="63" cy="56" r="3.2" fill="#E27D5F" opacity=".25" />
          {mood === 'smile' && <path d={talking ? 'M44 57 Q50 64 56 57 Z' : 'M44 57 Q50 62 56 57'} stroke="#1D2633" strokeWidth="2" fill={talking ? '#7A2E2E' : 'none'} strokeLinecap="round" />}
          {mood === 'neutral' && <path d="M45 59 L55 59" stroke="#1D2633" strokeWidth="2" strokeLinecap="round" />}
          {mood === 'concern' && <path d="M44 61 Q50 57 56 61" stroke="#1D2633" strokeWidth="2" fill="none" strokeLinecap="round" />}
        </g>
        {/* Brazo delantero */}
        <g className="pc-part pc-arm-b">
          <rect x="64" y="84" width="12" height="56" rx="6" fill={look.top} /><circle cx="70" cy="140" r="6" fill={look.skin} />
          {has('clipboard') && <g><rect x="64" y="122" width="22" height="28" rx="3" fill="#C9A27A" /><rect x="67" y="127" width="16" height="20" rx="2" fill="#FFFFFF" /><path d="M70 133h10M70 138h10M70 143h6" stroke="#6B7C8F" strokeWidth="1.4" /></g>}
          {has('tablet') && <g><rect x="62" y="122" width="26" height="20" rx="4" fill="#15324F" /><rect x="65" y="125" width="20" height="14" rx="2" fill="#DEE8F5" /><rect x="67" y="132" width="4" height="5" fill="#2B7F7C" /><rect x="73" y="129" width="4" height="8" fill="#5DA687" /><rect x="79" y="131" width="4" height="6" fill="#2A5DA8" /></g>}
        </g>
      </g>
    </svg>
  )
}
