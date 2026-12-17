import { motion } from 'framer-motion'
import { EASE } from './Reveal'

export default function Line({ className = '', delay = 0 }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: EASE }}
      className={`mx-auto block w-px origin-top bg-gradient-to-b from-cream-50/0 via-cream-50/35 to-cream-50/0 ${className}`}
    />
  )
}
