import { aboutCopy, site } from '../data/siteData.js'
import { IMAGES } from '../data/images.js'
import Icon from './ui/icons.jsx'
import { Reveal, Eyebrow, ArrowLink } from './ui/Primitives.jsx'

export default function About() {
  return (
    <section id="company" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-white">
            <img
              src={IMAGES.about.src}
              alt={IMAGES.about.alt}
              loading="lazy"
              decoding="async"
              className="h-[320px] w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-[420px]"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
          </div>

          <div className="absolute -right-2 -bottom-6 w-[210px] rounded-2xl border border-line bg-white p-4 shadow-[0_24px_60px_-30px_rgba(17,28,43,0.4)] sm:right-4 sm:-bottom-8">
            <div className="flex items-center gap-2">
              <img src={site.logo.dark} alt="" aria-hidden="true" className="h-5 w-auto" />
            </div>
            <p className="mt-2.5 font-mono text-[10px] tracking-[0.18em] text-brand uppercase">
              {site.tagline}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-muted">
              Software products and technology solutions from Noida, India.
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow>{aboutCopy.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.08] font-extrabold text-ink">
              Practical Technology. <span className="text-[#6f9d00]">Trusted Results.</span>
            </h2>
          </Reveal>

          {aboutCopy.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={0.06 + index * 0.05}>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}

          <ul className="mt-8 space-y-4">
            {aboutCopy.pillars.map((pillar, index) => (
              <Reveal as="li" key={pillar.title} delay={0.1 + index * 0.06}>
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-[#5d8300]">
                    <Icon name={pillar.icon} className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-9">
              <ArrowLink href={aboutCopy.cta.href} external>
                {aboutCopy.cta.label}
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
