import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'
import Reveal, { staggerChild, staggerParent } from './Reveal'
import { DELIVERY_FEE, PRODUCTS } from '../data'

export default function Collection({ onAdd, onNavigate }) {
  return (
    <section id="collection" className="grain relative scroll-mt-20 overflow-clip bg-forest-900 px-5 py-28 sm:px-8 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-ember/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-3 text-sage-light">
              <span className="h-px w-8 bg-ember" /> The Collection <span className="h-px w-8 bg-ember" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-5xl font-light leading-[1.05] text-cream-50 sm:text-6xl">
              Herbal Cigarette Packs <span className="italic text-ember-light">&amp;</span> Bundles
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-[15px] font-light leading-relaxed text-cream-300">
              Each pack contains 10 hand-crafted, nicotine-free botanical cigarettes. Flat {DELIVERY_FEE} TND delivery fee anywhere in Tunisia.
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {PRODUCTS.map((product) => (
            <motion.div key={product.id} variants={staggerChild} className="flex">
              <ProductCard product={product} onAdd={onAdd} />
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-14 flex justify-center">
          <button onClick={() => onNavigate('shop')} className="btn-ghost group px-9 py-4">
            Visit the Shop
            <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
