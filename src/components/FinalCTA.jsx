import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import Wordmark from './Wordmark'

export default function FinalCTA({ onNavigate }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section ref={ref} className="grain relative overflow-clip px-5 py-32 text-center sm:px-8 sm:py-44">
      <motion.img style={{ y, scale: 1.3 }} src="/images/hero-bg.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-forest-950/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-transparent to-forest-950" />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <Reveal>
          <span className="eyebrow text-sage-light">Begin Your Botanical Ritual</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 inline-flex flex-wrap items-baseline justify-center gap-4 font-serif text-5xl font-light text-cream-50 sm:text-7xl">
            <span className="italic">Experience</span>
            <Wordmark gradient className="text-4xl sm:text-6xl" />
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-cream-300">
            Available in single packs of 10 botanical cigarettes or curated multi-pack bundles with flat-rate delivery across Tunisia.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <button onClick={() => onNavigate('shop')} className="btn-primary group mt-10 px-10 py-4">
            Shop Herbal Packs
            <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
