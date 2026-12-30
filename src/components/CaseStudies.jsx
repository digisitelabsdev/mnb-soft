import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading, ArrowLink } from './ui/Primitives.jsx'

// No approved case study details are available, so these cards are clearly
// labelled previews. Do not add clients, results or numbers.

const previews = [
  { product: 'TaskFlier', area: 'Project and team management', icon: 'ListChecks', tone: '#8BC400' },
  { product: 'MParchi', area: 'Retail billing and sales records', icon: 'Receipt', tone: '#0F8B8D' },
  { product: 'Host Guardians', area: 'Cloud hosting and server management', icon: 'Server', tone: '#4F63D2' },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Case studies"
              title="Work in progress."
              intro="Detailed case studies are being prepared for publication. Until then, this space stays open rather than filled with unverified results."
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:pb-2">
            <ArrowLink href="#contact">Request a walkthrough</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previews.map((item, index) => (
            <Reveal key={item.product} delay={index * 0.07}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper/60 p-6">
                <div
                  className="absolute inset-x-0 top-0 h-[3px] opacity-70"
                  style={{ backgroundColor: item.tone }}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-line"
                    style={{ color: item.tone }}
                  >
                    <Icon name={item.icon} className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                    Preview
                  </span>
                </div>

                <h3 className="mt-5 text-[16px] font-bold text-ink">{item.product}</h3>
                <p className="mt-1.5 text-[12.5px] text-muted">{item.area}</p>

                <p className="mt-4 text-[12.5px] leading-relaxed text-muted/85">
                  Approved project details and measured results are not published yet.
                </p>

                <div className="mt-6 flex items-center gap-1.5 text-[11px] font-bold text-muted/60">
                  <Icon name="Clock" className="h-3.5 w-3.5" />
                  Case study coming soon
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
