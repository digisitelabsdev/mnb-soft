import { site } from '../data/siteData.js'
import { IMAGES } from '../data/images.js'
import Icon from './ui/icons.jsx'
import { Reveal, Eyebrow, PrimaryButton } from './ui/Primitives.jsx'

const facts = ['Development and product teams', 'Design and digital strategy', 'Support and infrastructure']

export default function Careers() {
  return (
    <section id="careers" className="bg-paper py-20 sm:py-24">
      <div className="container-x">
        <div className="overflow-hidden rounded-[28px] border border-line bg-white sm:rounded-[32px]">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-10 lg:p-12">
              <Reveal>
                <Eyebrow>Careers</Eyebrow>
                <h2 className="mt-5 text-[clamp(1.8rem,3.8vw,2.7rem)] leading-[1.1] font-extrabold text-ink">
                  Build the Future With Us.
                </h2>
                <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
                  MNB Soft is a product company. Our teams build, maintain and support the software that businesses
                  use every day — from collaboration and billing to hosting and marketplace platforms.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {facts.map((fact) => (
                    <li key={fact} className="flex items-center gap-2.5 text-[13px] text-ink/75">
                      <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand/15 text-[#5d8300]">
                        <Icon name="Check" className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {fact}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <PrimaryButton href={site.links.careers} target="_blank" rel="noopener noreferrer">
                    Explore Careers
                  </PrimaryButton>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="relative min-h-[260px] lg:min-h-full">
              <img
                src={IMAGES.careers.src}
                alt={IMAGES.careers.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/25 to-transparent lg:from-white/40" aria-hidden="true" />
              <div className="absolute bottom-4 left-4 rounded-xl border border-white/40 bg-white/90 px-3.5 py-2.5 backdrop-blur-sm">
                <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Open roles</p>
                <p className="text-[12px] font-bold text-ink">See current openings at MNB Soft</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
