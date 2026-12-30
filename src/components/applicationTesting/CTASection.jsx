import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { cta } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { Reveal, BtnPrimary, BtnGhost, ease } from './atPrimitives.jsx'

const nodes = [
  [8, 22, 0.5],
  [22, 68, 0.2],
  [34, 34, 0.7],
  [63, 18, 0.3],
  [74, 62, 0.6],
  [88, 30, 0.15],
  [50, 82, 0.4],
  [95, 74, 0.5],
]

export default function CTASection() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-night py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 at-grid-dark opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-deep/45 blur-[150px]" aria-hidden="true" />

      {/* animated node field */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-70" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M8 22 L34 34 L63 18 L88 30" stroke="#A3D900" strokeOpacity="0.25" strokeWidth="0.2" className="at-dash" />
        <path d="M22 68 L34 34 L50 82 L74 62 L95 74" stroke="#D9EC9F" strokeOpacity="0.22" strokeWidth="0.2" className="at-dash" />
        {nodes.map(([cx, cy, op], i) => (
          <circle key={i} cx={cx} cy={cy} r="0.45" fill={i % 2 ? '#D9EC9F' : '#A3D900'} opacity={0.4 + op} />
        ))}
      </svg>

      <div className="at-x relative">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#141b33] via-[#101731] to-[#0c1226] px-6 py-14 text-center sm:px-10 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-brand/15 blur-[110px]" aria-hidden="true" />

          {/* scanning line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-soft/60 to-transparent at-scan-line" aria-hidden="true" />

          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5">
              <AtIcon name="Zap" className="h-3 w-3 text-brand-bright" />
              <span className="at-label text-white/55">Quality before release</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="at-title mx-auto mt-7 max-w-3xl text-[clamp(2rem,5vw,3.9rem)] text-white">
              {cta.title[0]}
              <br />
              <span className="at-gradient-text">{cta.title[1]}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-[16.5px]">{cta.text}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BtnPrimary href={cta.primary.href} className="w-full sm:w-auto">
                {cta.primary.label}
              </BtnPrimary>
              <BtnGhost href={cta.secondary.href} className="w-full sm:w-auto" target="_blank" rel="noopener noreferrer">
                {cta.secondary.label}
              </BtnGhost>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[9.5px] tracking-[0.16em] text-white/25 uppercase">
              <span className="flex items-center gap-1.5">
                <AtIcon name="Check" className="h-3 w-3 text-brand-soft" /> No obligation
              </span>
              <span className="flex items-center gap-1.5">
                <AtIcon name="Check" className="h-3 w-3 text-brand-soft" /> Scope agreed first
              </span>
              <Link to="/home" className="flex items-center gap-1.5 transition-colors hover:text-white/60">
                <AtIcon name="ArrowUpRight" className="h-3 w-3" /> MNB Soft company page
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
