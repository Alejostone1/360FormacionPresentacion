import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE, MaskText, Rise } from '../components/animations/Reveal'
import { SlideHeader, type SlideProps } from '../components/ui/SlideHeader'

const CATS = [
  { t: 'Descartados o no directamente aplicables', c: '#8FA0B3', bg: '#E9EDF2', why: 'Bienestar universitario, egresados o consejería sin flujos de convivencia escolar.',
    studies: ['Murillo-Vargas et al. (2021)', 'Universidad de Nariño – SIRED (2025)', 'Balmores et al. (2024)', 'Peralta y Ramirez (2026)'] },
  { t: 'Aportan parcialmente', c: '#2A5DA8', bg: '#DEE8F5', why: 'Sustento teórico, normativo y procedimental, sin plataforma web de gestión de casos.',
    studies: ['Fernández Suárez et al. (2024)', 'Arias Arias (2023)', 'Ghasemisarukolai et al. (2026)', 'Medina Carbajal y Ortega Cabrejos (2025)', 'Nygaard et al. (2024)', 'Keeton et al. (2024)'] },
  { t: 'Directamente relacionados', c: '#2B7F7C', bg: '#D8EDE3', why: 'Articulan la variable tecnológica con la variable educativa y psicosocial: el corpus central.',
    studies: ['Canabal Guzmán et al. (2026)', 'Zenteno-Osorio y Leal-Soto (2023)', 'Acosta Núñez (2021)', 'Arias Ortiz et al. – BID (2023)', 'Evans et al. (2022)', 'Terán-Tejada et al. (2023)', 'Astuti et al. (2026)', 'Meyer et al. (2025)', 'Abduraham et al. (2026)', 'Yulianto y Khoirunnisya (2026)'] },
]
const PAPERS = CATS.flatMap((c, ci) => c.studies.map((s, k) => ({ ci, k, s })))
const SOURCES = ['Google Scholar', 'SciELO', 'Saber UCV', 'Ciencia Latina', 'BID', 'Repositorio UNAD', 'SIRED · U. de Nariño']
const FIELDS = ['Título', 'Autores', 'Año', 'Tipología', 'Resumen analítico', 'Palabras clave', 'Variables independientes', 'Variable dependiente']
const BASKET = [{ x: 960, y: 760 }, { x: 1300, y: 760 }, { x: 1650, y: 740 }]

/** 10 · Estado del arte: cómo se revisó la literatura y cómo se clasificaron los 20 estudios. */
export default function Slide10({ step }: SlideProps) {
  const [sel, setSel] = useState(2)
  const sorted = step >= 1
  const paperPos = (p: (typeof PAPERS)[number], i: number) => {
    if (!sorted) return { x: 980 + (i % 5) * 150, y: 280 + Math.floor(i / 5) * 105, r: (i % 3) - 1 }
    const b = BASKET[p.ci], n = CATS[p.ci].studies.length
    const col = p.k % (n > 6 ? 4 : 3), row = Math.floor(p.k / (n > 6 ? 4 : 3))
    return { x: b.x - (n > 6 ? 105 : 80) + col * 70, y: b.y - 150 - row * 62, r: (p.k % 2 ? 6 : -6) }
  }
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[110px] top-[110px] w-[760px]">
        <SlideHeader id={10} label="Estado del arte · Revisión" />
        <MaskText text="Veinte estudios, tres niveles de relación" stagger={0.06} delay={0.3} highlight={[0, 1]} className="title-xl mt-6 text-[64px] leading-[1.03]" />
        <div className="mt-8 flex items-end gap-10">
          <Rise delay={0.6}><p className="title-xl grad-text text-[110px] leading-none"><CountUp to={20} delay={0.6} duration={1.4} /></p><p className="eyebrow !text-muted">estudios</p></Rise>
          <Rise delay={0.8}><p className="title-xl text-[64px] leading-none">2021–2026</p><p className="eyebrow !text-muted">español e inglés</p></Rise>
        </div>
        <Rise delay={1} className="mt-8 flex flex-wrap gap-2">
          {SOURCES.map((s, i) => <motion.span key={s} className="chip px-4 py-2 font-display text-[16px] font-bold text-navy" animate={{ y: [0, -5, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity }}>{s}</motion.span>)}
        </Rise>
        <Rise delay={1.2} className="mt-7">
          <p className="eyebrow mb-3">Matriz de variables (Excel)</p>
          <div className="flex flex-wrap gap-2">{FIELDS.map((f) => <span key={f} className="rounded-full bg-sky/80 px-3 py-1 text-[15px] text-blue">{f}</span>)}</div>
        </Rise>
      </div>

      {/* Canastas de clasificación */}
      <AnimatePresence>
        {sorted && CATS.map((c, i) => (
          <motion.button key={c.t} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={sel === i}
            className="absolute flex w-[300px] -translate-x-1/2 flex-col items-center rounded-[60px_60px_80px_80px] px-4 pb-5 pt-[190px] text-center"
            style={{ left: BASKET[i].x, top: BASKET[i].y - 230, background: c.bg }}
            initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0, scale: sel === i ? 1.04 : 1 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.12, duration: 0.7, ease: EASE }}>
            <p className="font-display text-[56px] font-extrabold leading-none" style={{ color: c.c }}>{c.studies.length}</p>
            <p className="mt-1 font-display text-[17px] font-extrabold leading-tight text-navy">{c.t}</p>
          </motion.button>
        ))}
      </AnimatePresence>

      {PAPERS.map((p, i) => {
        const q = paperPos(p, i)
        return (
          <motion.div key={p.s} title={p.s} className="pointer-events-none absolute h-[58px] w-[46px] rounded-[8px] bg-white shadow-[0_10px_22px_-10px_rgba(21,50,79,.45)]"
            initial={{ opacity: 0, left: 1350, top: -100, rotate: 40 }}
            animate={{ opacity: sorted && sel !== p.ci ? 0.55 : 1, left: q.x, top: q.y, rotate: q.r }}
            transition={{ duration: 1.1, delay: sorted ? i * 0.03 : 0.4 + i * 0.05, ease: EASE }}>
            <div className="mx-2 mt-2.5 space-y-1.5"><div className="h-1.5 rounded" style={{ background: sorted ? CATS[p.ci].c : '#C9D2DC' }} />{[1, 2].map((k) => <div key={k} className="h-1 rounded bg-sand" />)}</div>
          </motion.div>
        )
      })}

      <AnimatePresence mode="wait">
        {sorted && (
          <motion.div key={sel} className="absolute bottom-[125px] left-[810px] w-[1020px] rounded-[26px] px-7 py-4" style={{ background: 'rgba(255,255,255,.7)' }}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <p className="text-[17px] leading-snug text-ink"><b style={{ color: CATS[sel].c }}>{CATS[sel].t}.</b> {CATS[sel].why}</p>
            <p className="mt-1.5 text-[14px] leading-snug text-muted">{CATS[sel].studies.join(' · ')}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
