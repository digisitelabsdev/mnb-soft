import { comparison } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead } from './atPrimitives.jsx'

function ManualCard() {
  const { manual } = comparison
  return (
    <article className="at-card relative flex h-full flex-col overflow-hidden rounded-[28px] border border-hairline bg-white p-7 hover:border-brand/35 hover:shadow-[0_40px_80px_-50px_rgba(21,26,45,0.4)] sm:p-9">
      <div className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-brand/8 blur-3xl" aria-hidden="true" />

      {/* concentric human-focus visual */}
      <div className="relative mb-7 flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-brand/40 bg-brand/10 text-moss">
          <AtIcon name={manual.icon} className="h-5 w-5" />
        </span>
        <svg viewBox="0 0 120 60" className="h-14 w-28" fill="none" aria-hidden="true">
          <circle cx="60" cy="30" r="10" stroke="#8BC400" strokeOpacity="0.5" />
          <circle cx="60" cy="30" r="19" stroke="#8BC400" strokeOpacity="0.28" />
          <circle cx="60" cy="30" r="28" stroke="#8BC400" strokeOpacity="0.14" />
          <circle cx="60" cy="30" r="2.5" fill="#8BC400" />
        </svg>
      </div>

      <p className="at-label text-moss">Human judgement</p>
      <h3 className="at-title mt-3 text-[28px] text-graphite">{manual.title}</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-smoke">{manual.text}</p>

      <ul className="mt-7 space-y-2.5">
        {manual.items.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-xl border border-hairline bg-mist px-4 py-3">
            <AtIcon name="CircleCheck" className="h-4 w-4 shrink-0 text-moss" />
            <span className="text-[13.5px] font-medium text-graphite/85">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

function AutomationCard() {
  const { automation } = comparison
  return (
    <article className="at-card relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-night p-7 shadow-[0_40px_90px_-50px_rgba(11,16,32,0.8)] hover:border-brand/40 hover:shadow-[0_50px_90px_-45px_rgba(163,217,0,0.28)] sm:p-9">
      <div className="pointer-events-none absolute inset-0 at-dots opacity-25" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-brand-soft/12 blur-3xl" aria-hidden="true" />

      <div className="relative mb-7 flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-brand-soft/25 bg-brand-soft/10 text-brand-soft">
          <AtIcon name={automation.icon} className="h-5 w-5" />
        </span>
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[9px] text-white/40">
          <span className="text-brand-soft">$</span> npm run test:regression
        </div>
      </div>

      <p className="at-label relative text-brand-soft">Consistent repetition</p>
      <h3 className="at-title relative mt-3 text-[28px] text-white">{automation.title}</h3>
      <p className="relative mt-3 text-[14px] leading-relaxed text-white/55">{automation.text}</p>

      <ul className="relative mt-7 space-y-2.5">
        {automation.items.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.035] px-4 py-3">
            <AtIcon name="CircleCheck" className="h-4 w-4 shrink-0 text-brand-soft" />
            <span className="text-[13.5px] font-medium text-white/80">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function ManualVsAutomation() {
  return (
    <section id="approach" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-light [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_72%)]" aria-hidden="true" />

      <div className="at-x relative">
        <SectionHead eyebrow={comparison.eyebrow} title={comparison.title} intro={comparison.intro} tone="dark" align="center" />

        <div className="relative mt-14 grid items-stretch gap-5 lg:grid-cols-2 lg:gap-0">
          <Reveal>
            <ManualCard />
          </Reveal>

          {/* central connector */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <div className="flex flex-col items-center gap-2">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white shadow-[0_16px_40px_-18px_rgba(21,26,45,0.45)]">
                <AtIcon name="Workflow" className="h-5 w-5 text-moss" />
              </span>
              <span className="rounded-full border border-hairline bg-white px-2.5 py-1 font-mono text-[8.5px] tracking-wider text-smoke uppercase">
                Together
              </span>
            </div>
          </div>

          <Reveal delay={0.1} className="lg:pl-2">
            <AutomationCard />
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-hairline bg-white px-5 py-4 sm:flex-row sm:items-center">
            <AtIcon name="Sparkles" className="h-4 w-4 shrink-0 text-moss" />
            <p className="text-[13.5px] leading-relaxed text-smoke">{comparison.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
