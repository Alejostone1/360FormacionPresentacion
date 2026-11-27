import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { DrawLine, EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader } from '../components/ui/SlideHeader'

const CATS = [
  {
    t: 'Descartados o no directamente aplicables', short: 'Descartados', color: '#8FA3B8',
    why: 'Distanciamiento contextual: bienestar universitario, egresados o consejería sin flujos de convivencia escolar.',
    studies: ['Murillo-Vargas et al. (2021)', 'Universidad de Nariño – SIRED (2025)', 'Balmores et al. (2024)', 'Peralta y Ramirez (2026)'],
  },
  {
    t: 'Aportan parcialmente', short: 'Parciales', color: '#2878F0',
    why: 'Sustento teórico, normativo y procedimental, sin implementar una plataforma web de gestión de casos.',
    studies: ['Fernández Suárez et al. (2024)', 'Arias Arias (2023)', 'Ghasemisarukolai et al. (2026)', 'Medina Carbajal y Ortega Cabrejos (2025)', 'Nygaard et al. (2024)', 'Keeton et al. (2024)'],
  },
  {
    t: 'Directamente relacionados', short: 'Corpus central', color: '#38D9F5',
    why: 'Articulan la variable tecnológica (sistemas web, roles, bases de datos) con la variable educativa y psicosocial.',
    studies: ['Canabal Guzmán et al. (2026)', 'Zenteno-Osorio y Leal-Soto (2023)', 'Acosta Núñez (2021)', 'Arias Ortiz et al. – BID (2023)', 'Evans et al. (2022)', 'Terán-Tejada et al. (2023)', 'Astuti et al. (2026)', 'Meyer et al. (2025)', 'Abduraham et al. (2026)', 'Yulianto y Khoirunnisya (2026)'],
  },
]
const DOTS = CATS.flatMap((c, ci) => c.studies.map((s, k) => ({ ci, k, s })))
const SOURCES = ['Google Scholar', 'SciELO', 'Saber UCV', 'Ciencia Latina', 'BID', 'Repositorio UNAD', 'SIRED – U. de Nariño']
const FIELDS = ['Título', 'Autores', 'Año', 'Tipología', 'Resumen analítico', 'Palabras clave', 'Variables independientes', 'Variable dependiente']

const CL = [{ x: 170, y: 330 }, { x: 480, y: 330 }, { x: 800, y: 330 }]

/** 09 · Estado del arte: revisión de antecedentes */
export default function Slide09() {
  const [sorted, setSorted] = useState(false)
  const [sel, setSel] = useState<number>(2)
  useEffect(() => { const t = setTimeout(() => setSorted(true), 2200); return () => clearTimeout(t) }, [])

  const dotPos = (d: (typeof DOTS)[number], idx: number) => {
    if (!sorted) return { x: 80 + (idx % 5) * 200, y: 120 + Math.floor(idx / 5) * 110 }
    const c = CL[d.ci]
    const n = CATS[d.ci].studies.length
    const a = (d.k / n) * Math.PI * 2 - Math.PI / 2
    const r = n > 6 ? 105 : n > 4 ? 80 : 60
    return { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r }
  }

  return (
    <div className="relative h-full w-full">
      <SlideHeader id={9} />
      <div className="absolute left-[96px] top-[150px] w-[720px]">
        <p className="eyebrow mb-4">Estado del arte · Revisión de antecedentes</p>
        <MaskText text="Cómo se revisó la literatura" className="font-display text-[54px] font-semibold leading-tight tracking-[-0.02em]" />
        <div className="mt-10 flex gap-14">
          <Rise delay={0.5}>
            <p className="font-display text-[96px] font-semibold leading-none tracking-[-0.04em] text-cyan"><CountUp to={20} delay={0.6} duration={1.6} /></p>
            <p className="mt-2 font-grotesk text-[14px] uppercase tracking-[0.25em] text-steel">Estudios recopilados</p>
          </Rise>
          <Rise delay={0.7}>
            <p className="font-display text-[80px] font-semibold leading-none tracking-[-0.04em]">2021<span className="text-steel/50">–</span>2026</p>
            <p className="mt-2 font-grotesk text-[14px] uppercase tracking-[0.25em] text-steel">Período de publicación</p>
          </Rise>
        </div>
        <DrawLine delay={1} className="my-8 w-[640px]" />
        <Rise delay={1.1}>
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">Fuentes · español e inglés</p>
          <p className="mt-2 font-manrope text-[20px] leading-snug text-frost/85">{SOURCES.join(' · ')}</p>
        </Rise>
        <Rise delay={1.3} className="mt-7">
          <p className="font-grotesk text-[13px] uppercase tracking-[0.25em] text-steel">Matriz de análisis de variables (Excel)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FIELDS.map((f) => <span key={f} className="border border-white/15 px-3 py-1 font-manrope text-[16px] text-frost/80">{f}</span>)}
          </div>
        </Rise>
      </div>

      {/* Matriz de conocimiento → clasificación */}
      <div className="absolute left-[860px] top-[230px] h-[560px] w-[980px]">
        <svg viewBox="0 0 980 560" className="absolute inset-0 h-full w-full" aria-hidden>
          {CL.map((c, i) => (
            <motion.circle key={i} cx={c.x} cy={c.y} r={i === 2 ? 145 : i === 1 ? 118 : 95} fill="none" stroke={CATS[i].color}
              strokeOpacity={sel === i ? 0.7 : 0.2} strokeDasharray="4 8"
              initial={{ opacity: 0 }} animate={{ opacity: sorted ? 1 : 0 }} transition={{ duration: 1 }} />
          ))}
        </svg>
        {DOTS.map((d, idx) => {
          const p = dotPos(d, idx)
          return (
            <motion.span key={d.s} title={d.s} className="absolute h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: sorted ? CATS[d.ci].color : '#F4F7FB', boxShadow: sorted && d.ci === 2 ? '0 0 18px rgba(56,217,245,.7)' : 'none' }}
              initial={{ opacity: 0, scale: 0, left: p.x, top: p.y }}
              animate={{ opacity: sorted && sel !== d.ci ? 0.45 : 1, scale: 1, left: p.x, top: p.y }}
              transition={{ duration: sorted ? 1.2 : 0.5, delay: sorted ? idx * 0.025 : 0.6 + idx * 0.04, ease: EASE }} />
          )
        })}
        {!sorted && <Rise delay={0.8} className="absolute left-[80px] top-[30px] font-grotesk text-[13px] uppercase tracking-[0.3em] text-steel">Matriz de 20 estudios</Rise>}
        {CATS.map((c, i) => (
          <motion.button key={c.t} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} aria-pressed={sel === i}
            className="absolute w-[300px] -translate-x-1/2 text-center" style={{ left: CL[i].x, top: 500 }}
            initial={{ opacity: 0 }} animate={{ opacity: sorted ? 1 : 0 }} transition={{ delay: 0.6 + i * 0.15 }}>
            <p className="font-display text-[44px] font-semibold leading-none" style={{ color: c.color }}>{c.studies.length}</p>
            <p className={`mt-1 font-manrope text-[18px] font-semibold ${sel === i ? 'text-frost' : 'text-frost/60'}`}>{c.t}</p>
          </motion.button>
        ))}
      </div>

      <div className="absolute bottom-[100px] left-[860px] w-[980px]">
        <AnimatePresence mode="wait">
          {sorted && (
            <motion.div key={sel} className="border-l-2 pl-6" style={{ borderColor: CATS[sel].color }}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
              <p className="font-manrope text-[18px] leading-snug text-frost/75">{CATS[sel].why}</p>
              <p className="mt-2 font-manrope text-[16px] leading-snug text-steel">{CATS[sel].studies.join(' · ')}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
