/**
 * Datos FICTICIOS y demostrativos del simulador.
 * No corresponden a personas, casos ni resultados reales; solo ilustran el flujo del sistema propuesto.
 */
export const CASE = {
  code: 'EXP-DEMO-014',
  date: 'Día 1',
  grade: 'Grado 8.º (ficticio)',
  student: 'Estudiante A (anonimizado)',
  reporter: 'Docente de aula',
  witnesses: '2 compañeros del grupo',
  description: 'Burlas reiteradas y exclusión dentro del grupo durante varias semanas; también mensajes ofensivos en el chat del curso.',
}

export const HISTORY = [
  { when: 'Hace 3 meses', what: 'Observación de convivencia registrada por el director de grupo (ficticio).' },
  { when: 'Hace 1 mes', what: 'Llamado de atención por conflicto en el aula (ficticio).' },
  { when: 'Sin registro', what: 'No hay valoraciones profesionales previas en el expediente (ficticio).' },
]

/** Definiciones tomadas del documento (marco teórico, Ley 1620 y Decreto 1965 de 2013). */
export const TYPES = [
  { id: 'I', t: 'Tipo I', d: 'Conflictos manejados inadecuadamente.' },
  { id: 'II', t: 'Tipo II', d: 'Agresiones escolares, bullying y ciberacosos repetitivos que no constituyen delito.' },
  { id: 'III', t: 'Tipo III', d: 'Conductas constitutivas de presuntos delitos.' },
] as const

export const CATEGORIES = ['Acoso escolar', 'Ciberacoso', 'Violencia física', 'Problemas de convivencia'] as const

export const ASSIGNABLE = [
  { cast: 'psicorientador', name: 'Psicorientador / psicólogo', why: 'Registra entrevistas y valoraciones, y define el plan de intervención.' },
  { cast: 'directorGrupo', name: 'Director de grupo', why: 'Primer contacto del estudiante; se comunica con la familia.' },
  { cast: 'coordinadorAcademico', name: 'Coordinador académico', why: 'Revisa la afectación académica y el riesgo de deserción.' },
  { cast: 'docenteApoyo', name: 'Docente de apoyo', why: 'Interviene cuando hay necesidades educativas especiales (PIAR).' },
  { cast: 'rector', name: 'Rector', why: 'Autoriza actuaciones y escala cuando la normativa lo exige.' },
] as const

/** Actuaciones obligatorias de ejemplo para el cierre (parámetro configurable del sistema; valores ficticios). */
export const MANDATORY = ['Valoración profesional', 'Plan de intervención', 'Comunicación con la familia', 'Sesión de seguimiento']

export const DEADLINE_DAYS = 5 // tiempo de respuesta de ejemplo (ficticio)

export type Period = 'Mes 1' | 'Mes 2' | 'Mes 3'
export const DASH: Record<Period, { estado: [string, number, string][]; categoria: [string, number][]; tiempos: [string, number][]; pendientes: number; alDia: number }> = {
  'Mes 1': {
    estado: [['Abiertos', 9, '#2A5DA8'], ['En seguimiento', 14, '#2B7F7C'], ['Escalados', 2, '#E27D5F'], ['Cerrados', 11, '#5DA687']],
    categoria: [['Acoso escolar', 8], ['Ciberacoso', 5], ['Convivencia', 12], ['Salud mental', 6], ['Deserción', 3], ['SPA', 2]],
    tiempos: [['Coord. convivencia', 1.5], ['Psicorientador', 3.2], ['Director de grupo', 2.1], ['Rector', 4.0]],
    pendientes: 7, alDia: 78,
  },
  'Mes 2': {
    estado: [['Abiertos', 6, '#2A5DA8'], ['En seguimiento', 17, '#2B7F7C'], ['Escalados', 3, '#E27D5F'], ['Cerrados', 15, '#5DA687']],
    categoria: [['Acoso escolar', 6], ['Ciberacoso', 7], ['Convivencia', 10], ['Salud mental', 8], ['Deserción', 2], ['SPA', 3]],
    tiempos: [['Coord. convivencia', 1.2], ['Psicorientador', 2.6], ['Director de grupo', 1.8], ['Rector', 3.1]],
    pendientes: 5, alDia: 84,
  },
  'Mes 3': {
    estado: [['Abiertos', 4, '#2A5DA8'], ['En seguimiento', 12, '#2B7F7C'], ['Escalados', 1, '#E27D5F'], ['Cerrados', 21, '#5DA687']],
    categoria: [['Acoso escolar', 5], ['Ciberacoso', 4], ['Convivencia', 9], ['Salud mental', 7], ['Deserción', 2], ['SPA', 1]],
    tiempos: [['Coord. convivencia', 1.0], ['Psicorientador', 2.2], ['Director de grupo', 1.5], ['Rector', 2.4]],
    pendientes: 3, alDia: 91,
  },
}
