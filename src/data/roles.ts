/** Roles de usuario (apartado 4.1.1 del documento), sintetizados sin alterar su sentido. */
export const ROLES = [
  {
    name: 'Coordinador de convivencia', short: 'Coord. convivencia', cast: 'coordinadorConvivencia',
    items: ['Revisa y analiza los casos reportados por los docentes', 'Clasifica el nivel de atención (leve, moderado, grave)', 'Define las primeras acciones, asigna responsables y deriva el caso', 'Sigue los tiempos de respuesta y administra el sistema'],
    acts: ['Clasificación del nivel de atención', 'Asignación de responsables', 'Derivación del caso', 'Seguimiento de tiempos de respuesta'],
  },
  {
    name: 'Coordinador académico', short: 'Coord. académico', cast: 'coordinadorAcademico',
    items: ['Sigue el desempeño académico del estudiante (asistencia, rendimiento, comportamiento)', 'Aporta observaciones académicas al expediente (p. ej., riesgo de deserción)', 'Registra recomendaciones o ajustes académicos derivados del caso'],
    acts: ['Observaciones académicas', 'Consulta del historial académico', 'Recomendaciones o ajustes académicos'],
  },
  {
    name: 'Psicorientador / psicólogo', short: 'Psicorientador', cast: 'psicorientador',
    items: ['Registra entrevistas y valoraciones profesionales', 'Define recomendaciones y plan de intervención', 'Registra sesiones de seguimiento y evolución', 'Realiza el cierre técnico con dictamen profesional'],
    acts: ['Entrevista y valoración profesional', 'Plan de intervención', 'Sesión de seguimiento', 'Notas y documentos de soporte'],
  },
  {
    name: 'Rector', short: 'Rector', cast: 'rector',
    items: ['Revisa el historial completo del expediente digital', 'Autoriza actuaciones administrativas o disciplinarias', 'Genera reportes para entidades externas y escala el caso cuando la normativa lo exige', 'Consulta indicadores consolidados de convivencia'],
    acts: ['Revisión del historial completo', 'Autorización de actuaciones', 'Escalamiento a autoridades superiores', 'Reporte para entidades externas'],
  },
  {
    name: 'Director de grupo', short: 'Director de grupo', cast: 'directorGrupo',
    items: ['Primer punto de contacto del estudiante dentro de su grupo', 'Reporta y sigue de cerca la situación del estudiante', 'Se comunica con acudientes o familia sobre el proceso', 'Aporta información contextual al expediente'],
    acts: ['Reporte de la situación', 'Comunicación con acudientes o familia', 'Información contextual del grupo'],
  },
  {
    name: 'Docente de apoyo', short: 'Docente de apoyo', cast: 'docenteApoyo',
    items: ['Seguimiento pedagógico de estudiantes con discapacidad o necesidades educativas especiales', 'Elabora y actualiza el PIAR (Decreto 1421 de 2017)', 'Registra ajustes razonables y estrategias pedagógicas', 'Aporta la perspectiva pedagógica, diferenciada de la clínica'],
    acts: ['Actualización del PIAR', 'Registro de ajustes razonables', 'Acompañamiento pedagógico'],
  },
] as const
