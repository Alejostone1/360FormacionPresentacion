import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SLIDES, TOTAL } from '../../data/slides'

const pad = (n: number) => String(n).padStart(2, '0')

function useIdle(ms = 2800) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let t = window.setTimeout(() => setIdle(true), ms)
    const wake = () => { setIdle(false); clearTimeout(t); t = window.setTimeout(() => setIdle(true), ms) }
    window.addEventListener('pointermove', wake)
    window.addEventListener('keydown', wake)
    window.addEventListener('touchstart', wake)
    return () => { clearTimeout(t); window.removeEventListener('pointermove', wake); window.removeEventListener('keydown', wake); window.removeEventListener('touchstart', wake) }
  }, [ms])
  return idle
}

interface Props {
  index: number
  onPrev: () => void
  onNext: () => void
  onGo: (i: number) => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  isFull: boolean
  toggleFull: () => void
}

const btn = 'grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-night/60 text-frost/85 backdrop-blur-md transition hover:border-cyan/60 hover:text-cyan disabled:opacity-25 disabled:hover:border-white/10 disabled:hover:text-frost/85'

export function Controls({ index, onPrev, onNext, onGo, menuOpen, setMenuOpen, isFull, toggleFull }: Props) {
  const idle = useIdle()
  const meta = SLIDES[index]
  const progress = (index + 1) / TOTAL

  return (
    <>
      {/* Barra de progreso */}
      <div className="fixed inset-x-0 bottom-0 z-40 h-[3px] bg-white/5" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={index + 1} aria-label="Progreso de la presentación">
        <motion.div className="h-full origin-left bg-gradient-to-r from-electric via-cyan to-frost"
          animate={{ scaleX: progress }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
      </div>

      <motion.nav aria-label="Navegación de diapositivas"
        className="fixed inset-x-0 bottom-3 z-40 flex items-center justify-between gap-4 px-4 sm:bottom-5 sm:px-8"
        animate={{ opacity: idle && !menuOpen ? 0.12 : 1 }} transition={{ duration: 0.6 }}>
        <button onClick={() => setMenuOpen(true)} className="group flex items-center gap-3 text-left" aria-label="Abrir índice de secciones">
          <span className="font-grotesk text-lg font-medium tabular text-frost sm:text-xl">
            {pad(index + 1)}<span className="text-steel/60"> / {pad(TOTAL)}</span>
          </span>
          <span className="hidden h-4 w-px bg-white/15 sm:block" />
          <span className="hidden font-grotesk text-xs uppercase tracking-[0.25em] text-steel transition group-hover:text-cyan sm:block">{meta.title}</span>
        </button>

        <div className="flex items-center gap-2">
          <button className={btn} onClick={() => setMenuOpen(true)} aria-label="Menú de secciones (M)" title="Secciones (M)"><LayoutGrid size={18} /></button>
          <button className={btn} onClick={toggleFull} aria-label="Pantalla completa (F)" title="Pantalla completa (F)">{isFull ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</button>
          <span className="mx-1 h-6 w-px bg-white/10" />
          <button className={btn} onClick={onPrev} disabled={index === 0} aria-label="Diapositiva anterior (←)" title="Anterior (←)"><ChevronLeft size={20} /></button>
          <button className={`${btn} !h-12 !w-12 border-cyan/40 text-cyan`} onClick={onNext} disabled={index === TOTAL - 1} aria-label="Diapositiva siguiente (→)" title="Siguiente (→)"><ChevronRight size={22} /></button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-night/85 px-6 py-8 backdrop-blur-xl sm:px-16 sm:py-14"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            role="dialog" aria-modal="true" aria-label="Índice de la presentación"
            onClick={() => setMenuOpen(false)}>
            <div className="mb-8 flex items-center justify-between sm:mb-12">
              <div>
                <p className="eyebrow">Índice</p>
                <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">Navegación por secciones</h2>
              </div>
              <button className={btn} onClick={() => setMenuOpen(false)} aria-label="Cerrar índice (Esc)"><X size={20} /></button>
            </div>
            <ol className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3" onClick={(e) => e.stopPropagation()}>
              {SLIDES.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 * i, duration: 0.4 }}>
                  <button onClick={() => { onGo(i); setMenuOpen(false) }}
                    className={`group flex w-full items-baseline gap-5 border-b border-white/10 py-4 text-left transition hover:border-cyan/60 ${i === index ? 'border-cyan/70' : ''}`}>
                    <span className={`font-grotesk text-2xl tabular ${i === index ? 'text-cyan' : 'text-steel/60 group-hover:text-cyan'}`}>{pad(s.id)}</span>
                    <span className="flex flex-col">
                      <span className="font-display text-lg text-frost">{s.title}</span>
                      <span className="font-grotesk text-[11px] uppercase tracking-[0.25em] text-steel">{s.section}</span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ol>
            <p className="mt-10 font-grotesk text-xs uppercase tracking-[0.25em] text-steel/70">
              Teclado: ← → · Espacio · Inicio / Fin · F pantalla completa · M índice · Esc cerrar
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
