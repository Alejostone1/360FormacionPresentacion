import { useCallback, useEffect, useState } from 'react'

function readHash(total: number) {
  const m = window.location.hash.match(/(\d+)/)
  const n = m ? parseInt(m[1], 10) - 1 : 0
  return Math.min(Math.max(isNaN(n) ? 0 : n, 0), total - 1)
}

/** Controlador global de navegación: índice, dirección y sincronización con la URL (#/01). */
export function useNavigation(total: number) {
  const [state, setState] = useState(() => ({ index: readHash(total), dir: 1 }))

  const goTo = useCallback((i: number) => {
    setState((s) => {
      const next = Math.min(Math.max(i, 0), total - 1)
      if (next === s.index) return s
      return { index: next, dir: next > s.index ? 1 : -1 }
    })
  }, [total])

  const next = useCallback(() => setState((s) => (s.index >= total - 1 ? s : { index: s.index + 1, dir: 1 })), [total])
  const prev = useCallback(() => setState((s) => (s.index <= 0 ? s : { index: s.index - 1, dir: -1 })), [])

  useEffect(() => {
    const h = `#/${String(state.index + 1).padStart(2, '0')}`
    if (window.location.hash !== h) window.history.replaceState(null, '', h)
  }, [state.index])

  useEffect(() => {
    const onHash = () => goTo(readHash(total))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [goTo, total])

  return { index: state.index, dir: state.dir, next, prev, goTo }
}
