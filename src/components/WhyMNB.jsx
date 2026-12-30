import { whyMNB } from '../data/siteData.js'
import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading, ArrowLink } from './ui/Primitives.jsx'

export default function WhyMNB() {
  return (
    <section id="why-mnb" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={whyMNB.eyebrow} title={whyMNB.title} intro={whyMNB.intro} />
            <div className="mt-8">
              <ArrowLink href="https://mnbsoft.com/company/about-us" external>
                About MNB Soft
              </ArrowLink>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyMNB.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="group h-full rounded-2xl border border-line bg-paper p-5 transition-colors duration-300 hover:border-brand/50 hover:bg-white sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#5d8300] ring-1 ring-line transition-colors group-hover:bg-brand group-hover:text-midnight group-hover:ring-brand">
                    <Icon name={item.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
