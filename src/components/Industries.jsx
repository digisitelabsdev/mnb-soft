import { industries } from '../data/services.js'
import { IMAGES } from '../data/images.js'
import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading } from './ui/Primitives.jsx'

export default function Industries() {
  const [lead, ...rest] = industries.items

  return (
    <section id="industries" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow={industries.eyebrow} title={industries.title} intro={industries.intro} />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <a
              href="#contact"
              className="group relative block h-full min-h-[320px] overflow-hidden rounded-3xl bg-ink"
            >
              <img
                src={IMAGES.industries[lead.image].src}
                alt={IMAGES.industries[lead.image].alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/90 text-midnight">
                  <Icon name={lead.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-white sm:text-2xl">{lead.title}</h3>
                <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-white/60">{lead.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand">
                  Explore solutions
                  <Icon name="ArrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </Reveal>

          {rest.map((industry, index) => (
            <Reveal key={industry.id} delay={0.05 + index * 0.05}>
              <a
                href="#contact"
                className="group relative flex h-full min-h-[190px] flex-col justify-end overflow-hidden rounded-3xl border border-line bg-white p-5"
              >
                <img
                  src={IMAGES.industries[industry.image].src}
                  alt={IMAGES.industries[industry.image].alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-15 transition-all duration-700 group-hover:scale-105 group-hover:opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/20" aria-hidden="true" />
                <div className="relative">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-paper text-[#5d8300] ring-1 ring-line">
                    <Icon name={industry.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-3 text-[15px] font-bold text-ink">{industry.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{industry.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-ink/60 transition-colors group-hover:text-[#5d8300]">
                    Explore
                    <Icon name="ArrowUpRight" className="h-3 w-3" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[11px] text-muted/80">
          Industry descriptions are general and do not indicate named clients.
        </p>
      </div>
    </section>
  )
}
