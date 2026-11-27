export type TransitionKind = 'camera' | 'pan' | 'rise' | 'iris' | 'depth'

export interface SlideMeta {
  id: number
  title: string
  section: string
  /** Pasos de construcción dentro de la escena (→ avanza el paso antes de cambiar de escena). */
  steps: number
  transition: TransitionKind
  accent: string
}

/** Guion: 15 escenas en el orden del documento, con el simulador como escena 8. */
export const SLIDES: SlideMeta[] = [
  { id: 1, title: 'Convivencia 360', section: 'Portada', steps: 1, transition: 'camera', accent: '#2B7F7C' },
  { id: 2, title: 'Descripción del problema', section: 'Problema', steps: 3, transition: 'pan', accent: '#E27D5F' },
  { id: 3, title: 'Causas y efectos', section: 'Problema', steps: 5, transition: 'depth', accent: '#E27D5F' },
  { id: 4, title: 'Justificación', section: 'Justificación', steps: 4, transition: 'rise', accent: '#2A5DA8' },
  { id: 5, title: 'Objetivos', section: 'Objetivos', steps: 6, transition: 'camera', accent: '#2B7F7C' },
  { id: 6, title: 'Alcance: seis módulos', section: 'Alcance', steps: 1, transition: 'iris', accent: '#2A5DA8' },
  { id: 7, title: 'Roles y flujo de atención', section: 'Alcance', steps: 2, transition: 'pan', accent: '#5DA687' },
  { id: 8, title: 'Simulador Convivencia 360', section: 'Simulador', steps: 1, transition: 'iris', accent: '#E9A23B' },
  { id: 9, title: 'Metodología', section: 'Metodología', steps: 3, transition: 'depth', accent: '#2B7F7C' },
  { id: 10, title: 'Estado del arte: revisión', section: 'Estado del arte', steps: 2, transition: 'rise', accent: '#2A5DA8' },
  { id: 11, title: 'Estado del arte: hallazgos', section: 'Estado del arte', steps: 3, transition: 'pan', accent: '#2A5DA8' },
  { id: 12, title: 'Arquitectura y tecnologías', section: 'Marco teórico', steps: 4, transition: 'camera', accent: '#5DA687' },
  { id: 13, title: 'Fundamentos y normativa', section: 'Marco teórico', steps: 1, transition: 'iris', accent: '#5DA687' },
  { id: 14, title: 'Equipo, costos y cronograma', section: 'Administrativos', steps: 3, transition: 'rise', accent: '#E9A23B' },
  { id: 15, title: 'Cierre y referencias', section: 'Cierre', steps: 1, transition: 'camera', accent: '#2B7F7C' },
]

export const TOTAL = SLIDES.length
