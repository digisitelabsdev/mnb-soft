import { motion, useReducedMotion } from 'motion/react'
import { products } from '../data/products.js'
import { site } from '../data/siteData.js'
import Icon from './ui/icons.jsx'
import { ease } from './ui/Primitives.jsx'

const cardPositions = [
  { className: 'left-0 top-[3%]', anchor: [96, 74], edge: [148, 128] },
  { className: 'right-0 top-[3%]', anchor: [304, 74], edge: [252, 128] },
  { className: 'left-0 bottom-[3%]', anchor: [96, 326], edge: [148, 272] },
  { className: 'right-0 bottom-[3%]', anchor: [304, 326], edge: [252, 272] },
]

function EcosystemVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        className="pointer-events-none absolute inset-1/4 rounded-full bg-brand/20 blur-[70px]"
        aria-hidden="true"
      />

      <div className="relative w-full sm:aspect-square">
        <svg viewBox="0 0 400 400" className="absolute inset-0 hidden h-full w-full sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mnb-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8BC400" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#8BC400" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <motion.circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="rgba(255,255,255,0.11)"
            strokeDasharray="2 8"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '200px 200px' }}
          />
          <motion.circle
            cx="200"
            cy="200"
            r="118"
            fill="none"
            stroke="rgba(139,196,0,0.18)"
            strokeDasharray="1 10"
            animate={reduce ? undefined : { rotate: -360 }}
            transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '200px 200px' }}
          />

          {cardPositions.map((card, index) => (
            <motion.path
              key={card.className}
              d={`M200 200 C ${(200 + card.edge[0]) / 2} ${(200 + card.edge[1]) / 2}, ${card.edge[0]} ${
                card.edge[1]
              }, ${card.anchor[0]} ${card.anchor[1]}`}
              fill="none"
              stroke="url(#mnb-line)"
              strokeWidth="1.7"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.4 + index * 0.12, ease }}
            />
          ))}
        </svg>

        <div className="relative flex flex-col items-center gap-6 sm:block sm:h-full">
        <div className="sm:absolute sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
          <motion.div
            initial={reduce ? undefined : { scale: 0.9, opacity: 0 }}
            animate={reduce ? undefined : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease }}
            className="relative flex h-[112px] w-[112px] flex-col items-center justify-center gap-2 rounded-[28px] border border-white/20 bg-gradient-to-br from-[#26313d] to-[#131d2a] shadow-[0_0_0_10px_rgba(139,196,0,0.06),0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:h-32 sm:w-32"
          >
            <img src={site.logo.light} alt="" className="h-7 w-auto sm:h-8" aria-hidden="true" />
            <span className="font-mono text-[8px] tracking-[0.18em] text-white/45 uppercase">Digital hub</span>
            <span className="absolute -inset-px rounded-[26px] ring-1 ring-brand/30" aria-hidden="true" />
          </motion.div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 sm:contents">
        {products.map((product, index) => {
          const position = cardPositions[index]
          return (
            <motion.div
              key={product.id}
              className={`relative sm:absolute ${position.className} w-full sm:w-[46%] sm:max-w-[212px]`}
              initial={reduce ? undefined : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 + index * 0.1, ease }}
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, index % 2 === 0 ? -6 : 6, 0] }}
                transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
                className="group rounded-2xl border border-white/15 bg-white/[0.07] p-3 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors hover:border-brand/40 hover:bg-white/[0.1] sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-8 sm:w-8"
                    style={{ backgroundColor: `${product.accent}22`, color: product.accent }}
                  >
                    <Icon name={product.icon} className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate text-[12px] font-bold text-white sm:text-[13px]">{product.name}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-[9.5px] leading-snug text-white/45 sm:text-[10.5px]">
                  {product.category}
                </p>
              </motion.div>
            </motion.div>
          )
        })}
        </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-sm sm:mt-2">
        <span className="flex -space-x-1.5" aria-hidden="true">
          {products.map((product) => (
            <span
              key={product.id}
              className="h-2 w-2 rounded-full ring-2 ring-midnight"
              style={{ backgroundColor: product.accent }}
            />
          ))}
        </span>
        <p className="text-[11px] font-medium text-white/55">
          <span className="font-mono text-brand">4</span> connected products · one ecosystem
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden bg-midnight pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="absolute inset-0 surface-grid opacity-60" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-[#1e3a5f]/40 blur-[110px]"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-midnight" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
        <div className="max-w-xl">
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 text-brand-bright"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            MNB Soft Digital Ecosystem
          </motion.p>

          <motion.h1
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 text-[clamp(2.4rem,6.4vw,4.1rem)] leading-[1.02] font-extrabold text-white"
          >
            Digital Solutions Built for{' '}
            <span className="relative inline-block text-brand">
              Business.
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2 w-full text-brand/60"
                aria-hidden="true"
              >
                <path d="M2 8c40-6 96-7 196-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/65 sm:text-base"
          >
            Powerful digital products and technology solutions that help businesses automate operations, manage
            smarter and grow faster.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#ecosystem"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-midnight transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_18px_44px_-16px_rgba(139,196,0,0.75)]"
            >
              Explore Our Products
              <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Talk to Us
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-11 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {[
              { value: '15+', label: 'Years of experience' },
              { value: '4', label: 'Core products' },
              { value: '4', label: 'Office locations' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-extrabold text-white sm:text-[28px]">{stat.value}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-white/45">{stat.label}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.97 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <EcosystemVisual />
        </motion.div>
      </div>
    </section>
  )
}
