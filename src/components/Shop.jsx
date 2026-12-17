import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Clock, ShoppingBag, Truck, Wallet } from 'lucide-react'
import Cart from './Cart'
import ProductCard from './ProductCard'
import Wordmark from './Wordmark'
import { EASE, staggerChild, staggerParent } from './Reveal'
import { DELIVERY_FEE, PRODUCTS } from '../data'

const PERKS = [
  { icon: Truck, label: `Flat ${DELIVERY_FEE} TND delivery`, sub: 'All governorates' },
  { icon: Wallet, label: 'Cash on delivery', sub: 'Pay at your door' },
  { icon: Clock, label: '24 – 72 hours', sub: 'Across Tunisia' },
]

export default function Shop({ cart, onAdd, onUpdateQty, onSubmitOrder, onNavigate }) {
  const count = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + PRODUCTS.find((p) => p.id === i.id).price * i.qty, 0)
  const total = subtotal + (count > 0 ? DELIVERY_FEE : 0)

  return (
    <main className="relative min-h-screen overflow-clip px-5 pb-28 pt-32 sm:px-8 sm:pt-44">

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerParent}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <motion.button
            variants={staggerChild}
            onClick={() => onNavigate('home')}
            className="group mb-8 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-cream-300 transition-colors hover:text-ember"
          >
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" />
            Back to Sanctuary
          </motion.button>
          <motion.span variants={staggerChild} className="inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.42em] text-cream-200 sm:text-[10.5px]">
            <Wordmark className="text-xs text-cream-100" /> Collection
          </motion.span>
          <motion.h1 variants={staggerChild} className="mt-5 font-serif text-[2.8rem] font-light leading-[1.02] text-cream-50 [text-shadow:0_2px_24px_rgba(5,8,5,0.55)] sm:text-7xl">
            Herbal Packs <span className="block font-semibold">&amp; Bundles</span>
          </motion.h1>
          <motion.p variants={staggerChild} className="mt-6 max-w-lg text-[15px] font-light leading-[1.9] text-cream-200/90">
            Each pack contains 10 hand-crafted, nicotine-free botanical cigarettes. Flat {DELIVERY_FEE} TND delivery fee anywhere in Tunisia.
          </motion.p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {PERKS.map(({ icon: Icon, label, sub }) => (
            <li key={label} className="flex items-center gap-3 rounded-2xl border border-cream-50/12 bg-forest-950/40 px-4 py-3.5 backdrop-blur-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember/15 text-ember-light">
                <Icon size={16} strokeWidth={1.5} />
              </span>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-cream-100">{label}</div>
                <div className="text-[11px] font-light text-cream-400">{sub}</div>
              </div>
            </li>
          ))}
        </motion.ul>

        <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.6 } } }}
            className="min-w-0 space-y-6 lg:col-span-7"
          >
            {PRODUCTS.map((product) => (
              <motion.div key={product.id} variants={staggerChild}>
                <ProductCard product={product} onAdd={onAdd} horizontal />
              </motion.div>
            ))}
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="min-w-0 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div id="bag" className="scroll-mt-24">
              <Cart cart={cart} onUpdateQty={onUpdateQty} onSubmitOrder={onSubmitOrder} />
            </div>
          </motion.aside>
        </div>
      </div>

      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-100/10 bg-forest-950/95 px-5 pb-[calc(0.85rem+env(safe-area-inset-bottom))] pt-3.5 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ember/15 text-ember-light">
                  <ShoppingBag size={17} strokeWidth={1.5} />
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-semibold text-cream-50">
                    {count}
                  </span>
                </span>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-cream-400">Total</div>
                  <div className="font-serif text-xl text-cream-50">{total} TND</div>
                </div>
              </div>
              <button
                onClick={() => document.getElementById('bag')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary whitespace-nowrap px-6 py-3"
              >
                Checkout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
