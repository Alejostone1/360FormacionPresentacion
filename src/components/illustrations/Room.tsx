import { motion } from 'motion/react'

/** Oficina de convivencia ilustrada (fondo del simulador). */
export function Room({ width = 440, height = 560, screen = false }: { width?: number; height?: number; screen?: boolean }) {
  return (
    <svg viewBox="0 0 440 560" width={width} height={height} aria-hidden className="overflow-visible">
      <defs>
        <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity=".9" /><stop offset="1" stopColor="#E9EFF6" /></linearGradient>
      </defs>
      <path d="M30 40 Q30 10 70 10 H370 Q410 10 410 40 V470 H30 Z" fill="url(#room-wall)" />
      <path d="M0 470 H440 V520 Q220 560 0 520 Z" fill="#E7DDCD" />
      {/* Ventana */}
      <rect x="70" y="60" width="140" height="120" rx="18" fill="#DEE8F5" stroke="#15324F" strokeOpacity=".15" strokeWidth="4" />
      <path d="M140 60 V180 M70 120 H210" stroke="#FFFFFF" strokeWidth="6" />
      <motion.circle cx="105" cy="95" r="14" fill="#F8EACB" animate={{ cx: [100, 112, 100] }} transition={{ duration: 8, repeat: Infinity }} />
      {/* Tablero */}
      <rect x="240" y="70" width="140" height="96" rx="14" fill="#2B7F7C" />
      <path d="M258 96 h70 M258 116 h96 M258 136 h56" stroke="#D8EDE3" strokeWidth="6" strokeLinecap="round" />
      {/* Escritorio con pantalla */}
      <rect x="230" y="330" width="170" height="16" rx="8" fill="#15324F" />
      <rect x="250" y="346" width="10" height="124" fill="#2A3F56" /><rect x="370" y="346" width="10" height="124" fill="#2A3F56" />
      <rect x="270" y="252" width="110" height="74" rx="10" fill="#15324F" />
      <rect x="278" y="260" width="94" height="58" rx="6" fill={screen ? '#D8EDE3' : '#DEE8F5'} />
      <motion.rect x="286" y="296" width="12" height="16" rx="2" fill="#2B7F7C" animate={{ height: [16, 8, 16], attrY: [296, 304, 296] }} transition={{ duration: 2, repeat: Infinity }} />
      <rect x="304" y="284" width="12" height="28" rx="2" fill="#5DA687" />
      <motion.rect x="322" y="290" width="12" height="22" rx="2" fill="#2A5DA8" animate={{ height: [22, 30, 22], attrY: [290, 282, 290] }} transition={{ duration: 2.4, repeat: Infinity }} />
      <rect x="318" y="326" width="14" height="6" fill="#15324F" />
      {/* Planta */}
      <path d="M60 470 l8 -46 h36 l8 46 Z" fill="#E27D5F" />
      <circle cx="74" cy="404" r="20" fill="#5DA687" /><circle cx="98" cy="396" r="24" fill="#4C9476" /><circle cx="86" cy="378" r="18" fill="#6DB592" />
    </svg>
  )
}
