import { AnimatePresence, motion } from 'framer-motion'
import { DELIVERY_FEE } from '../data'

export default function OrderModal({ order, onClose }) {
  return (
    <AnimatePresence>
      {order && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-[1.75rem] border border-cream-100/15 bg-forest-900 p-8 text-center shadow-2xl"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-ember/60 bg-ember/10 text-ember-light">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="eyebrow text-sage-light">Order Confirmed</span>
            <h3 className="mt-2 font-serif text-4xl text-cream-50">Thank You, {order.customer.name}</h3>
            <p className="mt-4 text-[13px] font-light leading-relaxed text-cream-300">
              Your botanical ritual order has been received. Our courier will contact you shortly to confirm delivery to{' '}
              <span className="text-cream-50">
                {order.customer.city} ({order.customer.address})
              </span>
              .
            </p>
            <div className="mt-6 space-y-2 rounded-2xl border border-cream-100/10 bg-forest-950/60 p-5 text-left text-xs text-cream-300">
              {order.lines.map((l) => (
                <div key={l.name} className="flex justify-between">
                  <span>
                    {l.qty}x {l.name}
                  </span>
                  <span>{l.total} TND</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-cream-100/10 pt-2 text-cream-400">
                <span>Delivery Fee</span>
                <span>{DELIVERY_FEE} TND</span>
              </div>
              <div className="flex justify-between border-t border-cream-100/15 pt-2 font-medium text-cream-50">
                <span>Total Due on Delivery</span>
                <span>{order.total} TND</span>
              </div>
              <div className="pt-1 text-[10px] text-cream-400">Contact: {order.customer.phone}</div>
            </div>
            <button onClick={onClose} className="btn-primary mt-7 w-full py-3.5">
              Return to Sanctuary
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
