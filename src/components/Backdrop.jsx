import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE } from './Reveal'

export default function Backdrop() {
  const { scrollY } = useScroll()
  const veil = useTransform(scrollY, [0, 900], [0, 0.5])
  const scale = useTransform(scrollY, [0, 4000], [1, 1.1])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-forest-950">
      <motion.div
        initial={{ scale: 1.14, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.6, ease: EASE }}
        className="absolute inset-0"
      >
        <motion.picture style={{ scale }} className="block h-full w-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-nature-mobile.jpg" />
          <img src="/images/hero-nature.jpg" alt="" className="h-full w-full object-cover" />
        </motion.picture>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/25 to-forest-950/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(11,15,11,0.55)_100%)]" />
      <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-forest-950" />
    </div>
  )
}
