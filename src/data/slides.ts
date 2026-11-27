export type TransitionKind = 'camera' | 'pan' | 'rise' | 'iris' | 'depth'

export interface SlideMeta {
  id: number
  title: string
  section: string
  /** Pasos de construcción dentro de la escena (→ avanza el paso antes de cambiar de escena). */
  steps: number
  transition: TransitionKind
  /** Color de acento oscuro: se usa sobre fondos claros, así que debe tener buen contraste. */
  accent: string
}

/** Guion: 14 escenas en el orden del documento, con el recorrido de un caso como escena 8. */
export const SLIDES: SlideMeta[] = [
  { id: 1, title: 'Convivencia 360', section: 'Portada', steps: 1, transition: 'camera', accent: '#22706D' },
  { id: 2, title: 'Descripción del problema', section: 'Problema', steps: 3, transition: 'pan', accent: '#B4533A' },
  { id: 3, title: 'Causas y efectos', section: 'Problema', steps: 5, transition: 'depth', accent: '#B4533A' },
  { id: 4, title: 'Justificación', section: 'Justificación', steps: 4, transition: 'rise', accent: '#2A5DA8' },
  { id: 5, title: 'Objetivos', section: 'Objetivos', steps: 6, transition: 'camera', accent: '#22706D' },
  { id: 6, title: 'Alcance: seis módulos', section: 'Alcance', steps: 1, transition: 'iris', accent: '#2A5DA8' },
  { id: 7, title: 'Roles y flujo de atención', section: 'Alcance', steps: 2, transition: 'pan', accent: '#3A7D61' },
  { id: 8, title: 'Recorrido de un caso', section: 'Alcance', steps: 6, transition: 'iris', accent: '#2A5DA8' },
  { id: 9, title: 'Metodología', section: 'Metodología', steps: 3, transition: 'depth', accent: '#22706D' },
  { id: 10, title: 'Estado del arte', section: 'Estado del arte', steps: 4, transition: 'rise', accent: '#2A5DA8' },
  { id: 11, title: 'Arquitectura y tecnologías', section: 'Marco teórico', steps: 4, transition: 'camera', accent: '#3A7D61' },
  { id: 12, title: 'Fundamentos y normativa', section: 'Marco teórico', steps: 1, transition: 'iris', accent: '#3A7D61' },
  { id: 13, title: 'Equipo, costos y cronograma', section: 'Administrativos', steps: 3, transition: 'rise', accent: '#9A5E12' },
  { id: 14, title: 'Cierre y referencias', section: 'Cierre', steps: 1, transition: 'camera', accent: '#22706D' },
]

export const TOTAL = SLIDES.length
