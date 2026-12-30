import { whyMNB } from '../../data/applicationTesting.js'
import { site } from '../../data/siteData.js'
import AtIcon from './atIcons.jsx'
import { Reveal, AtLabel, BtnGhost } from './atPrimitives.jsx'

export default function WhyMNB() {
  return (
    <section id="why-mnb" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-light [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />

      <div className="at-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <AtLabel tone="dark">{whyMNB.eyebrow}</AtLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="at-title mt-5 text-[clamp(2rem,4.2vw,3.2rem)] text-graphite">{whyMNB.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-smoke">{whyMNB.intro}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 rounded-2xl border border-hairline bg-white p-5">
              <div className="flex items-center gap-2.5">
                <img src={site.logo.dark} alt={site.logo.alt} width="140" height="50" className="h-6 w-auto" />
                <span className="h-4 w-px bg-hairline" aria-hidden="true" />
                <span className="font-mono text-[9px] tracking-[0.18em] text-smoke uppercase">{site.tagline}</span>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-smoke">
                {site.name}. {site.description}
              </p>
              <div className="mt-4">
                <BtnGhost href={site.links.contact} tone="dark" className="w-full !py-2.5 !text-[12px]" rel="noopener noreferrer" target="_blank">
                  Visit mnbsoft.com
                </BtnGhost>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <ul className="border-t border-hairline">
            {whyMNB.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07} as="li">
                <div className="group flex items-start gap-5 border-b border-hairline py-7 transition-colors hover:bg-white/70 sm:gap-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-hairline bg-white text-graphite transition-all duration-400 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:text-moss">
                    <AtIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-smoke/50">0{i + 1}</span>
                      <h3 className="font-display text-[18px] font-semibold text-graphite sm:text-[20px]">{item.title}</h3>
                    </div>
                    <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-smoke">{item.text}</p>
                  </div>
                  <AtIcon
                    name="ArrowUpRight"
                    className="mt-3 h-4 w-4 shrink-0 text-hairline transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-moss"
                  />
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-6 font-mono text-[10px] tracking-wide text-smoke/70">{whyMNB.footnote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
