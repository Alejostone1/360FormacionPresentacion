import { useCallback, useEffect, useState } from 'react'
import { SLIDES } from '../data/slides'

const total = SLIDES.length
const last = (i: number) => SLIDES[i].steps - 1

function readHash() {
  const m = window.location.hash.match(/(\d+)/)
  const n = m ? parseInt(m[1], 10) - 1 : 0
  return Math.min(Math.max(isNaN(n) ? 0 : n, 0), total - 1)
}

/**
 * Controlador global: escena, paso de construcción dentro de la escena y dirección.
 * → avanza el siguiente paso; al terminar los pasos pasa a la siguiente escena.
 */
export function useNavigation() {
  const [s, setS] = useState(() => ({ index: readHash(), step: 0, dir: 1 }))

  const goTo = useCallback((i: number, full = false) => {
    setS((p) => {
      const n = Math.min(Math.max(i, 0), total - 1)
      if (n === p.index) return p
      return { index: n, step: full ? last(n) : 0, dir: n > p.index ? 1 : -1 }
    })
  }, [])
  const next = useCallback(() => setS((p) => {
    if (p.step < last(p.index)) return { ...p, step: p.step + 1, dir: 1 }
    if (p.index >= total - 1) return p
    return { index: p.index + 1, step: 0, dir: 1 }
  }), [])
  const prev = useCallback(() => setS((p) => {
    if (p.step > 0) return { ...p, step: p.step - 1, dir: -1 }
    if (p.index <= 0) return p
    return { index: p.index - 1, step: last(p.index - 1), dir: -1 }
  }), [])
  const nextSlide = useCallback(() => setS((p) => (p.index >= total - 1 ? p : { index: p.index + 1, step: 0, dir: 1 })), [])
  const prevSlide = useCallback(() => setS((p) => (p.index <= 0 ? p : { index: p.index - 1, step: 0, dir: -1 })), [])
  const setStep = useCallback((st: number) => setS((p) => ({ ...p, step: Math.min(Math.max(st, 0), last(p.index)), dir: st > p.step ? 1 : -1 })), [])

  useEffect(() => {
    const h = `#/${String(s.index + 1).padStart(2, '0')}`
    if (window.location.hash !== h) window.history.replaceState(null, '', h)
  }, [s.index])
  useEffect(() => {
    const on = () => goTo(readHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [goTo])

  return { ...s, next, prev, goTo, nextSlide, prevSlide, setStep }
}
