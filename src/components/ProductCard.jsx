import { motion, useReducedMotion } from 'motion/react'
import Icon from './ui/icons.jsx'
import ProductMockup from './ProductMockup.jsx'
import { ease } from './ui/Primitives.jsx'

export default function ProductCard({ product, index }) {
  const reduce = useReducedMotion()
  const isEven = index % 2 === 0

  return (
    <motion.article
      initial={reduce ? undefined : { opacity: 0, y: 34 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease }}
      className="group relative overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-50px_rgba(17,28,43,0.45)] sm:rounded-[32px]"
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, ${product.accent}, transparent 65%)` }}
        aria-hidden="true"
      />

      <div className={`grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-2 lg:gap-12 lg:p-11 ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-muted/70">PRODUCT {product.index}</span>
            <span className="h-px w-6 bg-line" aria-hidden="true" />
            <span className="text-[11px] font-semibold" style={{ color: product.accent }}>
              {product.category}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ backgroundColor: product.tint, color: product.accent }}
            >
              <Icon name={product.icon} className="h-4.5 w-4.5" />
            </span>
            <h3 className="text-2xl font-extrabold text-ink sm:text-[26px]">{product.name}</h3>
          </div>

          <h4 className="mt-4 text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.15] font-extrabold text-ink">
            {product.title}
          </h4>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">{product.description}</p>

          <ul className="mt-6 grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: product.tint, color: product.accent }}
                  aria-hidden="true"
                >
                  <Icon name="Check" className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span className="text-[12.5px] leading-snug text-ink/75">{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5"
            style={{ backgroundColor: product.accent }}
          >
            {product.cta}
            <Icon name="ArrowUpRight" className="h-4 w-4" />
          </a>
        </div>

        <div
          className="relative rounded-2xl p-4 sm:p-6"
          style={{ background: `linear-gradient(150deg, ${product.tint} 0%, #ffffff 75%)` }}
        >
          <div className="absolute inset-0 rounded-2xl ring-1 ring-black/[0.03]" aria-hidden="true" />
          <div className="relative transition-transform duration-500 group-hover:-translate-y-1">
            <ProductMockup variant={product.mockup} />
          </div>
          <p className="relative mt-3 font-mono text-[9px] tracking-[0.12em] text-muted/60 uppercase">
            Illustrative interface concept
          </p>
        </div>
      </div>
    </motion.article>
  )
}
