import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, ArrowUpRight, CheckCircle2, FileText, Info } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CaseFolder } from '../components/illustrations/School'
import { CASE } from './data'
import type { SimState } from './state'

const STATUS = ['Registrado', 'Actuación asignada', 'En intervención', 'En seguimiento', 'Escalado', 'Cerrado']
const KIND = {
  info: { Icon: Info, c: '#2A5DA8', bg: '#DEE8F5' },
  act: { Icon: FileText, c: '#22706D', bg: '#D8EDE3' },
  alert: { Icon: AlertTriangle, c: '#B66A0E', bg: '#F8EACB' },
  esc: { Icon: ArrowUpRight, c: '#C25B3D', bg: '#F7DFD2' },
  close: { Icon: CheckCircle2, c: '#2E7D57', bg: '#D8EDE3' },
}

/** Expediente digital que evoluciona con cada decisión del simulador. */
export function CasePanel({ s }: { s: SimState }) {
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [s.events.length])
  const st = s.status === 5 ? 5 : s.escalated ? 4 : s.status
  return (
    <div className="float-card flex h-full flex-col overflow-hidden px-7 py-6">
      <div className="flex items-center gap-4">
        <motion.div key={s.events.length} initial={{ rotate: -8, scale: 0.9 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }}>
          <CaseFolder size={74} tone={st === 5 ? '#2F7357' : s.alert ? '#8F560E' : '#22706D'} />
        </motion.div>
        <div>
          <p className="font-grotesk text-[14px] font-bold uppercase tracking-[0.22em] text-muted">Expediente digital</p>
          <p className="font-display text-[26px] font-extrabold text-navy">{CASE.code}</p>
          <motion.span key={st} className="mt-1 inline-block rounded-full px-3 py-1 font-display text-[13px] font-extrabold text-white"
            style={{ background: st === 5 ? '#2F7357' : st === 4 ? '#A94A32' : '#2A5DA8' }} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
            {s.events.length ? STATUS[st] : 'Sin abrir'}
          </motion.span>
        </div>
        <div className="ml-auto text-right">
          <p className="font-grotesk text-[14px] uppercase tracking-[0.2em] text-muted">Día</p>
          <p className="font-display text-[34px] font-extrabold tabular text-navy">{s.day}</p>
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-navy/5">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-blue via-teal to-sage" animate={{ width: `${s.events.length ? ((Math.min(st, 5) + 1) / 6) * 100 : 0}%` }} transition={{ duration: 0.7 }} />
      </div>
      <p className="mt-5 font-grotesk text-[14px] font-bold uppercase tracking-[0.22em] text-muted">Línea de tiempo del caso</p>
      <div ref={list} className="relative mt-3 flex-1 space-y-2.5 overflow-y-auto pr-2">
        {!s.events.length && <p className="mt-6 text-center text-[19px] text-muted">El expediente se crea cuando se recibe el reporte.</p>}
        <AnimatePresence initial={false}>
          {s.events.map((e) => {
            const k = KIND[e.kind]
            return (
              <motion.div key={e.id} className="flex gap-3 rounded-[18px] px-3 py-2.5" style={{ background: k.bg }}
                initial={{ opacity: 0, x: 40, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white" style={{ color: k.c }}><k.Icon size={16} /></span>
                <div className="min-w-0">
                  <p className="font-grotesk text-[13px] font-bold uppercase tracking-[0.16em]" style={{ color: k.c }}>Día {e.day} · {e.who}</p>
                  <p className="text-[18px] leading-snug text-ink">{e.text}</p>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
