import { motion, useReducedMotion } from 'motion/react'
import { intro } from '../../data/applicationTesting.js'
import AtIcon from './atIcons.jsx'
import { AtLabel, Reveal, Disclaimer } from './atPrimitives.jsx'

function QualityVisual() {
  const reduce = useReducedMotion()
  const checks = [
    { label: 'Core journey verified', icon: 'CircleCheck' },
    { label: 'Edge case reviewed', icon: 'CircleCheck' },
    { label: 'Device matrix checked', icon: 'CircleCheck' },
  ]

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-8 rounded-[36px] bg-gradient-to-br from-brand/10 via-transparent to-brand-soft/10 blur-2xl" aria-hidden="true" />

      {/* node web */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 480 420" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M48 70 L190 120 L330 60" stroke="#8BC400" strokeOpacity="0.35" strokeWidth="1" className="at-dash" />
        <path d="M190 120 L130 250 L300 300 L400 220" stroke="#D9EC9F" strokeOpacity="0.3" strokeWidth="1" className="at-dash" />
        <path d="M300 300 L330 60" stroke="#A3D900" strokeOpacity="0.3" strokeWidth="1" />
        {[
          [48, 70],
          [190, 120],
          [330, 60],
          [130, 250],
          [300, 300],
          [400, 220],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4" fill="#0b1020" stroke={i % 2 ? '#D9EC9F' : '#A3D900'} strokeWidth="1.5" />
        ))}
      </svg>

      {/* verification card */}
      <div className="relative ml-auto w-[86%] rounded-[22px] border border-hairline bg-white p-5 shadow-[0_40px_80px_-50px_rgba(21,26,45,0.45)]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9.5px] tracking-[0.2em] text-smoke uppercase">Verification checklist</p>
          <AtIcon name="ShieldCheck" className="h-4 w-4 text-moss" />
        </div>
        <ul className="mt-4 space-y-3">
          {checks.map((check, i) => (
            <motion.li
              key={check.label}
              initial={reduce ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              className="flex items-center gap-3 rounded-xl border border-hairline bg-mist px-3.5 py-3"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/15 text-moss">
                <AtIcon name={check.icon} className="h-4 w-4" />
              </span>
              <span className="text-[13px] font-medium text-graphite">{check.label}</span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-night px-3.5 py-3">
          <span className="font-mono text-[9.5px] tracking-wider text-white/45 uppercase">Confidence</span>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((n) => (
              <span key={n} className={`h-1.5 w-5 rounded-full ${n < 4 ? 'bg-gradient-to-r from-brand to-brand-soft' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* code card */}
      <div className="relative mt-4 mr-auto w-[78%] rounded-[18px] border border-white/10 bg-night p-4 shadow-[0_30px_60px_-35px_rgba(11,16,32,0.8)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-brand-soft/50" />
          <span className="ml-2 font-mono text-[9px] tracking-wider text-white/25">quality.spec.js</span>
        </div>
        <pre className="mt-3 overflow-hidden font-mono text-[10px] leading-relaxed text-white/50">
          <code>
            <span className="text-brand-bright">test</span>('<span className="text-brand-soft/80">checkout flow</span>', async () =&gt; {'{'}
            {'\n'}  await page.<span className="text-white/70">open</span>('/cart');
            {'\n'}  <span className="text-brand-bright">expect</span>(order.<span className="text-white/70">total</span>).<span className="text-brand-bright">toBe</span>(true);
            {'\n'}{'}'});
          </code>
        </pre>
      </div>

      {/* floating chip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute top-[38%] -left-2 hidden items-center gap-2 rounded-full border border-hairline bg-white px-3.5 py-2 shadow-[0_18px_40px_-20px_rgba(21,26,45,0.4)] sm:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <span className="font-mono text-[9px] tracking-wider text-graphite uppercase">Issue caught early</span>
      </motion.div>

      <div className="mt-4 text-right">
        <Disclaimer>{intro.note}</Disclaimer>
      </div>
    </div>
  )
}

export default function Introduction() {
  return (
    <section id="overview" className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 at-grid-light [mask-image:radial-gradient(ellipse_at_20%_40%,black,transparent_70%)]" aria-hidden="true" />

      <div className="at-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <AtLabel tone="dark">{intro.eyebrow}</AtLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="at-title mt-5 text-[clamp(2rem,4.4vw,3.4rem)] text-graphite">{intro.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-smoke sm:text-[17px]">{intro.body}</p>
          </Reveal>

          <ul className="mt-10 space-y-0 border-t border-hairline">
            {intro.principles.map((principle, i) => (
              <Reveal key={principle.title} delay={0.2 + i * 0.08} as="li">
                <div className="group flex items-start gap-5 border-b border-hairline py-5">
                  <span className="font-mono text-[10.5px] text-moss/80">0{i + 1}</span>
                  <div className="flex-1">
                    <h3 className="text-[15.5px] font-semibold text-graphite">{principle.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-smoke">{principle.text}</p>
                  </div>
                  <AtIcon
                    name="ArrowUpRight"
                    className="mt-1 h-4 w-4 shrink-0 text-hairline transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-moss"
                  />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15}>
          <QualityVisual />
        </Reveal>
      </div>
    </section>
  )
}
