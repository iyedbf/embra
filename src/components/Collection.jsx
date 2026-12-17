import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import SectionIntro from './SectionIntro'
import Reveal, { staggerChild, staggerParent } from './Reveal'
import { DELIVERY_FEE, PRODUCTS } from '../data'

export default function Collection({ onAdd, onNavigate }) {
  return (
    <section id="collection" className="relative scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionIntro
        eyebrow="The Collection"
        title={
          <>
            Herbal Packs <span className="block font-semibold">&amp; Bundles</span>
          </>
        }
        text={`Each pack contains 10 hand-crafted, nicotine-free botanical cigarettes. Flat ${DELIVERY_FEE} TND delivery fee anywhere in Tunisia.`}
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto mt-16 grid max-w-7xl gap-5 md:grid-cols-3"
      >
        {PRODUCTS.map((product) => (
          <motion.div key={product.id} variants={staggerChild} className="flex">
            <ProductCard product={product} onAdd={onAdd} />
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.1} className="mx-auto mt-14 w-full max-w-sm">
        <button
          onClick={() => onNavigate('shop')}
          className="group w-full rounded-full border border-cream-50/60 py-4 text-[10.5px] uppercase tracking-[0.3em] text-cream-50 transition-colors duration-500 hover:border-ember-light hover:text-ember-light"
        >
          <span className="inline-block transition-[letter-spacing] duration-500 group-hover:tracking-[0.38em]">Visit the Shop</span>
        </button>
      </Reveal>
    </section>
  )
}
