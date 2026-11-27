import type { Dispatch } from 'react'
import { ROLES } from '../data/roles'
import { MANDATORY } from './data'
import type { Action, SimState } from './state'

export interface Mission { step: string; text: string; cta: string; run: () => void; done?: boolean }

const ROLE_ORDER = [2, 4, 3, 0, 1, 5]

/** Qué debe hacer la persona ahora mismo y cómo hacerlo automáticamente. */
export function mission(s: SimState, d: Dispatch<Action>): Mission {
  if (s.done.every(Boolean)) return { step: '¡Listo!', text: 'Completaste los cuatro escenarios del simulador.', cta: 'Jugar de nuevo', run: () => d({ t: 'reset' }), done: true }
  if (s.scenario === 0) {
    switch (s.s1) {
      case 0: return { step: 'Escenario 1 · Paso 1 de 6', text: 'Recibe el reporte que trae el docente.', cta: 'Recibir reporte', run: () => { d({ t: 'step1', from: 0, to: 1, who: 'Docente de aula', text: 'Reporte recibido. Expediente creado con código único.' }) } }
      case 1: return { step: 'Escenario 1 · Paso 2 de 6', text: 'Lee los datos del caso y continúa a los antecedentes.', cta: 'Revisar antecedentes', run: () => { d({ t: 'step1', from: 1, to: 2, who: 'Coord. convivencia', text: 'Consulta de la información del caso y de los testigos.' }) } }
      case 2: return { step: 'Escenario 1 · Paso 3 de 6', text: 'Revisa el historial del estudiante.', cta: 'Identificar la situación', run: () => { d({ t: 'step1', from: 2, to: 3, who: 'Coord. convivencia', text: 'Revisión del historial del estudiante en el expediente.' }) } }
      case 3:
        if (!s.category) return { step: 'Escenario 1 · Paso 4 de 6', text: 'Elige la categoría del caso (por ejemplo, «Acoso escolar»).', cta: 'Elegir «Acoso escolar»', run: () => d({ t: 'category', v: 'Acoso escolar' }) }
        if (s.type !== 'II') return { step: 'Escenario 1 · Paso 4 de 6', text: 'Ahora elige el tipo de situación según las definiciones. Pista: es Tipo II.', cta: 'Elegir Tipo II', run: () => d({ t: 'type', v: 'II' }) }
        return { step: 'Escenario 1 · Paso 4 de 6', text: '¡Bien clasificado! Continúa para asignar responsables.', cta: 'Asignar responsables', run: () => { d({ t: 'step1', from: 3, to: 4, who: 'Coord. convivencia', text: `Clasificación: ${s.category} · Situación Tipo II (orientación normativa del sistema).` }) } }
      case 4:
        if (!s.assigned.length) return { step: 'Escenario 1 · Paso 5 de 6', text: 'Toca uno o varios responsables (por ejemplo, el psicorientador).', cta: 'Asignar al psicorientador', run: () => d({ t: 'assign', v: 'Psicorientador / psicólogo' }) }
        return { step: 'Escenario 1 · Paso 5 de 6', text: 'Responsables listos. Confirma la asignación.', cta: 'Confirmar asignación', run: () => { if (s.s1 === 4) { d({ t: 'status', v: 1, who: 'Coord. convivencia', text: `Actuaciones asignadas a: ${s.assigned.join(', ')}.` }); d({ t: 's1', v: 5 }) } } }
      default: return { step: 'Escenario 1 · Paso 6 de 6', text: 'Mira la línea de tiempo del expediente y pasa al escenario 2.', cta: 'Ir al escenario 2', run: () => { d({ t: 'complete', v: 0 }); d({ t: 'scenario', v: 1 }) } }
    }
  }
  if (s.scenario === 1) {
    const n = s.contributors.length
    if (n < 3) {
      const next = ROLE_ORDER.find((i) => !s.contributors.includes(ROLES[i].short))!
      const r = ROLES[next]
      return {
        step: `Escenario 2 · ${n} de 3 roles`, text: `Toca a un personaje y registra una actuación. Sugerido: ${r.name}.`, cta: `Registrar por ${r.short}`,
        run: () => { d({ t: 's2role', v: next }); d({ t: 'act', who: r.short, text: `${r.acts[0]} (registro demostrativo).` }) },
      }
    }
    return { step: 'Escenario 2 · completo', text: 'Tres roles ya actuaron sobre el mismo expediente. Pasa al seguimiento.', cta: 'Ir al escenario 3', run: () => { d({ t: 'complete', v: 1 }); d({ t: 'status', v: 2, who: 'Psicorientador', text: 'El caso entra en intervención con plan definido.' }); d({ t: 'scenario', v: 2 }) } }
  }
  if (s.scenario === 2) {
    if (s.status === 5) return { step: 'Escenario 3 · completo', text: 'Caso cerrado con todas las actuaciones obligatorias. Mira los indicadores.', cta: 'Ir al escenario 4', run: () => { d({ t: 'complete', v: 2 }); d({ t: 'scenario', v: 3 }) } }
    const hadAlert = s.events.some((e) => e.kind === 'alert')
    if (!hadAlert && !s.escalated) {
      const base = s.pendingSince ?? s.day
      const left = Math.max(0, 6 - (s.day - base))
      return { step: 'Escenario 3 · Paso 1 de 3', text: `Avanza los días para ver la alerta automática (faltan ${left}).`, cta: 'Avanzar un día', run: () => { if (s.pendingSince === null) d({ t: 'status', v: 3, who: 'Psicorientador', text: 'Inicio del seguimiento del caso.' }); d({ t: 'advanceDay' }) } }
    }
    const missing = MANDATORY.find((m) => !s.mandatory.includes(m))
    if (missing) return { step: 'Escenario 3 · Paso 2 de 3', text: `Registra las actuaciones obligatorias (o escala a rectoría). Falta: ${missing}.`, cta: `Registrar «${missing}»`, run: () => { if (s.status < 3) d({ t: 'status', v: 3, who: 'Psicorientador', text: 'Inicio del seguimiento del caso.' }); d({ t: 'mandatory', v: missing }) } }
    return { step: 'Escenario 3 · Paso 3 de 3', text: 'Todo registrado: ya puedes cerrar el caso.', cta: 'Cerrar caso', run: () => d({ t: 'close' }) }
  }
  const next = s.period === 'Mes 1' ? 'Mes 2' : s.period === 'Mes 2' ? 'Mes 3' : 'Mes 1'
  return { step: 'Escenario 4', text: 'Cambia de mes y observa cómo se mueven los indicadores (datos ficticios).', cta: `Ver ${next}`, run: () => { d({ t: 'period', v: next }); d({ t: 'complete', v: 3 }) } }
}
