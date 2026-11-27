import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useState, type ReactNode } from 'react'
import { CountUp } from '../components/animations/CountUp'
import { EASE } from '../components/animations/Reveal'
import { SlideHeader, SourceNote, type SlideProps } from '../components/ui/SlideHeader'

const DocsScene = lazy(() => import('../three/scenes/DocsScene'))

const SOURCES = ['Google Scholar', 'SciELO', 'Saber UCV', 'Ciencia Latina', 'BID', 'Repositorio UNAD', 'SIRED · U. de Nariño']
const FIELDS = ['Título', 'Autores', 'Año', 'Tipología', 'Resumen analítico', 'Palabras clave', 'Variables independientes', 'Variable dependiente']
const CATS = [
  { t: 'Descartados o no directamente aplicables', c: '#5B6B7D', why: 'Bienestar universitario, seguimiento a egresados o consejería sin flujos de convivencia escolar.',
    studies: ['Murillo-Vargas et al. (2021)', 'Universidad de Nariño – SIRED (2025)', 'Balmores et al. (2024)', 'Peralta y Ramirez (2026)'] },
  { t: 'Aportan parcialmente', c: '#2A5DA8', why: 'Sustento teórico, normativo y procedimental, pero sin una plataforma web de gestión de casos.',
    studies: ['Fernández Suárez et al. (2024)', 'Arias Arias (2023)', 'Ghasemisarukolai et al. (2026)', 'Medina Carbajal y Ortega Cabrejos (2025)', 'Nygaard et al. (2024)', 'Keeton et al. (2024)'] },
  { t: 'Corpus central: directamente relacionados', c: '#22706D', why: 'Articulan la variable tecnológica (sistemas web, roles, bases de datos) con la educativa y psicosocial.',
    studies: ['Canabal Guzmán et al. (2026)', 'Zenteno-Osorio y Leal-Soto (2023)', 'Acosta Núñez (2021)', 'Arias Ortiz et al. – BID (2023)', 'Evans et al. (2022)', 'Terán-Tejada et al. (2023)', 'Astuti et al. (2026)', 'Meyer et al. (2025)', 'Abduraham et al. (2026)', 'Yulianto y Khoirunnisya (2026)'] },
]
const STEPS = ['Revisión', 'Clasificación', 'Hallazgos', 'Vacío']

const Panel = ({ k, children }: { k: string; children: ReactNode }) => (
  <motion.div key={k} initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: 30, filter: 'blur(8px)' }} transition={{ duration: 0.55, ease: EASE }}>
    {children}
  </motion.div>
)

/** 10 · Estado del arte: los 20 documentos se revisan, se clasifican, revelan hallazgos y el vacío investigativo. */
export default function Slide10({ step, setStep }: SlideProps) {
  const [sel, setSel] = useState(2)
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-y-0 right-0 w-[1120px]">
        <Suspense fallback={null}><DocsScene step={step} sel={sel} onSel={setSel} /></Suspense>
      </div>

      <div className="absolute left-[110px] top-[96px] w-[760px]">
        <SlideHeader id={10} label="Estado del arte" />
        {/* Etapas de la revisión */}
        <div className="mt-6 flex gap-2">
          {STEPS.map((t, i) => (
            <motion.button key={t} type="button" onClick={() => setStep(i)} className="rounded-full px-5 py-2 font-display text-[19px] font-extrabold"
              animate={{ backgroundColor: i === step ? '#15324F' : i < step ? '#D8EDE3' : 'rgba(255,255,255,.8)', color: i === step ? '#FFFFFF' : i < step ? '#22706D' : '#4A5B6E' }}>
              {i + 1}. {t}
            </motion.button>
          ))}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <Panel k="0">
                <h2 className="title-xl text-[62px] leading-[1.04]">Así se revisaron los <span className="grad-text">antecedentes</span></h2>
                <div className="mt-7 flex items-end gap-12">
                  <div><p className="title-xl grad-text text-[120px] leading-none"><CountUp to={20} duration={1.4} /></p><p className="font-display text-[22px] font-bold text-ink">estudios recopilados</p></div>
                  <div><p className="title-xl text-[70px] leading-none">2021–2026</p><p className="font-display text-[22px] font-bold text-ink">en español e inglés</p></div>
                </div>
                <p className="mt-7 font-grotesk text-[16px] font-bold uppercase tracking-[0.2em] text-[#22706D]">Fuentes consultadas</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SOURCES.map((s, i) => <motion.span key={s} className="chip px-4 py-2 font-display text-[18px] font-bold text-navy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.06 }}>{s}</motion.span>)}
                </div>
                <p className="mt-6 font-grotesk text-[16px] font-bold uppercase tracking-[0.2em] text-[#22706D]">Matriz de variables en Excel</p>
                <div className="mt-2 flex flex-wrap gap-2">{FIELDS.map((f) => <span key={f} className="rounded-full bg-sky px-3 py-1 text-[17px] font-semibold text-[#1F4C88]">{f}</span>)}</div>
              </Panel>
            )}
            {step === 1 && (
              <Panel k="1">
                <h2 className="title-xl text-[58px] leading-[1.04]">Tres niveles de relación con el proyecto</h2>
                <div className="mt-6 space-y-3">
                  {CATS.map((c, i) => (
                    <motion.button key={c.t} type="button" onClick={() => setSel(i)} className={`block w-full rounded-[24px] px-6 py-4 text-left transition ${sel === i ? 'bg-white shadow-[0_20px_50px_-24px_rgba(21,50,79,.5)]' : 'bg-white/50'}`}
                      whileHover={{ x: 6 }}>
                      <p className="flex items-center gap-3 font-display text-[23px] font-extrabold" style={{ color: c.c }}><span className="text-[34px] tabular">{c.studies.length}</span>{c.t}</p>
                      {sel === i && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                          <p className="mt-1 text-[19px] leading-snug text-ink">{c.why}</p>
                          <p className="mt-2 text-[16px] leading-snug text-[#4A5B6E]">{c.studies.join(' · ')}</p>
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </Panel>
            )}
            {step === 2 && (
              <Panel k="2">
                <h2 className="title-xl text-[56px] leading-[1.04]">Lo que demostraron los antecedentes</h2>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-5 rounded-[26px] bg-white/85 px-6 py-4">
                    <p className="w-[220px] shrink-0 font-display text-[44px] font-extrabold leading-none text-[#22706D]">+<CountUp to={50} />%</p>
                    <p className="text-[20px] leading-snug text-ink">casos efectivamente atendidos y <b>40,42 %</b> de optimización del tiempo de gestión · <i>Terán-Tejada et al. (2023)</i></p>
                  </div>
                  <div className="flex items-center gap-5 rounded-[26px] bg-white/85 px-6 py-4">
                    <p className="w-[220px] shrink-0 font-display text-[34px] font-extrabold leading-tight text-[#1F4C88]">2–3 días<br />→ 3–5 h</p>
                    <p className="text-[20px] leading-snug text-ink">reducción del tiempo de procesamiento de casos · <i>Yulianto y Khoirunnisya (2026)</i></p>
                  </div>
                  <div className="flex items-center gap-5 rounded-[26px] bg-white/85 px-6 py-4">
                    <p className="w-[220px] shrink-0 font-display text-[44px] font-extrabold leading-none text-[#3A7D61]"><CountUp to={87.7} decimals={1} />%</p>
                    <p className="text-[20px] leading-snug text-ink">viabilidad técnica y operativa de un sistema web de reporte de casos · <i>Astuti et al. (2026)</i></p>
                  </div>
                </div>
                <p className="mt-5 text-[19px] leading-snug text-ink"><b className="text-navy">Antecedente nacional más cercano:</b> Canabal Guzmán et al. (2026), plataforma de alertas tempranas en Montería.</p>
                <SourceNote className="mt-3 !text-[16px] italic">Resultados reportados por cada antecedente; no se atribuyen al sistema propuesto.</SourceNote>
              </Panel>
            )}
            {step === 3 && (
              <Panel k="3">
                <p className="font-grotesk text-[18px] font-bold uppercase tracking-[0.22em] text-[#B4533A]">Vacío investigativo</p>
                <h2 className="title-xl mt-4 text-[54px] leading-[1.12]">Nadie integra todo en <span className="grad-text">una sola plataforma</span></h2>
                <ul className="mt-7 space-y-3">
                  {['Los seis roles institucionales', 'La orientación normativa (Ley 1620, Decreto 1965 y Decreto 1421)', 'El seguimiento y el escalamiento con control de tiempos', 'Los indicadores estadísticos'].map((t, i) => (
                    <motion.li key={t} className="flex items-center gap-4 text-[24px] leading-snug text-ink" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }}>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#22706D] font-display text-[18px] font-extrabold text-white">{i + 1}</span>{t}
                    </motion.li>
                  ))}
                </ul>
                <p className="mt-6 text-[20px] leading-snug text-[#4A5B6E]">El sistema propuesto busca responder a esa necesidad en el contexto educativo colombiano.</p>
              </Panel>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
