import { motion, useReducedMotion } from 'motion/react'
import { hero } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { BtnPrimary, BtnGhost, ease } from './atPrimitives.jsx'
import HeroDashboard from './HeroDashboard.jsx'

export default function TestingHero() {
  const reduce = useReducedMotion()
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease },
        }

  return (
    <section id="top" className="relative overflow-hidden bg-night pt-28 pb-24 sm:pt-32 lg:pt-40 lg:pb-32">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 at-grid-dark [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-[8%] h-[520px] w-[520px] rounded-full bg-brand/14 blur-[150px]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-brand-soft/12 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" aria-hidden="true" />

      <div className="at-x relative grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-10 xl:gap-16">
        <div>
          <motion.div {...rise(0.05)} className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            <span className="at-label text-white/70">{hero.eyebrow}</span>
          </motion.div>

          <h1 className="at-title mt-7 text-[clamp(2.35rem,6vw,4.4rem)] text-white">
            <motion.span className="block" {...rise(0.15)}>
              {hero.titleLines[0]}
            </motion.span>
            <motion.span className="at-gradient-text block" {...rise(0.25)}>
              {hero.highlight}
            </motion.span>
          </h1>

          <motion.p {...rise(0.35)} className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-[17px]">
            {hero.support}
          </motion.p>

          <motion.div {...rise(0.45)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BtnPrimary href={hero.primary.href} className="w-full sm:w-auto">
              {hero.primary.label}
            </BtnPrimary>
            <BtnGhost href={hero.secondary.href} className="w-full sm:w-auto">
              {hero.secondary.label}
            </BtnGhost>
          </motion.div>

          <motion.div {...rise(0.55)} className="mt-8 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
              <AtIcon name="ShieldCheck" className="h-4 w-4 text-brand-soft" />
            </span>
            <p className="text-[12.5px] text-white/45">{hero.trust}</p>
          </motion.div>
        </div>

        <div className="relative lg:pl-6 xl:pl-12">
          <HeroDashboard />
        </div>
      </div>
    </section>
  )
}
