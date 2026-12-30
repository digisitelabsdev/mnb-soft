import { platforms } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead, Disclaimer } from './atPrimitives.jsx'

function DeviceVisual({ kind, index }) {
  if (kind === 'Monitor') {
    return (
      <div className="flex h-[74px] items-end justify-center gap-1.5">
        <div className="h-[58px] w-[86px] rounded-[5px] border border-graphite/15 bg-white p-1.5 shadow-sm">
          <div className="flex gap-1">
            <span className="h-1 w-1 rounded-full bg-graphite/20" />
            <span className="h-1 w-1 rounded-full bg-graphite/20" />
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            <span className="col-span-2 h-4 rounded-[2px] bg-brand/15" />
            <span className="h-4 rounded-[2px] bg-graphite/8" />
            <span className="col-span-3 h-1 rounded-full bg-graphite/8" />
          </div>
        </div>
        <div className="h-[40px] w-[26px] rounded-[4px] border border-graphite/15 bg-white p-1">
          <span className="block h-1 w-3 rounded-full bg-brand/30" />
          <span className="mt-1 block h-3 rounded-[2px] bg-graphite/8" />
        </div>
      </div>
    )
  }

  if (kind === 'Smartphone') {
    return (
      <div className="flex h-[74px] items-end justify-center gap-2">
        <div className="h-[64px] w-[34px] rounded-[6px] border border-graphite/15 bg-white p-1 shadow-sm">
          <span className="mx-auto block h-1 w-3 rounded-full bg-graphite/15" />
          <span className="mt-1.5 block h-1.5 w-full rounded-full bg-brand/25" />
          <span className="mt-1 block h-1 w-2/3 rounded-full bg-graphite/10" />
          <span className="mt-1.5 block h-5 rounded-[3px] bg-graphite/6" />
        </div>
        <div className="h-[52px] w-[30px] rounded-[6px] border border-graphite/15 bg-white p-1 shadow-sm">
          <span className="block h-1 w-3 rounded-full bg-brand/40" />
          <span className="mt-1 block h-1 w-full rounded-full bg-graphite/10" />
          <span className="mt-1 block h-4 rounded-[3px] bg-graphite/6" />
        </div>
      </div>
    )
  }

  if (kind === 'Network') {
    return (
      <div className="flex h-[74px] items-center justify-center">
        <div className="w-full max-w-[172px] rounded-lg border border-graphite/12 bg-white p-2 font-mono text-[7.5px] leading-relaxed text-graphite/45 shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-brand/15 px-1 py-[1px] text-moss">POST</span>
            <span className="truncate">/v2/orders</span>
            <span className="ml-auto text-[#0f9b6c]">201</span>
          </div>
          <div className="mt-1.5 space-y-1">
            <span className="block h-1 w-3/4 rounded-full bg-graphite/8" />
            <span className="block h-1 w-1/2 rounded-full bg-graphite/8" />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'Cloud') {
    return (
      <div className="flex h-[74px] items-center justify-center">
        <div className="relative">
          <div className="h-9 w-24 rounded-full border border-graphite/15 bg-white/90" />
          {[0, 1, 2].map((n) => (
            <span
              key={n}
              className="absolute top-3 h-3 w-3 rounded-[3px] border border-graphite/20 bg-white"
              style={{ left: 18 + n * 18 }}
            />
          ))}
          <div className="mt-1 flex justify-center gap-1">
            {[0, 1, 2].map((n) => (
              <span key={n} className="h-4 w-1 stroke-graphite/20 rounded-full bg-graphite/10" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-[74px] items-center justify-center">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((n) => (
          <div key={n} className="w-11 rounded-[4px] border border-graphite/12 bg-white p-1 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="h-1 w-1 rounded-full bg-[#12b981]" />
              <span className="h-1 w-1 rounded-full bg-graphite/15" />
            </div>
            <span className="mt-1 block h-1 w-full rounded-full bg-graphite/8" />
            <span className="mt-1 block h-1 w-2/3 rounded-full bg-graphite/8" />
            <span className="mt-1.5 block h-4 rounded-[2px] bg-graphite/5" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Platforms() {
  return (
    <section id="platforms" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="at-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead eyebrow={platforms.eyebrow} title={platforms.title} tone="dark" max="max-w-2xl" />
          <p className="max-w-sm text-[14.5px] leading-relaxed text-smoke lg:text-right">{platforms.intro}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.items.map((item, i) => (
            <Reveal key={item.label} delay={(i % 3) * 0.06}>
              <article className="at-card group relative h-full overflow-hidden rounded-[24px] border border-hairline bg-mist/60 p-5 hover:border-brand/30 hover:bg-white hover:shadow-[0_40px_70px_-50px_rgba(21,26,45,0.45)]">
                <div className="flex items-start justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-smoke uppercase">
                    <AtIcon name={item.icon} className="h-3 w-3 text-moss" />
                    {item.meta}
                  </span>
                  <span className="font-mono text-[10px] text-smoke/50">0{i + 1}</span>
                </div>

                <div className="mt-5 rounded-2xl bg-white/70 transition-transform duration-500 group-hover:scale-[1.03]">
                  <DeviceVisual kind={item.icon} index={i} />
                </div>

                <h3 className="mt-5 font-display text-[17px] font-semibold text-graphite">{item.label}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-smoke">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Disclaimer className="mt-8 text-center">{platforms.note}</Disclaimer>
        </Reveal>
      </div>
    </section>
  )
}
