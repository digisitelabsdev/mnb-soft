import { products } from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import { Reveal, SectionHeading } from './ui/Primitives.jsx'
import Icon from './ui/icons.jsx'

export default function ProductEcosystem() {
  return (
    <section id="ecosystem" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our digital ecosystem"
              title="Everything Your Business Needs. Connected."
              intro="Four products, one design approach. Each platform solves a specific business job, and each one connects to the wider MNB Soft ecosystem."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/15 text-[#5d8300]">
                <Icon name="Boxes" className="h-4.5 w-4.5" />
              </span>
              <p className="text-[12px] leading-snug text-muted">
                One growing family of
                <span className="font-bold text-ink"> SaaS, billing, hosting </span>
                and commerce products.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 space-y-6 sm:mt-14 sm:space-y-7">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
