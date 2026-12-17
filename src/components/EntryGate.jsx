import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Wordmark from './Wordmark'
import { EASE } from './Reveal'

export default function EntryGate({ open, onEnter, onEnterMuted }) {
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: EASE } }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden bg-forest-950/40 px-6 text-center backdrop-blur-[6px]"
        >
          <motion.span
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, ease: EASE }}
            className="absolute left-1/2 top-0 h-[30vh] w-px origin-top bg-gradient-to-b from-cream-50/0 via-cream-50/35 to-cream-50/0"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          >
            <Wordmark gradient className="text-4xl sm:text-5xl" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="mt-6 text-[9.5px] uppercase tracking-[0.42em] text-cream-200 sm:text-[10.5px]"
          >
            The Conscious Ritual
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
            onClick={onEnter}
            className="group relative mt-14 flex h-32 w-32 items-center justify-center rounded-full border border-cream-50/50 text-[10.5px] uppercase tracking-[0.34em] text-cream-50 transition-colors duration-500 hover:border-ember-light hover:text-ember-light"
          >
            <span className="absolute inset-0 animate-ping rounded-full border border-cream-50/20 [animation-duration:2.8s]" />
            <span className="absolute inset-2 rounded-full border border-cream-50/10" />
            <span className="pl-[0.34em]">Enter</span>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-8 text-[9px] uppercase tracking-[0.3em] text-cream-300/80"
          >
            Best experienced with sound
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            onClick={onEnterMuted}
            className="mt-3 text-[9px] uppercase tracking-[0.3em] text-cream-400/70 underline-offset-4 transition-colors hover:text-cream-100 hover:underline"
          >
            Enter without sound
          </motion.button>

          <motion.span
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, delay: 0.4, ease: EASE }}
            className="absolute bottom-0 left-1/2 h-[18vh] w-px origin-bottom bg-gradient-to-b from-cream-50/0 via-cream-50/35 to-cream-50/0"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
