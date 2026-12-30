import { solutions } from '../data/services.js'
import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading, ArrowLink } from './ui/Primitives.jsx'

export default function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden bg-midnight py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 surface-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={solutions.eyebrow}
              title={solutions.title}
              intro={solutions.intro}
              tone="light"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:justify-self-end">
            <ArrowLink href="#contact" tone="light">
              Discuss your requirement
            </ArrowLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {solutions.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <a
                href="#contact"
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition-all duration-400 hover:-translate-y-1 hover:border-brand/35 hover:bg-white/[0.06] sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/12 text-brand ring-1 ring-brand/20">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <Icon
                    name="ArrowUpRight"
                    className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/55">{item.text}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] tracking-wide text-white/45"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[12px] font-bold text-brand/70 transition-colors duration-300 group-hover:text-brand">
                  Learn More
                  <Icon name="ArrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {solutions.support.map((item, index) => (
            <Reveal key={item.title} delay={0.1 + index * 0.06}>
              <a
                href={item.href}
                className="group flex items-start gap-4 rounded-2xl border border-dashed border-white/15 p-5 transition-colors hover:border-brand/40 hover:bg-white/[0.04]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white/70">
                  <Icon name={item.icon} className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/50">{item.text}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
