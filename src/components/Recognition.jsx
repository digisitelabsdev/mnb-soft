import { site } from '../data/siteData.js'
import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading, ArrowLink } from './ui/Primitives.jsx'

// Only details published on the current MNB Soft website are shown here.
// Award names, dates and issuers are intentionally left open until confirmed.

export default function Recognition() {
  return (
    <section id="recognition" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Recognition"
            title="Recognition and trust, on the record."
            intro="We publish only the details we can confirm. The entries below come from the current MNB Soft website."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Clutch</span>
                <span className="rounded-full bg-brand/15 px-2.5 py-1 text-[10px] font-bold text-[#5d8300]">
                  Client rating
                </span>
              </div>
              <p className="mt-6 text-5xl leading-none font-extrabold text-ink">5.0</p>
              <div className="mt-2 flex gap-0.5 text-brand" aria-label="5 out of 5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg key={star} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                MNB Soft publishes a 5.0 Clutch rating and client reviews on its website.
              </p>
              <div className="mt-auto pt-6">
                <ArrowLink href="https://mnbsoft.com/company/about-us" external>
                  See the company profile
                </ArrowLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.07}>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-midnight p-6 text-white sm:p-7">
              <span className="font-mono text-[10px] tracking-[0.2em] text-brand-bright uppercase">In-office visit</span>
              <p className="mt-6 text-[15px] leading-relaxed text-white/80">
                Actor Mr. Sudesh Berry visited the MNB Soft office and shared his views about the company and its
                services.
              </p>
              <a
                href={site.links.video}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex items-center gap-3 pt-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-midnight transition-transform group-hover:scale-105">
                  <Icon name="Play" className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
                </span>
                <span className="text-[12px] font-bold text-white">Watch the video</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="flex h-full flex-col rounded-3xl border border-dashed border-line bg-white/60 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Awards</span>
                <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold text-muted">
                  To be verified
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-ink">Awards &amp; achievements</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                MNB Soft lists 5+ recognitions and awards on its website. Award names, issuers and years will appear
                here after they are confirmed.
              </p>
              <p className="mt-auto pt-6 font-mono text-[10px] tracking-[0.14em] text-muted/70 uppercase">
                Reserved space — no figures shown
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
