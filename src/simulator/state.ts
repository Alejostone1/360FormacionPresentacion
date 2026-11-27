import { DEADLINE_DAYS, type Period } from './data'

export type EventKind = 'info' | 'act' | 'alert' | 'esc' | 'close'
export interface CaseEvent { id: number; day: number; who: string; text: string; kind: EventKind }

export interface SimState {
  scenario: 0 | 1 | 2 | 3
  done: [boolean, boolean, boolean, boolean]
  s1: number
  category: string | null
  type: string | null
  assigned: string[]
  s2role: number
  contributors: string[]
  day: number
  status: number // 0 registrado · 1 asignada · 2 intervención · 3 seguimiento · 4 escalado · 5 cerrado
  pendingSince: number | null
  alert: boolean
  escalated: boolean
  mandatory: string[]
  period: Period
  events: CaseEvent[]
  seq: number
}

export const initial: SimState = {
  scenario: 0, done: [false, false, false, false], s1: 0, category: null, type: null, assigned: [],
  s2role: 0, contributors: [], day: 1, status: 0, pendingSince: null, alert: false, escalated: false, mandatory: [],
  period: 'Mes 1', events: [], seq: 0,
}

export type Action =
  | { t: 'scenario'; v: SimState['scenario'] }
  | { t: 's1'; v: number }
  | { t: 'step1'; from: number; to: number; who?: string; text?: string }
  | { t: 'category'; v: string }
  | { t: 'type'; v: string }
  | { t: 'assign'; v: string }
  | { t: 's2role'; v: number }
  | { t: 'act'; who: string; text: string }
  | { t: 'advanceDay' }
  | { t: 'status'; v: number; who: string; text: string }
  | { t: 'mandatory'; v: string }
  | { t: 'escalate' }
  | { t: 'close' }
  | { t: 'period'; v: Period }
  | { t: 'complete'; v: number }
  | { t: 'log'; who: string; text: string; kind?: EventKind }
  | { t: 'reset' }

const push = (s: SimState, who: string, text: string, kind: EventKind = 'info'): SimState => ({
  ...s, seq: s.seq + 1, events: [...s.events, { id: s.seq + 1, day: s.day, who, text, kind }],
})

export function reducer(s: SimState, a: Action): SimState {
  switch (a.t) {
    case 'scenario': return { ...s, scenario: a.v }
    case 's1': return { ...s, s1: a.v }
    case 'step1': {
      if (s.s1 !== a.from) return s
      const n = a.text ? push(s, a.who ?? '', a.text) : s
      return { ...n, s1: a.to }
    }
    case 'category': return { ...s, category: a.v }
    case 'type': return { ...s, type: a.v }
    case 'assign': {
      const has = s.assigned.includes(a.v)
      return { ...s, assigned: has ? s.assigned.filter((x) => x !== a.v) : [...s.assigned, a.v] }
    }
    case 's2role': return { ...s, s2role: a.v }
    case 'act': {
      if (s.events.some((e) => e.who === a.who && e.text === a.text)) return s
      const n = push(s, a.who, a.text, 'act')
      return { ...n, contributors: s.contributors.includes(a.who) ? s.contributors : [...s.contributors, a.who] }
    }
    case 'advanceDay': {
      const day = s.day + 1
      const alert = s.pendingSince !== null && day - s.pendingSince > DEADLINE_DAYS && !s.alert
      const n = { ...s, day }
      return alert ? push({ ...n, alert: true }, 'Sistema', `Alerta automática: la actuación pendiente superó el tiempo de respuesta de ${DEADLINE_DAYS} días (parámetro de ejemplo).`, 'alert') : n
    }
    case 'status': {
      const n = push({ ...s, status: a.v, pendingSince: a.v === 1 || a.v === 3 ? s.day : s.pendingSince, alert: a.v === 2 ? false : s.alert }, a.who, a.text, 'act')
      return n
    }
    case 'mandatory': {
      if (s.mandatory.includes(a.v)) return s
      return push({ ...s, mandatory: [...s.mandatory, a.v], alert: false, pendingSince: s.day }, 'Responsable', `Actuación registrada: ${a.v}.`, 'act')
    }
    case 'escalate': if (s.escalated) return s
      return push({ ...s, escalated: true, status: 4, alert: false }, 'Rector', 'Caso escalado a rectoría con soporte documental generado.', 'esc')
    case 'close': if (s.status === 5) return s
      return push({ ...s, status: 5, pendingSince: null, alert: false }, 'Psicorientador', 'Cierre del caso: actuaciones obligatorias completas y resolución registrada.', 'close')
    case 'period': return { ...s, period: a.v }
    case 'complete': { const d = [...s.done] as SimState['done']; d[a.v] = true; return { ...s, done: d } }
    case 'log': return push(s, a.who, a.text, a.kind)
    case 'reset': return initial
  }
}
