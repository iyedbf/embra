import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus } from 'lucide-react'
import PackVisual from './PackVisual'
import { DELIVERY_FEE } from '../data'

export default function ProductCard({ product, onAdd, horizontal = false }) {
  const [added, setAdded] = useState(false)
  const perPack = product.price / product.packs

  const handleAdd = () => {
    onAdd(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative flex overflow-hidden rounded-[1.75rem] border bg-forest-950/45 backdrop-blur-md transition-colors duration-500 ${
        product.featured ? 'border-ember/45' : 'border-cream-50/12 hover:border-cream-50/30'
      } ${horizontal ? 'flex-col sm:flex-row' : 'flex-col'}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(44,58,42,0.7)_0%,rgba(11,15,11,0.35)_75%)] ${
          horizontal ? 'aspect-square sm:aspect-auto sm:w-64' : 'aspect-[5/4]'
        }`}
      >
        <div className="absolute inset-[18%] rounded-full bg-ember/0 blur-3xl transition-colors duration-700 group-hover:bg-ember/20" />
        <PackVisual count={product.packs} size={horizontal ? 'sm' : 'md'} />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur-md ${
            product.featured ? 'bg-ember text-cream-50' : 'border border-cream-100/20 bg-forest-950/70 text-cream-100'
          }`}
        >
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-3xl text-cream-50">{product.name}</h3>
            <p className="mt-1 text-[10.5px] uppercase tracking-[0.18em] text-sage-light">{product.subtitle}</p>
          </div>
          <div className="shrink-0 text-right">
            <div className="font-serif text-3xl text-cream-50">
              {product.price}
              <span className="ml-1 text-base text-cream-300">TND</span>
            </div>
            {product.packs > 1 && (
              <div className="text-[10px] uppercase tracking-[0.14em] text-cream-400">
                {perPack % 1 === 0 ? perPack : perPack.toFixed(1)} TND / pack
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 flex-1 text-[13px] font-light leading-[1.8] text-cream-300">{product.description}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-cream-100/10 pt-5">
          <span className="whitespace-nowrap text-[9.5px] uppercase tracking-[0.14em] text-cream-400 sm:text-[10px] sm:tracking-[0.18em]">
            + {DELIVERY_FEE} TND Delivery
          </span>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleAdd}
            className={`relative inline-flex min-w-[8.5rem] items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:min-w-[9.5rem] sm:px-6 sm:text-[10.5px] sm:tracking-[0.22em] ${
              added ? 'bg-sage text-forest-950' : 'bg-cream-100 text-forest-950 hover:bg-ember hover:text-cream-50'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'added' : 'add'}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2"
              >
                {added ? <Check size={14} /> : <Plus size={14} />}
                {added ? 'Added' : 'Add to Bag'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
