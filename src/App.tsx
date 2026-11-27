import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { NetworkCanvas, type NetworkMode } from './components/animations/NetworkCanvas'
import { Controls } from './components/navigation/Controls'
import { LightSweep, SlideTransition } from './components/transitions/SlideTransition'
import { SLIDES, TOTAL } from './data/slides'
import { useFullscreen } from './hooks/useFullscreen'
import { useNavigation } from './hooks/useNavigation'
import { STAGE_H, STAGE_W, useStageScale } from './hooks/useStageScale'
import { SLIDE_COMPONENTS } from './slides'

const NETWORK: Record<number, NetworkMode> = { 0: 'hero', 14: 'converge', 2: 'quiet', 5: 'quiet', 6: 'quiet', 11: 'quiet', 13: 'quiet' }

export default function App() {
  const { index, dir, next, prev, goTo } = useNavigation(TOTAL)
  const scale = useStageScale()
  const { isFull, toggle } = useFullscreen()
  const [menuOpen, setMenuOpen] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'Escape') { setMenuOpen(false); return }
      if (e.key === 'm' || e.key === 'M') { setMenuOpen((v) => !v); return }
      if (e.key === 'f' || e.key === 'F') { toggle(); return }
      if (menuOpen) return
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next() }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev() }
      else if (e.key === 'Home') goTo(0)
      else if (e.key === 'End') goTo(TOTAL - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo, toggle, menuOpen])

  const Slide: ComponentType = SLIDE_COMPONENTS[index]
  const meta = SLIDES[index]

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-full w-full overflow-clip bg-night select-none"
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
        onTouchEnd={(e) => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.x
          const dy = e.changedTouches[0].clientY - touch.current.y
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev() }
          touch.current = null
        }}>
        {/* Luz ambiental global */}
        <div aria-hidden className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(1200px 700px at 15% 0%, rgba(18,58,92,.55), transparent 60%), radial-gradient(900px 600px at 100% 100%, rgba(40,120,240,.14), transparent 60%)' }} />
        <NetworkCanvas mode={NETWORK[index] ?? 'ambient'} />

        {/* Escenario 16:9 escalado */}
        <div className="absolute left-1/2 top-1/2" style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}>
          <AnimatePresence custom={dir} initial={false}>
            <SlideTransition key={meta.id} kind={meta.transition} dir={dir}>
              <Slide />
            </SlideTransition>
          </AnimatePresence>
          <AnimatePresence>
            <LightSweep key={`sweep-${meta.id}`} dir={dir} />
          </AnimatePresence>
        </div>

        <div aria-hidden className="noise pointer-events-none absolute inset-0" />
        <Controls index={index} onPrev={prev} onNext={next} onGo={goTo}
          menuOpen={menuOpen} setMenuOpen={setMenuOpen} isFull={isFull} toggleFull={toggle} />
        <p className="sr-only" aria-live="polite">Diapositiva {index + 1} de {TOTAL}: {meta.title}</p>
      </main>
    </MotionConfig>
  )
}
