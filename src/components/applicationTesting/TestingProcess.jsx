import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { process } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead, ease } from './atPrimitives.jsx'

export default function TestingProcess() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const step = process.steps[active]
  const progress = ((active + 1) / process.steps.length) * 100

  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-night py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-dots opacity-30 [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-deep/40 blur-[140px]" aria-hidden="true" />

      <div className="at-x relative">
        <SectionHead eyebrow={process.eyebrow} title={process.title} intro={process.intro} tone="light" align="center" />

        {/* Desktop rail */}
        <div className="relative mt-16 hidden md:block">
          <div className="absolute top-[22px] right-0 left-0 h-px bg-white/10" aria-hidden="true" />
          <motion.div
            className="absolute top-[22px] left-0 h-px bg-gradient-to-r from-brand via-brand-bright to-brand-soft"
            style={{ width: `${progress}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease }}
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-6 gap-3" role="tablist" aria-label="Testing process steps">
            {process.steps.map((item, i) => {
              const isActive = i === active
              const isDone = i < active
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="tab"
                    id={`process-tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls="process-panel"
                    onClick={() => setActive(i)}
                    className="group flex w-full flex-col items-start gap-3 text-left"
                  >
                    <span
                      className={`relative grid h-11 w-11 place-items-center rounded-full border font-mono text-[11px] transition-all duration-400 ${
                        isActive
                          ? 'border-brand bg-brand text-midnight shadow-[0_0_0_6px_rgba(139,196,0,0.16)]'
                          : isDone
                            ? 'border-brand-soft/40 bg-night text-brand-soft'
                            : 'border-white/15 bg-[#0e1426] text-white/45 group-hover:border-white/35 group-hover:text-white'
                      }`}
                    >
                      {isDone ? <AtIcon name="Check" className="h-4 w-4" /> : item.id}
                      {isActive ? (
                        <span className="absolute inset-0 animate-ping rounded-full border border-brand-bright/50" aria-hidden="true" />
                      ) : null}
                    </span>
                    <span
                      className={`font-display text-[14.5px] font-semibold transition-colors ${
                        isActive ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Desktop panel */}
        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${step.id}`}
          className="relative mt-8 hidden overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.015] p-8 md:block lg:p-10"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand/15 blur-3xl" aria-hidden="true" />
          <motion.div
            key={step.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-start"
          >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/15 text-brand-bright">
                    <AtIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="at-label text-white/35">Step {step.id} / 06</span>
                </div>
                <h3 className="at-title mt-5 text-[30px] text-white lg:text-[36px]">{step.title}</h3>
                <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-white/55">{step.detail}</p>
              </div>

              <div className="hidden h-full w-px bg-gradient-to-b from-white/15 via-white/5 to-transparent lg:block" aria-hidden="true" />

              <div>
                <p className="at-label text-white/35">What you get</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {step.outputs.map((out) => (
                    <li
                      key={out}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12.5px] text-white/70"
                    >
                      <AtIcon name="CircleCheck" className="h-3.5 w-3.5 text-brand-soft" />
                      {out}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-2 font-mono text-[9.5px] tracking-wider text-white/25 uppercase">
                  <span className="h-1 w-1 rounded-full bg-brand" />
                  Illustrative examples of step outcomes
                </div>
              </div>
          </motion.div>
        </div>

        {/* Mobile timeline */}
        <ol className="relative mt-12 space-y-0 md:hidden">
          <span className="absolute top-2 bottom-2 left-[21px] w-px bg-gradient-to-b from-brand via-white/12 to-transparent" aria-hidden="true" />
          {process.steps.map((item, i) => {
            const isActive = i === active
            return (
              <li key={item.id} className="relative pl-14">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={isActive}
                  className="flex w-full flex-col items-start py-4 text-left"
                >
                  <span
                    className={`absolute top-4 left-0 grid h-11 w-11 place-items-center rounded-full border font-mono text-[11px] transition-colors ${
                      isActive
                        ? 'border-brand bg-brand text-midnight shadow-[0_0_0_5px_rgba(139,196,0,0.16)]'
                        : 'border-white/15 bg-[#0e1426] text-white/45'
                    }`}
                  >
                    {i < active ? <AtIcon name="Check" className="h-4 w-4" /> : item.id}
                  </span>
                  <span className={`font-display text-[16px] font-semibold ${isActive ? 'text-white' : 'text-white/60'}`}>
                    {item.title}
                  </span>
                  <span className="mt-1 text-[13px] leading-relaxed text-white/45">{item.text}</span>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease }}
                        className="block overflow-hidden"
                      >
                        <span className="mt-3 block rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <span className="block text-[12.5px] leading-relaxed text-white/55">{item.detail}</span>
                          <span className="mt-3 flex flex-wrap gap-1.5">
                            {item.outputs.map((out) => (
                              <span
                                key={out}
                                className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] text-white/50"
                              >
                                {out}
                              </span>
                            ))}
                          </span>
                        </span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </button>
              </li>
            )
          })}
        </ol>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center font-mono text-[10px] tracking-wider text-white/25">
            Steps describe how an engagement is structured. Scope is agreed with you before work starts.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
