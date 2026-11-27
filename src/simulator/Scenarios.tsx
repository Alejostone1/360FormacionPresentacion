import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Bell, Check, Clock, FastForward, Lock, ShieldAlert, Sparkles } from 'lucide-react'
import type { Dispatch, ReactNode } from 'react'
import { CAST, Person } from '../components/illustrations/Person'
import { Room } from '../components/illustrations/Room'
import { CaseFolder } from '../components/illustrations/School'
import { ROLES } from '../data/roles'
import { ASSIGNABLE, CASE, CATEGORIES, DASH, DEADLINE_DAYS, HISTORY, MANDATORY, TYPES, type Period } from './data'
import type { Action, SimState } from './state'

const E = [0.22, 1, 0.36, 1] as const
type P = { s: SimState; d: Dispatch<Action> }

export function GameButton({ children, onClick, tone = 'teal', disabled = false, big = false }: { children: ReactNode; onClick: () => void; tone?: 'teal' | 'navy' | 'amber' | 'coral' | 'ghost'; disabled?: boolean; big?: boolean }) {
  const bg = { teal: 'bg-teal text-white shadow-[0_8px_0_#1F5F5D]', navy: 'bg-navy text-white shadow-[0_8px_0_#0B1E31]', amber: 'bg-amber text-navy shadow-[0_8px_0_#B97A1C]', coral: 'bg-coral text-white shadow-[0_8px_0_#A9533A]', ghost: 'bg-white text-navy shadow-[0_8px_0_#D5CCBD]' }[tone]
  return (
    <motion.button type="button" onClick={onClick} disabled={disabled}
      className={`inline-flex items-center gap-3 rounded-full font-display font-extrabold transition disabled:cursor-not-allowed disabled:opacity-40 ${big ? 'px-9 py-4 text-[22px]' : 'px-6 py-3 text-[18px]'} ${bg}`}
      whileHover={disabled ? undefined : { y: -3 }} whileTap={disabled ? undefined : { y: 6, boxShadow: '0 2px 0 rgba(0,0,0,.2)' }}>
      {children}
    </motion.button>
  )
}

const Bubble = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.div className={`float-card px-7 py-6 ${className}`} initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.96 }} transition={{ duration: 0.45, ease: E }}>
    {children}
  </motion.div>
)

/* ───────────── Escenario 1 · Reporte de convivencia ───────────── */
const S1 = ['Recibir', 'Consultar', 'Antecedentes', 'Tipo de situación', 'Asignar', 'Evolución']

export function Scenario1({ s, d }: P) {
  const go = (n: number) => d({ t: 's1', v: n })
  const typeOk = s.type === 'II'
  return (
    <div className="relative flex h-full flex-col">
      <div className="flex items-center gap-2">
        {S1.map((t, i) => (
          <div key={t} className="flex items-center gap-2">
            <motion.span className="flex items-center gap-2 rounded-full px-4 py-2 font-display text-[15px] font-extrabold"
              animate={{ backgroundColor: i < s.s1 ? '#5DA687' : i === s.s1 ? '#15324F' : 'rgba(255,255,255,.7)', color: i <= s.s1 ? '#FFFFFF' : '#6B7C8F' }}>
              {i < s.s1 ? <Check size={15} /> : <span className="tabular">{i + 1}</span>} {t}
            </motion.span>
            {i < S1.length - 1 && <span className="h-[2px] w-4 rounded bg-navy/15" />}
          </div>
        ))}
      </div>

      <div className="relative mt-6 flex flex-1 gap-8">
        {/* Escena con personajes */}
        <div className="relative w-[420px] shrink-0">
          <div className="absolute bottom-0 left-0"><Room width={420} height={535} screen={s.s1 >= 1} /></div>
          <motion.div className="walk absolute bottom-[40px]" initial={{ left: -140 }} animate={{ left: s.s1 === 0 ? 10 : 40 }} transition={{ duration: 2.2, ease: 'easeOut' }}>
            <Person look={CAST.docente} height={300} pose={s.s1 === 0 ? 'walk' : 'talk'} talking={s.s1 === 0} />
          </motion.div>
          <div className="absolute bottom-[40px] right-[30px]">
            <Person look={CAST.coordinadorConvivencia} height={320} flip pose={s.s1 >= 4 ? 'point' : 'stand'} talking={s.s1 > 0} />
          </div>
          <AnimatePresence>
            {s.s1 === 0 && (
              <motion.div className="chip absolute right-6 top-[230px] flex items-center gap-2 px-4 py-2" initial={{ scale: 0, y: 20 }} animate={{ scale: 1, y: [0, -8, 0] }} exit={{ scale: 0 }} transition={{ y: { repeat: Infinity, duration: 1.4 } }}>
                <Bell size={18} className="text-coral" /><span className="font-display text-[15px] font-extrabold text-navy">Nuevo reporte</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative flex-1">
          <AnimatePresence mode="wait">
            {s.s1 === 0 && (
              <Bubble key="0">
                <p className="eyebrow !text-coral">Paso 1 · Recibir el reporte</p>
                <h4 className="mt-2 font-display text-[34px] font-extrabold leading-tight text-navy">Un docente reporta una situación de convivencia</h4>
                <p className="mt-3 text-[19px] leading-snug text-ink">El docente registra lo que observó. El sistema crea un expediente digital con código único de seguimiento.</p>
                <div className="mt-6"><GameButton big onClick={() => { d({ t: 'log', who: 'Docente de aula', text: 'Reporte recibido. Expediente creado con código único.' }); go(1) }}>Recibir reporte <ArrowRight /></GameButton></div>
              </Bubble>
            )}
            {s.s1 === 1 && (
              <Bubble key="1">
                <p className="eyebrow">Paso 2 · Consultar la información</p>
                <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-[17px]">
                  {[['Código', CASE.code], ['Estudiante', CASE.student], ['Grado', CASE.grade], ['Reporta', CASE.reporter], ['Testigos', CASE.witnesses], ['Fecha', CASE.date]].map(([k, v]) => (
                    <div key={k}><p className="font-grotesk text-[12px] font-bold uppercase tracking-[0.2em] text-muted">{k}</p><p className="font-display font-bold text-navy">{v}</p></div>
                  ))}
                </div>
                <p className="mt-4 rounded-[18px] bg-sky/70 px-4 py-3 text-[17px] leading-snug text-ink">{CASE.description}</p>
                <div className="mt-5"><GameButton onClick={() => { d({ t: 'log', who: 'Coord. convivencia', text: 'Consulta de la información del caso y de los testigos.' }); go(2) }}>Revisar antecedentes <ArrowRight size={18} /></GameButton></div>
              </Bubble>
            )}
            {s.s1 === 2 && (
              <Bubble key="2">
                <p className="eyebrow">Paso 3 · Revisar antecedentes</p>
                <div className="mt-4 space-y-3">
                  {HISTORY.map((h, i) => (
                    <motion.div key={h.when} className="flex gap-4 rounded-[18px] bg-white/80 px-4 py-3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.12 }}>
                      <Clock size={20} className="mt-0.5 shrink-0 text-teal" />
                      <p className="text-[17px] leading-snug text-ink"><b className="font-display text-navy">{h.when}.</b> {h.what}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5"><GameButton onClick={() => { d({ t: 'log', who: 'Coord. convivencia', text: 'Revisión del historial del estudiante en el expediente.' }); go(3) }}>Identificar la situación <ArrowRight size={18} /></GameButton></div>
              </Bubble>
            )}
            {s.s1 === 3 && (
              <Bubble key="3">
                <p className="eyebrow">Paso 4 · Identificar el tipo de situación</p>
                <p className="mt-2 text-[16px] text-muted">Categoría del caso</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button key={c} onClick={() => d({ t: 'category', v: c })} className={`rounded-full px-4 py-2 font-display text-[16px] font-bold transition ${s.category === c ? 'bg-navy text-white' : 'bg-white text-navy hover:bg-sky'}`}>{c}</button>
                  ))}
                </div>
                <p className="mt-4 text-[16px] text-muted">Clasificación según las definiciones del documento</p>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {TYPES.map((t) => (
                    <motion.button key={t.id} onClick={() => d({ t: 'type', v: t.id })} whileHover={{ y: -4 }}
                      className={`rounded-[22px] px-4 py-3 text-left transition ${s.type === t.id ? 'bg-teal text-white ring-4 ring-mint' : 'bg-white text-ink'}`}>
                      <p className="font-display text-[20px] font-extrabold">{t.t}</p>
                      <p className="mt-1 text-[14px] leading-snug opacity-90">{t.d}</p>
                    </motion.button>
                  ))}
                </div>
                <AnimatePresence>
                  {s.type && (
                    <motion.p className={`mt-4 flex gap-2 rounded-[16px] px-4 py-3 text-[16px] leading-snug ${typeOk ? 'bg-mint text-ink' : 'bg-butter text-ink'}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                      <Sparkles size={18} className="mt-0.5 shrink-0 text-teal" />
                      {typeOk ? 'Coincide con la definición: acoso y ciberacoso repetitivos que no constituyen delito.' : 'Revise la definición: según el documento, el bullying y el ciberacoso repetitivos que no constituyen delito corresponden al Tipo II.'}
                    </motion.p>
                  )}
                </AnimatePresence>
                <div className="mt-4"><GameButton disabled={!s.category || !typeOk} onClick={() => { d({ t: 'log', who: 'Coord. convivencia', text: `Clasificación: ${s.category} · Situación Tipo II (orientación normativa del sistema).` }); go(4) }}>Asignar responsables <ArrowRight size={18} /></GameButton></div>
              </Bubble>
            )}
            {s.s1 === 4 && (
              <Bubble key="4">
                <p className="eyebrow">Paso 5 · Asignar responsables</p>
                <p className="mt-2 text-[16px] text-muted">El coordinador de convivencia deriva el caso según corresponda. Elija uno o varios responsables.</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {ASSIGNABLE.map((a) => {
                    const on = s.assigned.includes(a.name)
                    return (
                      <motion.button key={a.name} onClick={() => d({ t: 'assign', v: a.name })} whileHover={{ scale: 1.02 }}
                        className={`flex items-center gap-3 rounded-[22px] px-3 py-2 text-left transition ${on ? 'bg-teal text-white' : 'bg-white text-ink'}`}>
                        <span className="h-[62px] w-[42px] shrink-0 overflow-hidden"><Person look={CAST[a.cast]} height={92} /></span>
                        <span><span className="block font-display text-[16px] font-extrabold">{a.name}</span><span className="block text-[13px] leading-snug opacity-85">{a.why}</span></span>
                      </motion.button>
                    )
                  })}
                </div>
                <div className="mt-5"><GameButton disabled={!s.assigned.length} onClick={() => { d({ t: 'status', v: 1, who: 'Coord. convivencia', text: `Actuaciones asignadas a: ${s.assigned.join(', ')}.` }); go(5) }}>Ver evolución del expediente <ArrowRight size={18} /></GameButton></div>
              </Bubble>
            )}
            {s.s1 === 5 && (
              <Bubble key="5">
                <p className="eyebrow !text-sage">Paso 6 · Evolución del expediente</p>
                <h4 className="mt-2 font-display text-[32px] font-extrabold leading-tight text-navy">El caso ya no depende de una sola persona</h4>
                <p className="mt-3 text-[18px] leading-snug text-ink">El expediente registra cada paso con su responsable. A la derecha se ve la línea de tiempo construida en este escenario.</p>
                <div className="mt-5 flex items-center gap-4">
                  <motion.div animate={{ rotate: [0, -6, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}><CaseFolder size={90} tone="#5DA687" /></motion.div>
                  <GameButton tone="amber" big onClick={() => { d({ t: 'complete', v: 0 }); d({ t: 'scenario', v: 1 }) }}>Escenario 2: intervención <ArrowRight /></GameButton>
                </div>
              </Bubble>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escenario 2 · Intervención institucional ───────────── */
export function Scenario2({ s, d }: P) {
  const r = ROLES[s.s2role]
  const n = s.contributors.length
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-end justify-between">
        <div>
          <p className="eyebrow">Escenario 2 · Intervención institucional</p>
          <p className="mt-1 text-[18px] text-ink">Elija un rol y registre las actuaciones que le corresponden según el flujo propuesto.</p>
        </div>
        <div className="flex items-center gap-2 font-display text-[16px] font-extrabold text-navy">
          {ROLES.map((x) => <span key={x.name} className={`h-3 w-3 rounded-full ${s.contributors.includes(x.short) ? 'bg-sage' : 'bg-navy/15'}`} />)}
          <span className="ml-2">{n}/6 roles aportaron</span>
        </div>
      </div>
      <div className="relative mt-6 flex items-end justify-between gap-1 px-2">
        <div className="absolute inset-x-0 bottom-3 h-16 rounded-[50%] bg-sand/60" />
        {ROLES.map((x, i) => (
          <motion.button key={x.name} onClick={() => d({ t: 's2role', v: i })} className="flex flex-col items-center" animate={{ y: s.s2role === i ? -10 : 0, scale: s.s2role === i ? 1.08 : 0.94, opacity: s.s2role === i ? 1 : 0.75 }} whileHover={{ opacity: 1 }}>
            <Person look={CAST[x.cast]} height={240} pose={s.s2role === i ? 'wave' : 'stand'} talking={s.s2role === i} />
            <span className={`chip -mt-1 px-3 py-1 font-display text-[13px] font-extrabold ${s.s2role === i ? '!bg-teal text-white' : 'text-navy'}`}>{x.short}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <Bubble key={s.s2role} className="mt-5">
          <div className="flex gap-8">
            <div className="w-[42%]">
              <p className="font-display text-[32px] font-extrabold leading-tight text-navy">{r.name}</p>
              <p className="mt-2 text-[18px] leading-snug text-ink">{r.items[0]}. {r.items[1]}.</p>
            </div>
            <div className="flex-1">
              <p className="font-grotesk text-[12px] font-bold uppercase tracking-[0.2em] text-muted">Actuaciones que puede registrar</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {r.acts.map((a) => {
                  const done = s.events.some((e) => e.who === r.short && e.text.startsWith(a))
                  return (
                    <motion.button key={a} disabled={done} whileTap={{ scale: 0.92 }} onClick={() => d({ t: 'act', who: r.short, text: `${a} (registro demostrativo).` })}
                      className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[17px] font-bold transition ${done ? 'bg-mint text-teal' : 'bg-white text-navy hover:bg-sky'}`}>
                      {done ? <Check size={15} /> : <span className="text-teal">+</span>} {a}
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>
        </Bubble>
      </AnimatePresence>
      <div className="mt-auto flex items-center justify-between pt-4">
        <p className="text-[15px] text-muted">Registre actuaciones de al menos 3 roles para continuar.</p>
        <GameButton tone="amber" disabled={n < 3} onClick={() => { d({ t: 'complete', v: 1 }); d({ t: 'status', v: 2, who: 'Psicorientador', text: 'El caso entra en intervención con plan definido.' }); d({ t: 'scenario', v: 2 }) }}>Escenario 3: seguimiento <ArrowRight size={18} /></GameButton>
      </div>
    </div>
  )
}

/* ───────────── Escenario 3 · Seguimiento y escalamiento ───────────── */
const TRACK = ['Caso registrado', 'Actuación asignada', 'Intervención', 'Seguimiento', 'Escalamiento', 'Cierre']
export function Scenario3({ s, d }: P) {
  const canClose = MANDATORY.every((m) => s.mandatory.includes(m)) && s.status !== 5
  const elapsed = s.pendingSince !== null ? s.day - s.pendingSince : 0
  const pos = s.status === 5 ? 5 : s.escalated ? 4 : Math.max(s.status, 0)
  return (
    <div className="flex h-full flex-col">
      <p className="eyebrow">Escenario 3 · Seguimiento y escalamiento</p>
      <div className="relative mt-5 flex items-center justify-between px-6">
        <div className="absolute left-12 right-12 top-[26px] h-2 rounded-full bg-navy/10" />
        <motion.div className="absolute left-12 top-[26px] h-2 rounded-full bg-gradient-to-r from-blue via-teal to-sage" animate={{ width: `calc(${(pos / 5) * 100}% - ${(pos / 5) * 96}px)` }} transition={{ duration: 0.8 }} />
        {TRACK.map((t, i) => {
          const skip = i === 4 && !s.escalated && s.status === 5
          return (
            <div key={t} className="relative z-10 flex w-[120px] flex-col items-center text-center">
              <motion.span className="grid h-[58px] w-[58px] place-items-center rounded-full font-display text-[20px] font-extrabold"
                animate={{ backgroundColor: i <= pos && !skip ? (i === 4 ? '#E27D5F' : '#2B7F7C') : '#FFFFFF', color: i <= pos && !skip ? '#FFF' : '#6B7C8F', scale: i === pos ? 1.15 : 1 }}>
                {i < pos && !skip ? <Check size={22} /> : i + 1}
              </motion.span>
              <span className="mt-2 font-display text-[15px] font-bold leading-tight text-navy">{t}</span>
              {i === 4 && <span className="text-[12px] text-muted">cuando corresponda</span>}
            </div>
          )
        })}
      </div>

      <div className="mt-7 grid flex-1 grid-cols-[1fr_1fr] gap-6">
        <div className="float-card flex flex-col px-6 py-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-[22px] font-extrabold text-navy">Reloj del caso</p>
            <span className="rounded-full bg-sky px-3 py-1 font-grotesk text-[12px] text-blue">Tiempo de respuesta: {DEADLINE_DAYS} días (ejemplo)</span>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <svg viewBox="0 0 100 100" className="h-[120px] w-[120px] -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="42" fill="none" stroke="#15324F" strokeOpacity=".08" strokeWidth="10" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke={s.alert ? '#E9A23B' : '#2B7F7C'} strokeWidth="10" strokeLinecap="round" animate={{ pathLength: Math.min(elapsed / DEADLINE_DAYS, 1) }} />
            </svg>
            <div>
              <p className="font-display text-[44px] font-extrabold leading-none text-navy">{elapsed}<span className="text-[20px] text-muted"> / {DEADLINE_DAYS} días</span></p>
              <p className="mt-1 text-[15px] text-muted">desde la última actuación pendiente</p>
            </div>
          </div>
          <AnimatePresence>
            {s.alert && (
              <motion.div className="mt-4 flex gap-3 rounded-[18px] bg-butter px-4 py-3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: [1, 1.03, 1] }} exit={{ opacity: 0 }} transition={{ scale: { repeat: Infinity, duration: 1.4 } }}>
                <ShieldAlert className="shrink-0 text-amber" />
                <p className="text-[15px] leading-snug text-ink"><b>Alerta automática.</b> La actuación pendiente excedió el tiempo de respuesta. Registre la actuación o escale el caso.</p>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-auto flex justify-center"><Person look={{ ...CAST.coordinadorConvivencia, mood: s.alert ? 'concern' : 'smile' }} height={170} pose="talk" talking={s.alert} /></div>
          <div className="flex flex-wrap gap-3 pt-3">
            <GameButton tone="ghost" disabled={s.status === 5} onClick={() => d({ t: 'advanceDay' })}><FastForward size={18} /> Avanzar un día</GameButton>
            <GameButton tone="coral" disabled={s.escalated || s.status === 5} onClick={() => d({ t: 'escalate' })}>Escalar a rectoría</GameButton>
          </div>
        </div>
        <div className="float-card flex flex-col px-6 py-5">
          <p className="font-display text-[22px] font-extrabold text-navy">Actuaciones obligatorias para el cierre</p>
          <p className="text-[14px] text-muted">Lista de ejemplo configurada por tipo de caso (ficticia).</p>
          <div className="mt-3 space-y-2">
            {MANDATORY.map((m) => {
              const ok = s.mandatory.includes(m)
              return (
                <motion.button key={m} disabled={ok || s.status === 5} onClick={() => { if (s.status < 3) d({ t: 'status', v: 3, who: 'Psicorientador', text: 'Inicio del seguimiento del caso.' }); d({ t: 'mandatory', v: m }) }}
                  className={`flex w-full items-center gap-3 rounded-[16px] px-4 py-2.5 text-left font-display text-[16px] font-bold ${ok ? 'bg-mint text-teal' : 'bg-white text-navy hover:bg-sky'}`} whileTap={{ scale: 0.96 }}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full ${ok ? 'bg-teal text-white' : 'border-2 border-navy/20'}`}>{ok && <Check size={14} />}</span>{m}
                </motion.button>
              )
            })}
          </div>
          <div className="mt-auto flex items-center gap-3 pt-4">
            <GameButton tone={canClose ? 'teal' : 'ghost'} disabled={!canClose} onClick={() => d({ t: 'close' })}>{canClose ? <Check size={18} /> : <Lock size={18} />} Cerrar caso</GameButton>
            {s.status === 5 && <GameButton tone="amber" onClick={() => { d({ t: 'complete', v: 2 }); d({ t: 'scenario', v: 3 }) }}>Escenario 4 <ArrowRight size={18} /></GameButton>}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Escenario 4 · Panel de indicadores ───────────── */
export function Scenario4({ s, d }: P) {
  const data = DASH[s.period]
  const total = data.estado.reduce((a, b) => a + b[1], 0)
  const maxCat = Math.max(...data.categoria.map((c) => c[1]))
  let acc = 0
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Escenario 4 · Panel de indicadores</p>
          <p className="mt-1 rounded-full bg-butter px-3 py-1 text-[14px] font-semibold text-ink">Datos ficticios con fines demostrativos</p>
        </div>
        <div className="flex gap-2 rounded-full bg-white/80 p-1.5">
          {(['Mes 1', 'Mes 2', 'Mes 3'] as Period[]).map((p) => (
            <button key={p} onClick={() => { d({ t: 'period', v: p }); d({ t: 'complete', v: 3 }) }} className={`rounded-full px-5 py-2 font-display text-[16px] font-extrabold transition ${s.period === p ? 'bg-navy text-white' : 'text-navy hover:bg-sky'}`}>{p}</button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid flex-1 grid-cols-[0.9fr_1.1fr_1fr] gap-5">
        <div className="float-card flex flex-col px-6 py-5">
          <p className="font-display text-[19px] font-extrabold text-navy">Casos por estado</p>
          <div className="relative mx-auto mt-3 h-[210px] w-[210px]">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
              {data.estado.map(([k, v, c]) => {
                const start = acc; acc += v / total
                return <motion.circle key={k} cx="50" cy="50" r="38" fill="none" stroke={c} strokeWidth="16" animate={{ pathLength: v / total - 0.01, rotate: start * 360 }} style={{ transformOrigin: '50px 50px' }} transition={{ duration: 0.9, ease: E }} />
              })}
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center"><div><p className="font-display text-[44px] font-extrabold leading-none text-navy">{total}</p><p className="text-[13px] text-muted">casos</p></div></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {data.estado.map(([k, v, c]) => <p key={k} className="flex items-center gap-2 text-[14px] text-ink"><span className="h-3 w-3 rounded-full" style={{ background: c }} />{k} <b className="ml-auto tabular">{v}</b></p>)}
          </div>
          <div className="mt-auto flex items-end justify-center gap-2 pt-2"><Person look={CAST.rector} height={150} pose="point" /><Person look={CAST.coordinadorConvivencia} height={140} flip talking /></div>
        </div>
        <div className="float-card px-6 py-5">
          <p className="font-display text-[19px] font-extrabold text-navy">Casos por categoría</p>
          <div className="mt-4 space-y-3">
            {data.categoria.map(([k, v], i) => (
              <div key={k}>
                <div className="flex justify-between text-[15px] text-ink"><span>{k}</span><b className="tabular">{v}</b></div>
                <div className="mt-1 h-3 rounded-full bg-navy/5"><motion.div className="h-full rounded-full" style={{ background: ['#2A5DA8', '#7C6BC4', '#2B7F7C', '#5DA687', '#E9A23B', '#E27D5F'][i] }} animate={{ width: `${(v / maxCat) * 100}%` }} transition={{ duration: 0.8, ease: E }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="float-card px-6 py-5">
            <p className="font-display text-[19px] font-extrabold text-navy">Tiempo de respuesta por rol (días)</p>
            <div className="mt-3 flex h-[130px] items-end justify-between gap-3">
              {data.tiempos.map(([k, v]) => (
                <div key={k} className="flex flex-1 flex-col items-center">
                  <span className="font-display text-[14px] font-bold tabular text-navy">{v.toLocaleString('es-CO')}</span>
                  <motion.div className="w-full rounded-t-[12px] bg-gradient-to-t from-teal to-sage" animate={{ height: (v / 4.2) * 90 }} transition={{ duration: 0.8, ease: E }} />
                  <span className="mt-1 text-center text-[11px] leading-tight text-muted">{k}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-5">
            <div className="float-card grid place-items-center px-4 text-center"><div><motion.p key={data.pendientes} className="font-display text-[54px] font-extrabold leading-none text-coral" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>{data.pendientes}</motion.p><p className="text-[14px] text-muted">actuaciones pendientes</p></div></div>
            <div className="float-card grid place-items-center px-4 text-center"><div><motion.p key={data.alDia} className="font-display text-[54px] font-extrabold leading-none text-teal" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>{data.alDia}%</motion.p><p className="text-[14px] text-muted">seguimientos al día</p></div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
