import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SLIDES, TOTAL } from '../../data/slides'

const pad = (n: number) => String(n).padStart(2, '0')

function useIdle(ms = 1800) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let t = window.setTimeout(() => setIdle(true), ms)
    const wake = () => { setIdle(false); clearTimeout(t); t = window.setTimeout(() => setIdle(true), ms) }
    const evs = ['pointermove', 'keydown', 'touchstart'] as const
    evs.forEach((e) => window.addEventListener(e, wake))
    return () => { clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, wake)) }
  }, [ms])
  return idle
}

interface Props {
  index: number; step: number
  onPrev: () => void; onNext: () => void; onGo: (i: number) => void; onStep: (s: number) => void
  menuOpen: boolean; setMenuOpen: (v: boolean) => void
  isFull: boolean; toggleFull: () => void
}

const icon = 'grid h-10 w-10 place-items-center rounded-full text-navy/70 transition hover:bg-navy/5 hover:text-teal disabled:opacity-25'

export function Controls({ index, step, onPrev, onNext, onGo, menuOpen, setMenuOpen, isFull, toggleFull }: Props) {
  const idle = useIdle()
  const meta = SLIDES[index]
  const atEnd = index === TOTAL - 1 && step === meta.steps - 1

  return (
    <>
      <motion.div className="fixed bottom-5 left-6 z-40 hidden items-center gap-2 font-grotesk text-[13px] text-muted sm:flex"
        animate={{ opacity: idle || index > 0 ? 0 : 0.8 }}>
        <span className="grid h-6 w-6 place-items-center rounded-md border border-navy/15 bg-white/70"><ArrowRight size={13} /></span> para comenzar
      </motion.div>

      {/* Navegación discreta: sin contador ni título; aparece solo al mover el mouse */}
      <motion.nav aria-label="Navegación de diapositivas"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full bg-white/60 px-1.5 py-1 backdrop-blur-md sm:bottom-5 sm:right-6"
        initial={{ opacity: 0 }} animate={{ opacity: idle && !menuOpen ? 0 : 0.9, y: idle && !menuOpen ? 10 : 0 }} transition={{ duration: 0.6 }}
        style={{ pointerEvents: idle && !menuOpen ? 'none' : 'auto' }}>
        <button className={icon} onClick={onPrev} disabled={index === 0 && step === 0} aria-label="Anterior (←)" title="Anterior (←)"><ChevronLeft size={18} /></button>
        <button className={icon} onClick={onNext} disabled={atEnd} aria-label="Siguiente (→)" title="Siguiente (→)"><ChevronRight size={18} /></button>
        <button className={icon} onClick={() => setMenuOpen(true)} aria-label="Índice (M)" title="Índice (M)"><LayoutGrid size={16} /></button>
        <button className={icon} onClick={toggleFull} aria-label="Pantalla completa (F)" title="Pantalla completa (F)">{isFull ? <Minimize2 size={16} /> : <Maximize2 size={16} />}</button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-ivory/85 px-6 py-8 backdrop-blur-2xl sm:px-16 sm:py-14"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            role="dialog" aria-modal="true" aria-label="Índice de la presentación" onClick={() => setMenuOpen(false)}>
            <div className="mb-10 flex items-start justify-between">
              <div>
                <p className="eyebrow">Índice</p>
                <h2 className="title-xl mt-2 text-4xl sm:text-6xl">Convivencia <span className="grad-text">360</span></h2>
              </div>
              <button className="chip grid h-12 w-12 place-items-center" onClick={() => setMenuOpen(false)} aria-label="Cerrar índice (Esc)"><X size={20} /></button>
            </div>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" onClick={(e) => e.stopPropagation()}>
              {SLIDES.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.025 * i, duration: 0.45 }}>
                  <button onClick={() => { onGo(i); setMenuOpen(false) }}
                    className={`group relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-[26px] bg-white/80 p-5 text-left shadow-[0_20px_50px_-30px_rgba(21,50,79,.5)] transition hover:-translate-y-1 ${i === index ? 'ring-2 ring-teal' : ''}`}>
                    <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-25 transition group-hover:scale-150" style={{ background: s.accent }} />
                    <span className="font-display text-3xl font-extrabold tabular" style={{ color: s.accent }}>{pad(s.id)}</span>
                    <span className="font-display text-[17px] font-bold leading-tight text-navy">{s.title}</span>
                    <span className="font-grotesk text-[11px] uppercase tracking-[0.2em] text-muted">{s.section}</span>
                  </button>
                </motion.li>
              ))}
            </ol>
            <p className="mt-10 font-grotesk text-xs uppercase tracking-[0.22em] text-muted">
              ← → o Espacio: avanzar paso a paso · Re Pág / Av Pág: cambiar de escena · F pantalla completa · M índice · Esc cerrar
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
