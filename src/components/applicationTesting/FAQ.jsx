import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { faq } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, AtLabel, ease } from './atPrimitives.jsx'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="at-x relative grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <AtLabel tone="dark">{faq.eyebrow}</AtLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="at-title mt-5 text-[clamp(2rem,4.2vw,3.2rem)] text-graphite">{faq.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-smoke">
              Still unsure about scope, timelines or the right starting point? Ask us directly.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <a
              href="#enquiry"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-3 text-[12.5px] font-semibold text-graphite transition-colors hover:border-brand/40 hover:text-moss">
              Ask a question
              <AtIcon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div>
          <ul className="border-t border-hairline">
            {faq.items.map((item, i) => {
              const isOpen = open === i
              return (
                <Reveal key={item.q} delay={Math.min(i, 4) * 0.04} as="li">
                  <div className="border-b border-hairline">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-button-${i}`}
                        className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                      >
                        <span className="flex items-start gap-3.5">
                          <span className="mt-1 font-mono text-[10px] text-smoke/50">0{i + 1}</span>
                          <span
                            className={`text-[14.5px] leading-snug font-semibold transition-colors sm:text-[15.5px] ${
                              isOpen ? 'text-moss' : 'text-graphite group-hover:text-moss'
                            }`}
                          >
                            {item.q}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                            isOpen ? 'rotate-45 border-brand bg-brand text-midnight' : 'border-hairline text-graphite group-hover:border-brand/40'
                          }`}
                        >
                          <AtIcon name="Plus" className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-button-${i}`}
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease }}
                          className="overflow-hidden"
                        >
                          <p className="pr-10 pb-5 pl-[30px] text-[13.5px] leading-relaxed text-smoke">{item.a}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
