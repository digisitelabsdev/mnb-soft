import { products } from '../data/products.js'
import Icon from './ui/icons.jsx'
import { Reveal } from './ui/Primitives.jsx'

export default function ProductStrip() {
  return (
    <section aria-labelledby="product-strip-title" className="border-b border-line bg-white">
      <div className="container-x py-10 sm:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="product-strip-title" className="eyebrow text-muted">
            The product family
          </h2>
          <a
            href="#ecosystem"
            className="group inline-flex items-center gap-1.5 text-[12px] font-bold text-ink transition-colors hover:text-[#5d8300]"
          >
            See the full ecosystem
            <Icon name="ArrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <ul className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {products.map((product, index) => (
            <Reveal as="li" key={product.id} delay={index * 0.07} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <a href={product.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: product.tint, color: product.accent }}
                  >
                    <Icon name={product.icon} className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-[15px] font-bold text-ink group-hover:text-[#5d8300]">{product.name}</h3>
                </div>
                <p className="mt-3 min-h-[42px] text-[13px] leading-relaxed text-muted">{product.strip}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-ink/70 transition-colors group-hover:text-[#5d8300]">
                  Explore
                  <Icon
                    name="ArrowUpRight"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
