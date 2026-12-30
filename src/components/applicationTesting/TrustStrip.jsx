import { lifecycleStrip } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'

export default function TrustStrip() {
  const items = [...lifecycleStrip.items, ...lifecycleStrip.items]

  return (
    <section className="relative border-y border-white/[0.07] bg-[#0e1426]" aria-label={lifecycleStrip.label}>
      <div className="at-x py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
          <p className="at-label shrink-0 text-white/35">{lifecycleStrip.label}</p>

          <div className="relative overflow-hidden lg:flex-1">
            <div className="at-marquee-track flex w-max items-center gap-3">
              {items.map((item, i) => (
                <span
                  key={`${item.label}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[12.5px] font-medium text-white/65"
                  aria-hidden={i >= lifecycleStrip.items.length}
                >
                  <AtIcon name={item.icon} className="h-3.5 w-3.5 text-brand-bright/80" />
                  {item.label}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0e1426] to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0e1426] to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
