import { motion } from 'motion/react'

const E = [0.22, 1, 0.36, 1] as const

/** Colegio ilustrado (identidad de la portada). Se construye por capas. */
export function School({ width = 520, delay = 0, glow = true }: { width?: number; delay?: number; glow?: boolean }) {
  const d = (n: number) => ({ delay: delay + n, duration: 0.8, ease: E })
  return (
    <svg viewBox="0 0 520 320" width={width} height={(width * 320) / 520} aria-hidden className="overflow-visible">
      <defs>
        <linearGradient id="sch-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EEF2F7" /></linearGradient>
        <radialGradient id="sch-glow" cx=".5" cy=".6" r=".55"><stop offset="0" stopColor="#DEE8F5" /><stop offset="1" stopColor="#DEE8F5" stopOpacity="0" /></radialGradient>
      </defs>
      {glow && <motion.ellipse cx="260" cy="200" rx="250" ry="150" fill="url(#sch-glow)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={d(0)} />}
      <motion.ellipse cx="260" cy="296" rx="230" ry="18" fill="#D9E3EE" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={d(0.1)} style={{ transformOrigin: '260px 296px' }} />
      {/* Alas laterales */}
      <motion.g initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={d(0.25)}>
        <rect x="88" y="170" width="120" height="122" fill="url(#sch-wall)" stroke="#15324F" strokeWidth="3" />
        <rect x="312" y="170" width="120" height="122" fill="url(#sch-wall)" stroke="#15324F" strokeWidth="3" />
        <rect x="80" y="164" width="136" height="9" rx="3" fill="#15324F" />
        <rect x="304" y="164" width="136" height="9" rx="3" fill="#15324F" />
        {[[104, 190], [148, 190], [104, 236], [148, 236], [328, 190], [372, 190], [328, 236], [372, 236]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="30" height="30" rx="3" fill="#CFE0EE" stroke="#2B7F7C" strokeWidth="2.5" />
        ))}
      </motion.g>
      {/* Cuerpo central */}
      <motion.g initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={d(0.4)}>
        <rect x="196" y="138" width="128" height="154" fill="url(#sch-wall)" stroke="#15324F" strokeWidth="3" />
        {[214, 246, 278].map((x) => <rect key={x} x={x} y="158" width="22" height="30" rx="3" fill="#CFE0EE" stroke="#2A5DA8" strokeWidth="2.5" />)}
        <path d="M238 292 V236 Q260 214 282 236 V292 Z" fill="#2B7F7C" />
        <path d="M260 222 V292" stroke="#1F5F5D" strokeWidth="2" />
        <rect x="224" y="288" width="72" height="6" fill="#15324F" opacity=".8" />
      </motion.g>
      {/* Techo, reloj y bandera */}
      <motion.g initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={d(0.6)}>
        <path d="M182 142 L260 82 L338 142 Z" fill="#1F4C88" />
        <circle cx="260" cy="118" r="15" fill="#FFFFFF" stroke="#15324F" strokeWidth="2.5" />
        <path d="M260 109 V118 L267 122" stroke="#15324F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M260 82 V52" stroke="#15324F" strokeWidth="3" />
        <motion.path d="M262 52 H286 L280 59 L286 66 H262 Z" fill="#2B7F7C" animate={{ skewY: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '262px 59px' }} />
      </motion.g>
      {/* Árboles */}
      {[[50, 250, 22], [478, 252, 20], [30, 272, 14]].map(([x, y, r], i) => (
        <motion.g key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...d(0.8 + i * 0.1), type: 'spring', stiffness: 140, damping: 12 }} style={{ transformOrigin: `${x}px ${y + 40}px` }}>
          <path d={`M${x} ${y + 8} V${y + 44}`} stroke="#6E8A7C" strokeWidth="3" />
          <circle cx={x} cy={y} r={r} fill="#5DA687" opacity=".9" />
        </motion.g>
      ))}
    </svg>
  )
}

/** Expediente digital (carpeta) reutilizable. */
export function CaseFolder({ size = 120, label = '', tone = '#2B7F7C' }: { size?: number; label?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 120 100" width={size} height={(size * 100) / 120} aria-hidden className="overflow-visible">
      <path d="M8 22 Q8 14 16 14 H46 L54 24 H104 Q112 24 112 32 V84 Q112 92 104 92 H16 Q8 92 8 84 Z" fill={tone} />
      <rect x="20" y="8" width="76" height="60" rx="6" fill="#FFFFFF" transform="rotate(-4 58 38)" />
      <path d="M30 22 h44 M30 32 h52 M30 42 h36" stroke="#C9D4E0" strokeWidth="4" strokeLinecap="round" transform="rotate(-4 58 38)" />
      <path d="M8 40 Q8 34 16 34 H104 Q112 34 112 40 V84 Q112 92 104 92 H16 Q8 92 8 84 Z" fill={tone} opacity=".92" />
      {label && <text x="60" y="72" textAnchor="middle" fontFamily="Space Grotesk Variable" fontSize="13" fontWeight="700" fill="#FFFFFF" letterSpacing="1">{label}</text>}
    </svg>
  )
}
