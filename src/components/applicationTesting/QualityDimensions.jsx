import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { dimensions } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { SectionHead, Reveal, Disclaimer, ease } from './atPrimitives.jsx'

const VALUES = [0.93, 0.79, 0.86, 0.72, 0.88, 0.75]
const CX = 160
const CY = 155
const R = 108

const point = (index, value) => {
  const angle = (Math.PI * 2 * index) / 6 - Math.PI / 2
  return [CX + Math.cos(angle) * R * value, CY + Math.sin(angle) * R * value]
}

const labelPoint = (index) => {
  const angle = (Math.PI * 2 * index) / 6 - Math.PI / 2
  return [CX + Math.cos(angle) * (R + 26), CY + Math.sin(angle) * (R + 26)]
}

export default function QualityDimensions() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  const polygon = VALUES.map((v, i) => point(i, v).join(',')).join(' ')

  return (
    <section id="dimensions" className="relative scroll-mt-24 overflow-hidden bg-navy py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-dark opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-deep/50 blur-[130px]" aria-hidden="true" />

      <div className="at-x relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead eyebrow={dimensions.eyebrow} title={dimensions.title} intro={dimensions.intro} tone="light" />
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.035] px-4 py-3">
              <AtIcon name="TestTubeDiagonal" className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" />
              <Disclaimer>{dimensions.disclaimer}</Disclaimer>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            {/* radar */}
            <div className="relative mx-auto w-full max-w-[320px]">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-brand/12 blur-3xl" aria-hidden="true" />
              <svg viewBox="0 0 320 310" className="relative w-full" role="img" aria-label="Illustrative quality dimension diagram">
                <defs>
                  <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#A3D900" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#D9EC9F" stopOpacity="0.18" />
                  </linearGradient>
                  <linearGradient id="radarStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#A3D900" />
                    <stop offset="1" stopColor="#D9EC9F" />
                  </linearGradient>
                </defs>

                {[0.33, 0.66, 1].map((scale) => (
                  <polygon
                    key={scale}
                    points={VALUES.map((_, i) => point(i, scale).join(',')).join(' ')}
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity={scale === 1 ? 0.16 : 0.08}
                    strokeWidth="1"
                  />
                ))}

                {VALUES.map((_, i) => {
                  const [x, y] = point(i, 1)
                  return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1" />
                })}

                <motion.polygon
                  points={polygon}
                  fill="url(#radarFill)"
                  stroke="url(#radarStroke)"
                  strokeWidth="1.6"
                  initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease }}
                  style={{ transformOrigin: `${CX}px ${CY}px` }}
                />

                {VALUES.map((v, i) => {
                  const [x, y] = point(i, v)
                  const isActive = i === active
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r={isActive ? 5 : 3.5}
                      fill={isActive ? '#D9EC9F' : '#0b1020'}
                      stroke={isActive ? '#D9EC9F' : '#A3D900'}
                      strokeWidth="1.5"
                      className="transition-all duration-300"
                    />
                  )
                })}

                {dimensions.items.map((item, i) => {
                  const [x, y] = labelPoint(i)
                  const anchor = x < CX - 10 ? 'end' : x > CX + 10 ? 'start' : 'middle'
                  return (
                    <text
                      key={item.label}
                      x={x}
                      y={y}
                      textAnchor={anchor}
                      dominantBaseline="middle"
                      className={`font-mono text-[7.5px] tracking-[0.12em] uppercase transition-colors ${
                        i === active ? 'fill-brand-soft' : 'fill-white/35'
                      }`}
                    >
                      {item.label.length > 14 ? item.label.split(' ')[0] : item.label}
                    </text>
                  )
                })}

                <circle cx={CX} cy={CY} r="2" fill="#A3D900" />
              </svg>
            </div>

            <ul className="space-y-1.5">
              {dimensions.items.map((item, i) => (
                <Reveal key={item.label} delay={i * 0.05} as="li">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-start gap-3.5 rounded-xl border px-3.5 py-3 text-left transition-all duration-300 ${
                      i === active
                        ? 'border-brand/35 bg-white/[0.06]'
                        : 'border-transparent hover:border-white/10 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                        i === active ? 'border-brand-soft/30 bg-brand-soft/10 text-brand-soft' : 'border-white/10 text-white/40'
                      }`}
                    >
                      <AtIcon name={item.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-[13.5px] font-semibold ${i === active ? 'text-white' : 'text-white/70'}`}>
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-white/40">{item.text}</span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
