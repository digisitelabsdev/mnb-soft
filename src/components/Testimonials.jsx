import { motion, useReducedMotion } from 'motion/react'
import { testimonials } from '../data/siteData.js'
import Icon from './ui/icons.jsx'
import { Reveal, SectionHeading } from './ui/Primitives.jsx'
import { ease } from './ui/Primitives.jsx'

export default function Testimonials() {
  const reduce = useReducedMotion()

  return (
    <section id="testimonials" className="relative overflow-hidden bg-midnight py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 surface-grid opacity-30" aria-hidden="true" />
      <div
        className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Client voices"
            title="What our customers say about us."
            intro="Quotes are reproduced as published on mnbsoft.com, with the names and titles given there."
            tone="light"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={reduce ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.06, ease }}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-brand/30 hover:bg-white/[0.06] sm:p-7"
            >
              <Icon name="Quote" className="h-6 w-6 text-brand/70" />
              <blockquote className="mt-4 flex-1 text-[14.5px] leading-relaxed text-white/80">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 font-mono text-[11px] font-bold text-brand">
                  {item.name
                    .split(' ')
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join('')}
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-white">{item.name}</span>
                  <span className="block text-[11px] text-white/45">{item.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
