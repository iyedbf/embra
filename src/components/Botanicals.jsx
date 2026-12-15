import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf } from 'lucide-react'
import Reveal, { staggerChild, staggerParent } from './Reveal'
import { BOTANICALS } from '../data'

export default function Botanicals() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="botanicals" ref={ref} className="relative scroll-mt-20 overflow-clip bg-cream-100 px-5 py-28 text-forest-900 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(17,23,17,0.45)] sm:aspect-[4/4.4]">
            <motion.img
              style={{ y: imgY, scale: 1.18 }}
              src="/images/botanicals.jpg"
              alt="Chamomile blossoms, mullein and raspberry leaves"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            style={{ y: badgeY }}
            className="absolute -bottom-8 right-4 flex items-center gap-4 rounded-2xl bg-forest-900 px-6 py-5 text-cream-100 shadow-2xl sm:-right-8"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/15 text-ember-light">
              <Leaf size={18} strokeWidth={1.5} />
            </span>
            <div>
              <div className="font-serif text-2xl leading-none">100%</div>
              <div className="mt-1 text-[9.5px] uppercase tracking-[0.2em] text-cream-300">Sun-dried organic herbs</div>
            </div>
          </motion.div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow flex items-center gap-3 text-forest-600">
              <span className="h-px w-10 bg-ember" /> The Organic Blend
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-5xl font-light leading-[1.05] sm:text-6xl">
              Three botanicals.
              <br />
              <span className="italic text-ember">Nothing else.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-[15px] font-light leading-[1.9] text-forest-700">
              Unlike harsh commercial tobacco, herbal cigarettes burn gently with a light, floral, and slightly earthy aroma—leaving a clean botanical aftertaste.
            </p>
          </Reveal>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-12 divide-y divide-forest-900/10 border-y border-forest-900/10"
          >
            {BOTANICALS.map((b, i) => (
              <motion.li key={b.latin} variants={staggerChild} className="group flex items-start gap-6 py-6">
                <span className="mt-1 font-serif text-lg text-ember">0{i + 1}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl italic transition-transform duration-500 group-hover:translate-x-1.5 sm:text-3xl">{b.latin}</h3>
                    <span className="rounded-full border border-forest-900/15 px-3 py-1 text-[9.5px] uppercase tracking-[0.2em] text-forest-700">
                      {b.role}
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px] font-light text-forest-700">
                    <span className="font-medium text-forest-900">{b.common}</span> — {b.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
