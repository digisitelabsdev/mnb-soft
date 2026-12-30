import { useState } from 'react'
import { audiences } from '../../data/applicationTesting.js'
import { IMAGES } from '../../data/images.js'
import AtIcon from './atIcons.jsx'
import { Reveal, SectionHead } from './atPrimitives.jsx'

const imageFor = {
  saas: IMAGES.testing.dashboard,
  startups: IMAGES.industries.startups,
  ecommerce: IMAGES.industries.retail,
  enterprise: IMAGES.industries.enterprise,
  fintech: IMAGES.testing.fintech,
  education: IMAGES.industries.education,
  healthcare: IMAGES.industries.healthcare,
}

const spans = [
  'sm:col-span-6 lg:col-span-6',
  'sm:col-span-6 lg:col-span-3',
  'sm:col-span-6 lg:col-span-3',
  'sm:col-span-6 lg:col-span-3',
  'sm:col-span-6 lg:col-span-3',
  'sm:col-span-6 lg:col-span-3',
  'sm:col-span-6 lg:col-span-3',
]

function AudienceCard({ item, index }) {
  const [failed, setFailed] = useState(false)
  const image = imageFor[item.key]
  const tall = index === 0

  return (
    <Reveal delay={(index % 3) * 0.06} className={spans[index]}>
      <article className="at-card group relative h-full overflow-hidden rounded-[24px] border border-white/10 bg-night hover:border-brand/40">
        <div className={`relative overflow-hidden ${tall ? 'h-[220px] sm:h-[248px]' : 'h-[150px] sm:h-[160px]'}`}>
          {!failed ? (
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-85"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-deep to-night" aria-hidden="true" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" aria-hidden="true" />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-night/60 px-2.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-white/55 uppercase backdrop-blur-sm">
            0{index + 1}
          </span>
        </div>

        <div className={`relative flex flex-1 flex-col px-5 ${tall ? 'py-5' : 'py-4'}`}>
          <h3 className="font-display text-[16.5px] font-semibold text-white">{item.title}</h3>
          <p className={`mt-1.5 leading-relaxed text-white/50 ${tall ? 'max-w-md text-[13.5px]' : 'text-[12.5px]'}`}>
            {item.text}
          </p>
          <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[9px] tracking-[0.14em] text-white/35 uppercase transition-colors duration-300 group-hover:text-brand-bright">
            Enquire
            <AtIcon
              name="ArrowUpRight"
              className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
        <a href="#enquiry" className="absolute inset-0" aria-label={`Enquire about testing for ${item.title}`} />
      </article>
    </Reveal>
  )
}

export default function Industries() {
  return (
    <section id="industries" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="at-x">
        <SectionHead eyebrow={audiences.eyebrow} title={audiences.title} tone="dark" align="center" max="max-w-2xl" />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-12">
          {audiences.items.map((item, index) => (
            <AudienceCard key={item.key} item={item} index={index} />
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[10px] tracking-wide text-smoke/70">
          Example audiences only. No client relationship is implied.
        </p>
      </div>
    </section>
  )
}
