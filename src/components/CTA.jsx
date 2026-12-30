import { motion, useReducedMotion } from 'motion/react'
import Icon from './ui/icons.jsx'
import { Reveal, ease } from './ui/Primitives.jsx'

const nodes = [
  { x: '12%', y: '22%' },
  { x: '28%', y: '68%' },
  { x: '72%', y: '18%' },
  { x: '86%', y: '62%' },
  { x: '52%', y: '82%' },
]

export default function CTA() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 surface-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-24 left-1/2 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-brand/12 blur-[120px]"
        aria-hidden="true"
      />

      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
        <path
          d="M0 300 C 220 180, 420 420, 720 240 S 1200 320, 1440 150"
          fill="none"
          stroke="rgba(139,196,0,0.35)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <path
          d="M0 450 C 260 380, 520 520, 860 380 S 1240 460, 1440 360"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
      </svg>

      {nodes.map((node, index) => (
        <motion.span
          key={node.x + node.y}
          className="absolute h-1.5 w-1.5 rounded-full bg-brand"
          style={{ left: node.x, top: node.y }}
          animate={reduce ? undefined : { opacity: [0.25, 0.9, 0.25], scale: [1, 1.4, 1] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
          aria-hidden="true"
        />
      ))}

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-brand-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              Let&apos;s talk
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="mt-6 text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.06] font-extrabold text-white">
              Let&apos;s Build Something That Moves Business Forward.
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/60">
              Tell us about your goals. Let&apos;s explore the right technology solution together.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold text-midnight transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_18px_44px_-16px_rgba(139,196,0,0.7)]"
              >
                Start a Conversation
                <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                Review the products
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-7 font-mono text-[10px] tracking-[0.18em] text-white/30 uppercase">
              Noida · Delhi · Ras Al Khaimah · Maharashtra
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
