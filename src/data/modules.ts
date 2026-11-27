import { Bell, BarChart3, FolderOpen, Scale, Timer, UserCog, type LucideIcon } from 'lucide-react'

export interface ModuleInfo {
  n: string
  name: string
  Icon: LucideIcon
  summary: string
  items: string[]
  note?: string
}

/** Alcance (capítulo 4 del documento). */
export const MODULES: ModuleInfo[] = [
  {
    n: '4.1', name: 'Usuarios y autenticación', Icon: UserCog,
    summary: 'Componente central de control de acceso: cada usuario accede solo a las funcionalidades de su rol.',
    items: [
      'Registro e inicio de sesión con credenciales institucionales',
      'Gestión de perfil personal (contacto, cargo, área de adscripción)',
      'Recuperación y cambio de contraseña con validación de seguridad',
      'Panel de control adaptado según el rol asignado',
      'Seis roles institucionales con distintos niveles de permiso',
    ],
  },
  {
    n: '4.2', name: 'Registro y gestión de casos', Icon: FolderOpen,
    summary: 'Ciclo de vida completo de cada situación, desde su creación hasta su cierre o escalamiento.',
    items: [
      'Expedientes digitales con código único de seguimiento',
      'Clasificación del caso por tipo (acoso escolar, ciberacoso, violencia, SPA, salud mental, deserción, entre otros)',
      'Registro de datos del estudiante involucrado y de posibles testigos',
      'Adjuntar documentos, evidencias y soportes al expediente',
      'Ningún caso queda bajo la gestión exclusiva de un único rol',
    ],
  },
  {
    n: '4.3', name: 'Normativa y generación de informes', Icon: Scale,
    summary: 'Base de conocimiento institucional que orienta al actor a cargo de cada etapa.',
    items: [
      'Consulta de la normativa: Ley 1620 de 2013, Decreto 1965 de 2013, Decreto 1421 de 2017 y protocolos institucionales',
      'Identificación automática del tipo de caso y de la normativa aplicable',
      'Guías de actuación según el rol de la etapa activa',
      'Informe estructurado del caso y exportación en PDF',
    ],
  },
  {
    n: '4.4', name: 'Seguimiento y escalamiento', Icon: Timer,
    summary: 'Controla el avance del caso: qué actuaciones se registraron y cuáles siguen pendientes.',
    items: [
      'Registro de nuevas actuaciones o aportes sobre un caso existente',
      'Actuaciones pendientes y actor responsable de cada una',
      'Alertas automáticas cuando una actuación excede el tiempo de respuesta',
      'Escalamiento a rectoría o entidades externas con soporte documental',
      'Cierre condicionado a las actuaciones obligatorias e historial completo',
    ],
  },
  {
    n: '4.5', name: 'Reportes e indicadores', Icon: BarChart3,
    summary: 'Información estadística para el análisis institucional y la toma de decisiones.',
    items: [
      'Dashboard con indicadores de convivencia escolar',
      'Reportes por tipo de caso, grado, jornada, período, estado y actor',
      'Análisis de tendencias, reincidencia y patrones para intervención preventiva',
      'Indicadores de participación y tiempos de respuesta por rol',
      'Exportación en PDF y Excel con filtrado avanzado',
    ],
  },
  {
    n: '4.6', name: 'Notificaciones y comunicación', Icon: Bell,
    summary: 'Solo se presentan las funciones de notificación respaldadas por otros apartados del documento.',
    items: [
      'Notificaciones personalizadas por tipo de caso y estado (apartado 4.1)',
      'Alertas automáticas por vencimiento del tiempo de respuesta (apartado 4.4)',
    ],
    note: 'Inconsistencia identificada: en el documento, el apartado 4.6 se titula «Notificaciones y Comunicación», pero su descripción repite las funcionalidades del módulo de Reportes e Indicadores. No se agregan funciones no documentadas.',
  },
]
