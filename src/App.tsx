import { AnimatePresence, MotionConfig } from 'motion/react'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Atmosphere } from './components/animations/Atmosphere'
import { Controls } from './components/navigation/Controls'
import { SlideTransition } from './components/transitions/SlideTransition'
import { SLIDES, TOTAL } from './data/slides'
import { useFullscreen } from './hooks/useFullscreen'
import { useNavigation } from './hooks/useNavigation'
import { STAGE_H, STAGE_W, useStageScale } from './hooks/useStageScale'
import { preload3D, SLIDE_COMPONENTS } from './slides'

export default function App() {
  const { index, step, dir, next, prev, goTo, nextSlide, prevSlide, setStep } = useNavigation()
  const scale = useStageScale()
  const { isFull, toggle } = useFullscreen()
  const [menuOpen, setMenuOpen] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t?.tagName === 'INPUT' || t?.tagName === 'TEXTAREA' || t?.closest?.('[data-capture-keys]')) return
      if (e.key === 'Escape') { setMenuOpen(false); return }
      if (e.key === 'm' || e.key === 'M') { setMenuOpen((v) => !v); return }
      if (e.key === 'f' || e.key === 'F') { toggle(); return }
      if (menuOpen) return
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
      else if (e.key === 'PageDown') { e.preventDefault(); nextSlide() }
      else if (e.key === 'PageUp') { e.preventDefault(); prevSlide() }
      else if (e.key === 'Home') goTo(0)
      else if (e.key === 'End') goTo(TOTAL - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, nextSlide, prevSlide, goTo, toggle, menuOpen])

  useEffect(() => { const t = setTimeout(preload3D, 1500); return () => clearTimeout(t) }, [])

  const Slide = SLIDE_COMPONENTS[index]
  const meta = SLIDES[index]

  return (
    <MotionConfig reducedMotion="never">
      <main className="relative h-full w-full overflow-clip bg-ivory select-none"
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
        onTouchEnd={(e) => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev() }
          touch.current = null
        }}>
        <Atmosphere index={index} />
        <div className="absolute left-1/2 top-1/2" style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}>
          <AnimatePresence custom={dir} initial={false}>
            <SlideTransition key={meta.id} kind={meta.transition} dir={dir}>
              <Suspense fallback={<div className="grid h-full place-items-center font-grotesk text-[18px] text-muted">Cargando escena…</div>}><Slide step={step} setStep={setStep} /></Suspense>
            </SlideTransition>
          </AnimatePresence>
        </div>
        <Controls index={index} step={step} onPrev={prev} onNext={next} onGo={(i) => goTo(i)} onStep={setStep}
          menuOpen={menuOpen} setMenuOpen={setMenuOpen} isFull={isFull} toggleFull={toggle} />
        <p className="sr-only" aria-live="polite">Diapositiva {index + 1} de {TOTAL}: {meta.title}</p>
      </main>
    </MotionConfig>
  )
}
