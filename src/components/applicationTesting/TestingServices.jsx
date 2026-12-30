import { services } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead, Disclaimer } from './atPrimitives.jsx'

function WorkflowVisual() {
  const rows = [
    { label: 'Login → dashboard', ok: true },
    { label: 'Cart → checkout', ok: true },
    { label: 'Refund → ledger', ok: false },
  ]
  return (
    <div className="rounded-2xl border border-hairline bg-mist/70 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] tracking-[0.18em] text-smoke uppercase">Workflow checks</span>
        <span className="font-mono text-[9px] text-moss">illustrative</span>
      </div>
      <ul className="mt-3 space-y-2">
        {rows.map((row, i) => (
          <li
            key={row.label}
            className={`flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-[0_1px_0_rgba(21,26,45,0.04)] transition-transform duration-500 ${
              i === 0 ? 'group-hover:translate-x-0' : ''
            }`}
          >
            <span className="text-[12px] text-graphite/80">{row.label}</span>
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[9px] tracking-wider uppercase ${
                row.ok ? 'text-[#0f9b6c]' : 'text-[#d6455d]'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${row.ok ? 'bg-[#12b981]' : 'bg-[#e5586f]'}`} />
              {row.ok ? 'Pass' : 'Fail'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SuiteVisual() {
  return (
    <div className="rounded-2xl border border-hairline bg-mist/70 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] tracking-[0.18em] text-smoke uppercase">Pipeline</span>
        <AtIcon name="GitBranch" className="h-3.5 w-3.5 text-moss" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        {['Smoke', 'Regression', 'E2E'].map((suite, i) => (
          <div key={suite} className="flex flex-1 items-center gap-2">
            <span className="flex-1 rounded-lg border border-hairline bg-white px-2 py-2 text-center text-[10px] font-medium text-graphite/75">
              {suite}
            </span>
            {i < 2 ? <span className="h-px w-3 bg-hairline" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      <p className="mt-2.5 font-mono text-[8.5px] tracking-wider text-smoke/60 uppercase">Repeatable on every build</p>
    </div>
  )
}

function ServiceCard({ item, index }) {
  const isFeature = index === 0
  const isWide = index === 1

  return (
    <Reveal
      delay={(index % 3) * 0.07}
      className={`${isFeature ? 'lg:col-span-7' : isWide ? 'lg:col-span-5' : 'lg:col-span-4'} h-full`}
    >
      <article className="at-card group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-hairline bg-white p-6 hover:border-brand/40 hover:shadow-[0_40px_70px_-45px_rgba(139,196,0,0.45)] sm:p-7">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-brand/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-hairline transition-colors duration-500 group-hover:border-brand/40"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-hairline bg-mist text-graphite transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-brand/50 group-hover:bg-brand/12 group-hover:text-moss">
            <AtIcon name={item.icon} className="h-[18px] w-[18px]" />
          </span>
          <span className="font-mono text-[10.5px] tracking-[0.18em] text-smoke/70">{item.n}</span>
        </div>

        <h3
          className={`mt-6 font-display leading-tight font-semibold text-graphite ${
            isFeature ? 'text-[22px] sm:text-[25px]' : 'text-[18px] sm:text-[19px]'
          }`}
        >
          {item.title}
        </h3>
        <p className={`mt-2.5 leading-relaxed text-smoke ${isFeature ? 'max-w-md text-[14px]' : 'text-[13.5px]'}`}>
          {item.text}
        </p>

        {isFeature ? (
          <div className="mt-6 max-w-md">
            <WorkflowVisual />
          </div>
        ) : null}

        {isWide ? (
          <div className="mt-6">
            <SuiteVisual />
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-7">
          <span className="font-mono text-[9px] tracking-[0.16em] text-smoke/60 uppercase">{item.tag}</span>
          <a
            href="#enquiry"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline text-graphite transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-midnight"
            aria-label={`Enquire about ${item.title}`}
          >
            <AtIcon
              name="ArrowUpRight"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function TestingServices() {
  return (
    <section id="services" className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="at-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead eyebrow={services.eyebrow} title={services.title} tone="dark" max="max-w-2xl" />
          <div className="max-w-sm lg:text-right">
            <p className="text-[14.5px] leading-relaxed text-smoke">{services.intro}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {services.items.map((item, index) => (
            <ServiceCard key={item.n} item={item} index={index} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-hairline bg-mist px-5 py-4">
            <AtIcon name="AlertTriangle" className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
            <Disclaimer className="text-smoke/80">{services.disclaimer}</Disclaimer>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
