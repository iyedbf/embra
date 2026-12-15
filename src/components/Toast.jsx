import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Toast({ toast, onView, raised = false }) {
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-[55] flex justify-center px-4 ${raised ? 'bottom-24 lg:bottom-6' : 'bottom-6'}`}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="pointer-events-auto flex items-center gap-4 rounded-full border border-cream-100/15 bg-forest-900/90 py-2.5 pl-3 pr-2.5 shadow-2xl backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage text-forest-950">
              <Check size={15} />
            </span>
            <span className="text-[12px] text-cream-100">
              <span className="font-medium">{toast.name}</span> added to your Ritual Bag
            </span>
            {onView && (
              <button onClick={onView} className="rounded-full bg-cream-100 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-forest-950 transition-colors hover:bg-ember hover:text-cream-50">
                View Bag
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
