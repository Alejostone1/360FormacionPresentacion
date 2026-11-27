export type TransitionKind = 'zoom' | 'blur' | 'mask' | 'parallax' | 'scale' | 'slide'

export interface SlideMeta {
  id: number
  title: string
  section: string
  transition: TransitionKind
}

/** Guion narrativo: 15 escenas en el orden de los capítulos del documento. */
export const SLIDES: SlideMeta[] = [
  { id: 1, title: 'Portada', section: 'Inicio', transition: 'zoom' },
  { id: 2, title: 'Descripción del problema', section: '1 · Problema', transition: 'blur' },
  { id: 3, title: 'Causas y efectos', section: '1 · Problema', transition: 'parallax' },
  { id: 4, title: 'Justificación', section: '2 · Justificación', transition: 'mask' },
  { id: 5, title: 'Objetivos', section: '3 · Objetivos', transition: 'scale' },
  { id: 6, title: 'Alcance funcional', section: '4 · Alcance', transition: 'zoom' },
  { id: 7, title: 'Roles y flujo de atención', section: '4 · Alcance', transition: 'slide' },
  { id: 8, title: 'Metodología', section: '5 · Metodología', transition: 'blur' },
  { id: 9, title: 'Estado del arte: revisión', section: '6.1 · Estado del arte', transition: 'mask' },
  { id: 10, title: 'Estado del arte: hallazgos', section: '6.1 · Estado del arte', transition: 'parallax' },
  { id: 11, title: 'Arquitectura y tecnologías', section: '6.2 · Marco teórico', transition: 'zoom' },
  { id: 12, title: 'Fundamentos', section: '6.2 · Marco teórico', transition: 'scale' },
  { id: 13, title: 'Equipo de trabajo', section: '7 · Administrativos', transition: 'slide' },
  { id: 14, title: 'Costos y cronograma', section: '7 · Administrativos', transition: 'blur' },
  { id: 15, title: 'Cierre y referencias', section: '8 · Cierre', transition: 'zoom' },
]

export const TOTAL = SLIDES.length
