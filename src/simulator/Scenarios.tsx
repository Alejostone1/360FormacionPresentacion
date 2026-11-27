import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Clock, FastForward, Lock, ShieldAlert, Sparkles } from 'lucide-react'
import type { Dispatch, ReactNode } from 'react'
import { ROLES } from '../data/roles'
import { ASSIGNABLE, CASE, CATEGORIES, DASH, DEADLINE_DAYS, HISTORY, MANDATORY, TYPES, type Period } from './data'
import type { Action, SimState } from './state'

const E = [0.22, 1, 0.36, 1] as const
type P = { s: SimState; d: Dispatch<Action> }

export function GameButton({ children, onClick, tone = 'teal', disabled = false, big = false }: { children: ReactNode; onClick: () => void; tone?: 'teal' | 'navy' | 'amber' | 'coral' | 'ghost'; disabled?: boolean; big?: boolean }) {
  const bg = { teal: 'bg-teal text-white shadow-[0_8px_0_#1F5F5D]', navy: 'bg-navy text-white shadow-[0_8px_0_#0B1E31]', amber: 'bg-amber text-navy shadow-[0_8px_0_#B97A1C]', coral: 'bg-coral-ink text-white shadow-[0_8px_0_#A9533A]', ghost: 'bg-white text-navy shadow-[0_8px_0_#D5CCBD]' }[tone]
  return (
    <motion.button type="button" onClick={onClick} disabled={disabled}
      className={`pointer-events-auto inline-flex items-center gap-3 rounded-full font-display font-extrabold transition disabled:cursor-not-allowed disabled:opacity-40 ${big ? 'px-10 py-5 text-[26px]' : 'px-7 py-3.5 text-[21px]'} ${bg}`}
      whileHover={disabled ? undefined : { y: -4, scale: 1.03 }} whileTap={disabled ? undefined : { y: 6, boxShadow: '0 2px 0 rgba(0,0,0,.2)' }}>
      {children}
    </motion.button>
  )
}

const Panel = ({ children, className = '', k }: { children: ReactNode; className?: string; k?: string | number }) => (
  <motion.div key={k} className={`float-card pointer-events-auto px-8 py-7 ${className}`} initial={{ opacity: 0, y: 40, scale: 0.92, rotateX: 12 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
    exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ duration: 0.5, ease: E }} style={{ transformPerspective: 1200 }}>
    {children}
  </motion.div>
)

/* ───────────── Escenario 1 · Reporte de convivencia ───────────── */
const S1 = ['Recibir', 'Consultar', 'Antecedentes', 'Tipo', 'Asignar', 'Evolución']

export function Scenario1({ s, d }: P) {
  const typeOk = s.type === 'II'
  return (
    <div className="pointer-events-none absolute inset-0 p-6">
      <div className="pointer-events-auto flex flex-wrap items-center gap-2">
        {S1.map((t, i) => (
          <motion.span key={t} className="flex items-center gap-2 rounded-full px-4 py-2 font-display text-[18px] font-extrabold shadow-sm"
            animate={{ backgroundColor: i < s.s1 ? '#5DA687' : i === s.s1 ? '#15324F' : 'rgba(255,255,255,.85)', color: i <= s.s1 ? '#FFFFFF' : '#6B7C8F', scale: i === s.s1 ? 1.08 : 1 }}>
            {i < s.s1 ? <Check size={17} /> : <span className="tabular">{i + 1}</span>} {t}
          </motion.span>
        ))}
      </div>
      <div className="absolute bottom-6 left-6 w-[650px]">
        <AnimatePresence mode="wait">
          {s.s1 === 0 && (
            <Panel k="0">
              <p className="eyebrow !text-[16px] !text-coral-ink">Paso 1 · Recibir el reporte</p>
              <h4 className="mt-2 font-display text-[38px] font-extrabold leading-tight text-navy">Un docente llega con un reporte de convivencia</h4>
              <p className="mt-3 text-[22px] leading-snug text-ink">El sistema crea un expediente digital con código único de seguimiento.</p>
              <div className="mt-6"><GameButton big onClick={() => { d({ t: 'step1', from: 0, to: 1, who: 'Docente de aula', text: 'Reporte recibido. Expediente creado con código único.' }) }}>Recibir reporte <ArrowRight /></GameButton></div>
            </Panel>
          )}
          {s.s1 === 1 && (
            <Panel k="1">
              <p className="eyebrow !text-[16px]">Paso 2 · Consultar la información</p>
              <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
                {[['Código', CASE.code], ['Estudiante', CASE.student], ['Grado', CASE.grade], ['Testigos', CASE.witnesses]].map(([k, v]) => (
                  <div key={k}><p className="font-grotesk text-[14px] font-bold uppercase tracking-[0.18em] text-muted">{k}</p><p className="font-display text-[21px] font-bold text-navy">{v}</p></div>
                ))}
              </div>
              <p className="mt-4 rounded-[20px] bg-sky/80 px-5 py-3 text-[20px] leading-snug text-ink">{CASE.description}</p>
              <div className="mt-5"><GameButton onClick={() => { d({ t: 'step1', from: 1, to: 2, who: 'Coord. convivencia', text: 'Consulta de la información del caso y de los testigos.' }) }}>Revisar antecedentes <ArrowRight size={20} /></GameButton></div>
            </Panel>
          )}
          {s.s1 === 2 && (
            <Panel k="2">
              <p className="eyebrow !text-[16px]">Paso 3 · Revisar antecedentes</p>
              <div className="mt-4 space-y-3">
                {HISTORY.map((h, i) => (
                  <motion.div key={h.when} className="flex gap-4 rounded-[20px] bg-white/90 px-5 py-3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.15 }}>
                    <Clock size={24} className="mt-0.5 shrink-0 text-teal" />
                    <p className="text-[20px] leading-snug text-ink"><b className="font-display text-navy">{h.when}.</b> {h.what}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5"><GameButton onClick={() => { d({ t: 'step1', from: 2, to: 3, who: 'Coord. convivencia', text: 'Revisión del historial del estudiante en el expediente.' }) }}>Identificar la situación <ArrowRight size={20} /></GameButton></div>
            </Panel>
          )}
          {s.s1 === 3 && (
            <Panel k="3" className="!w-[1000px]">
              <p className="eyebrow !text-[16px]">Paso 4 · Identificar la situación</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <motion.button key={c} onClick={() => d({ t: 'category', v: c })} whileTap={{ scale: 0.92 }} className={`rounded-full px-5 py-2.5 font-display text-[19px] font-bold transition ${s.category === c ? 'bg-navy text-white' : 'bg-white text-navy hover:bg-sky'}`}>{c}</motion.button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {TYPES.map((t) => (
                  <motion.button key={t.id} onClick={() => d({ t: 'type', v: t.id })} whileHover={{ y: -6, rotate: -1 }} whileTap={{ scale: 0.95 }}
                    className={`rounded-[24px] px-5 py-4 text-left transition ${s.type === t.id ? 'bg-teal text-white ring-4 ring-mint' : 'bg-white text-ink'}`}>
                    <p className="font-display text-[26px] font-extrabold">{t.t}</p>
                    <p className="mt-1 text-[17px] leading-snug opacity-90">{t.d}</p>
                  </motion.button>
                ))}
              </div>
              <AnimatePresence>
                {s.type && (
                  <motion.p className={`mt-4 flex gap-3 rounded-[18px] px-5 py-3 text-[19px] leading-snug text-ink ${typeOk ? 'bg-mint' : 'bg-butter'}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Sparkles size={22} className="mt-0.5 shrink-0 text-teal" />
                    {typeOk ? '¡Correcto! Coincide con la definición del documento: acoso y ciberacoso repetitivos que no constituyen delito.' : 'Revise la definición: según el documento, el bullying y el ciberacoso repetitivos que no constituyen delito corresponden al Tipo II.'}
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="mt-4"><GameButton disabled={!s.category || !typeOk} onClick={() => { d({ t: 'step1', from: 3, to: 4, who: 'Coord. convivencia', text: `Clasificación: ${s.category} · Situación Tipo II (orientación normativa del sistema).` }) }}>Asignar responsables <ArrowRight size={20} /></GameButton></div>
            </Panel>
          )}
          {s.s1 === 4 && (
            <Panel k="4" className="!w-[1000px]">
              <p className="eyebrow !text-[16px]">Paso 5 · Asignar responsables</p>
              <p className="mt-1 text-[19px] text-muted">Elija uno o varios: entrarán caminando a la oficina.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {ASSIGNABLE.map((a) => {
                  const on = s.assigned.includes(a.name)
                  return (
                    <motion.button key={a.name} onClick={() => d({ t: 'assign', v: a.name })} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }}
                      className={`flex items-start gap-3 rounded-[22px] px-5 py-3 text-left transition ${on ? 'bg-teal text-white' : 'bg-white text-ink'}`}>
                      <span className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full ${on ? 'bg-white text-teal' : 'border-2 border-navy/20'}`}>{on && <Check size={16} />}</span>
                      <span><span className="block font-display text-[20px] font-extrabold">{a.name}</span><span className="block text-[16px] leading-snug opacity-85">{a.why}</span></span>
                    </motion.button>
                  )
                })}
              </div>
              <div className="mt-5"><GameButton disabled={!s.assigned.length} onClick={() => { if (s.s1 === 4) { d({ t: 'status', v: 1, who: 'Coord. convivencia', text: `Actuaciones asignadas a: ${s.assigned.join(', ')}.` }); d({ t: 's1', v: 5 }) } }}>Ver la evolución <ArrowRight size={20} /></GameButton></div>
            </Panel>
          )}
          {s.s1 === 5 && (
            <Panel k="5">
              <p className="eyebrow !text-[16px] !text-sage-ink">Paso 6 · Evolución del expediente</p>
              <h4 className="mt-2 font-display text-[36px] font-extrabold leading-tight text-navy">El caso ya no depende de una sola persona</h4>
              <p className="mt-3 text-[21px] leading-snug text-ink">Cada paso quedó registrado con su responsable en la línea de tiempo.</p>
              <div className="mt-6"><GameButton tone="amber" big onClick={() => { d({ t: 'complete', v: 0 }); d({ t: 'scenario', v: 1 }) }}>Escenario 2 <ArrowRight /></GameButton></div>
            </Panel>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ───────────── Escenario 2 · Intervención institucional ───────────── */
export function Scenario2({ s, d }: P) {
  const r = ROLES[s.s2role]
  const n = s.contributors.length
  return (
    <div className="pointer-events-none absolute inset-0 p-6">
      <div className="flex items-start justify-between">
        <div className="pointer-events-auto rounded-[24px] bg-white/80 px-6 py-4 backdrop-blur">
          <p className="eyebrow !text-[16px]">Escenario 2 · Intervención</p>
          <p className="mt-1 text-[20px] text-ink">Toque un personaje y registre sus actuaciones.</p>
        </div>
        <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/85 px-5 py-3 font-display text-[20px] font-extrabold text-navy">
          {ROLES.map((x) => <motion.span key={x.name} className="h-4 w-4 rounded-full" animate={{ backgroundColor: s.contributors.includes(x.short) ? '#5DA687' : 'rgba(21,50,79,.15)', scale: s.contributors.includes(x.short) ? [1, 1.5, 1] : 1 }} />)}
          <span className="ml-2">{n}/6 roles</span>
        </div>
      </div>
      <div className="absolute bottom-6 left-6 right-6">
        <AnimatePresence mode="wait">
          <Panel k={s.s2role}>
            <div className="flex gap-8">
              <div className="w-[38%]">
                <p className="font-display text-[34px] font-extrabold leading-tight text-navy">{r.name}</p>
                <p className="mt-2 text-[19px] leading-snug text-ink">{r.items[0]}.</p>
              </div>
              <div className="flex-1">
                <p className="font-grotesk text-[14px] font-bold uppercase tracking-[0.2em] text-muted">Actuaciones que puede registrar</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {r.acts.map((a) => {
                    const done = s.events.some((e) => e.who === r.short && e.text.startsWith(a))
                    return (
                      <motion.button key={a} disabled={done} whileHover={{ y: -3 }} whileTap={{ scale: 0.9 }} onClick={() => d({ t: 'act', who: r.short, text: `${a} (registro demostrativo).` })}
                        className={`flex items-center gap-2 rounded-full px-5 py-3 font-display text-[19px] font-bold shadow-sm transition ${done ? 'bg-mint text-teal' : 'bg-white text-navy hover:bg-sky'}`}>
                        {done ? <Check size={18} /> : <span className="text-[22px] text-teal">+</span>} {a}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <p className="text-[18px] text-muted">Registre actuaciones de al menos 3 roles para continuar.</p>
              <GameButton tone="amber" disabled={n < 3} onClick={() => { d({ t: 'complete', v: 1 }); d({ t: 'status', v: 2, who: 'Psicorientador', text: 'El caso entra en intervención con plan definido.' }); d({ t: 'scenario', v: 2 }) }}>Escenario 3 <ArrowRight size={20} /></GameButton>
            </div>
          </Panel>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ───────────── Escenario 3 · Seguimiento y escalamiento ───────────── */
const TRACK = ['Registrado', 'Asignado', 'Intervención', 'Seguimiento', 'Escalamiento', 'Cierre']
export function Scenario3({ s, d }: P) {
  const canClose = MANDATORY.every((m) => s.mandatory.includes(m)) && s.status !== 5
  const elapsed = s.pendingSince !== null ? s.day - s.pendingSince : 0
  const pos = s.status === 5 ? 5 : s.escalated ? 4 : Math.max(s.status, 0)
  return (
    <div className="pointer-events-none absolute inset-0 p-6">
      <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 backdrop-blur">
        {TRACK.map((t, i) => (
          <motion.span key={t} className="flex items-center gap-2 rounded-full px-4 py-2 font-display text-[17px] font-extrabold"
            animate={{ backgroundColor: i <= pos ? (i === 4 ? '#E27D5F' : '#2B7F7C') : 'rgba(255,255,255,0)', color: i <= pos ? '#FFF' : '#6B7C8F', scale: i === pos ? 1.1 : 1 }}>
            {i < pos ? <Check size={16} /> : null}{t}
          </motion.span>
        ))}
      </div>
      <AnimatePresence>
        {s.alert && (
          <motion.div className="pointer-events-auto absolute right-6 top-24 flex w-[460px] gap-3 rounded-[24px] bg-butter px-6 py-4 shadow-xl" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0, scale: [1, 1.03, 1] }} exit={{ opacity: 0 }} transition={{ scale: { repeat: Infinity, duration: 1.2 } }}>
            <ShieldAlert size={30} className="shrink-0 text-amber-ink" />
            <p className="text-[19px] leading-snug text-ink"><b>Alerta automática.</b> La actuación pendiente superó el tiempo de respuesta. Registre la actuación o escale el caso.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-5">
        <Panel>
          <div className="flex items-center gap-6">
            <div className="relative h-[130px] w-[130px] shrink-0">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                <circle cx="50" cy="50" r="42" fill="none" stroke="#15324F" strokeOpacity=".08" strokeWidth="11" />
                <motion.circle cx="50" cy="50" r="42" fill="none" stroke={s.alert ? '#E9A23B' : '#2B7F7C'} strokeWidth="11" strokeLinecap="round" animate={{ pathLength: Math.min(elapsed / DEADLINE_DAYS, 1) }} />
              </svg>
              <p className="absolute inset-0 grid place-items-center font-display text-[36px] font-extrabold text-navy">{elapsed}</p>
            </div>
            <div>
              <p className="font-display text-[26px] font-extrabold text-navy">Reloj del caso</p>
              <p className="text-[18px] leading-snug text-muted">días desde la última actuación pendiente · límite de ejemplo: {DEADLINE_DAYS}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <GameButton tone="ghost" disabled={s.status === 5} onClick={() => d({ t: 'advanceDay' })}><FastForward size={20} /> Avanzar un día</GameButton>
            <GameButton tone="coral" disabled={s.escalated || s.status === 5} onClick={() => d({ t: 'escalate' })}>Escalar a rectoría</GameButton>
          </div>
        </Panel>
        <Panel>
          <p className="font-display text-[24px] font-extrabold text-navy">Actuaciones obligatorias para cerrar</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {MANDATORY.map((m) => {
              const ok = s.mandatory.includes(m)
              return (
                <motion.button key={m} disabled={ok || s.status === 5} whileTap={{ scale: 0.94 }} onClick={() => { if (s.status < 3) d({ t: 'status', v: 3, who: 'Psicorientador', text: 'Inicio del seguimiento del caso.' }); d({ t: 'mandatory', v: m }) }}
                  className={`flex items-center gap-3 rounded-[18px] px-4 py-3 text-left font-display text-[18px] font-bold ${ok ? 'bg-mint text-teal' : 'bg-white text-navy hover:bg-sky'}`}>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${ok ? 'bg-teal text-white' : 'border-2 border-navy/20'}`}>{ok && <Check size={15} />}</span>{m}
                </motion.button>
              )
            })}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <GameButton tone={canClose ? 'teal' : 'ghost'} disabled={!canClose} onClick={() => d({ t: 'close' })}>{canClose ? <Check size={20} /> : <Lock size={20} />} Cerrar caso</GameButton>
            {s.status === 5 && <GameButton tone="amber" onClick={() => { d({ t: 'complete', v: 2 }); d({ t: 'scenario', v: 3 }) }}>Escenario 4 <ArrowRight size={20} /></GameButton>}
          </div>
        </Panel>
      </div>
    </div>
  )
}

/* ───────────── Escenario 4 · Panel de indicadores ───────────── */
export function Scenario4({ s, d }: P) {
  const data = DASH[s.period]
  const maxCat = Math.max(...data.categoria.map((c) => c[1]))
  return (
    <div className="pointer-events-none absolute inset-0 p-6">
      <div className="flex items-start justify-between">
        <div className="pointer-events-auto rounded-[24px] bg-white/80 px-6 py-4 backdrop-blur">
          <p className="eyebrow !text-[16px]">Escenario 4 · Casos por estado</p>
          <p className="mt-1 rounded-full bg-butter px-3 py-1 text-[16px] font-semibold text-ink">Datos ficticios con fines demostrativos</p>
        </div>
        <div className="pointer-events-auto flex gap-2 rounded-full bg-white/85 p-2">
          {(['Mes 1', 'Mes 2', 'Mes 3'] as Period[]).map((p) => (
            <motion.button key={p} whileTap={{ scale: 0.9 }} onClick={() => { d({ t: 'period', v: p }); d({ t: 'complete', v: 3 }) }} className={`rounded-full px-6 py-2.5 font-display text-[20px] font-extrabold transition ${s.period === p ? 'bg-navy text-white' : 'text-navy hover:bg-sky'}`}>{p}</motion.button>
          ))}
        </div>
      </div>
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-[1.3fr_1fr_0.6fr] gap-5">
        <Panel>
          <p className="font-display text-[22px] font-extrabold text-navy">Casos por categoría</p>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {data.categoria.map(([k, v], i) => (
              <div key={k}>
                <div className="flex justify-between text-[17px] text-ink"><span>{k}</span><b className="tabular">{v}</b></div>
                <div className="mt-1 h-3.5 rounded-full bg-navy/5"><motion.div className="h-full rounded-full" style={{ background: ['#2A5DA8', '#7C6BC4', '#2B7F7C', '#5DA687', '#E9A23B', '#E27D5F'][i] }} animate={{ width: `${(v / maxCat) * 100}%` }} transition={{ duration: 0.8, ease: E }} /></div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <p className="font-display text-[22px] font-extrabold text-navy">Tiempo de respuesta (días)</p>
          <div className="mt-3 flex h-[110px] items-end justify-between gap-3">
            {data.tiempos.map(([k, v]) => (
              <div key={k} className="flex flex-1 flex-col items-center">
                <span className="font-display text-[17px] font-bold tabular text-navy">{v.toLocaleString('es-CO')}</span>
                <motion.div className="w-full rounded-t-[12px] bg-gradient-to-t from-teal to-sage" animate={{ height: (v / 4.2) * 75 }} transition={{ duration: 0.8, ease: E }} />
                <span className="mt-1 text-center text-[13px] leading-tight text-muted">{k}</span>
              </div>
            ))}
          </div>
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel className="!py-4 text-center"><motion.p key={data.pendientes} className="font-display text-[50px] font-extrabold leading-none text-coral-ink" initial={{ scale: 0.4 }} animate={{ scale: 1 }}>{data.pendientes}</motion.p><p className="text-[16px] text-muted">pendientes</p></Panel>
          <Panel className="!py-4 text-center"><motion.p key={data.alDia} className="font-display text-[50px] font-extrabold leading-none text-teal" initial={{ scale: 0.4 }} animate={{ scale: 1 }}>{data.alDia}%</motion.p><p className="text-[16px] text-muted">al día</p></Panel>
        </div>
      </div>
    </div>
  )
}
