import { useMemo, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Leaf } from 'lucide-react'
import PackStage from './PackStage'
import { EASE } from './Reveal'
import useMediaQuery from '../useMediaQuery'

const HEADLINE = ['The', 'Conscious', 'Ritual']
const CLAIMS = ['Tobacco free', 'Nicotine free', 'Additive free']
const STATS = [
  { value: '0%', label: 'Nicotine' },
  { value: '10', label: 'Cigarettes / pack' },
  { value: '7 TND', label: 'Delivery · Tunisia' },
]

function Pollen() {
  const specks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        size: 2 + ((i * 7) % 4),
        delay: `${(i * 1.3) % 14}s`,
        duration: `${12 + ((i * 5) % 10)}s`,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {specks.map((s, i) => (
        <span
          key={i}
          className="absolute bottom-[-10px] animate-float-up rounded-full bg-kraft/70 blur-[1px]"
          style={{ left: s.left, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  )
}

export default function Hero({ onNavigate }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const packY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <section id="top" ref={ref} className="grain relative flex min-h-[100svh] items-center overflow-clip">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <motion.img
          src="/images/hero-bg.jpg"
          alt=""
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
          className="h-full w-full object-cover object-left"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/40 via-forest-950/45 to-forest-950/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-transparent to-forest-950" />
      <Pollen />

      <motion.div
        style={isDesktop ? { opacity: fade } : undefined}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-4 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-2 lg:gap-6 lg:pb-20 lg:pt-32"
      >
        <motion.div
          style={isDesktop ? { y: packY } : undefined}
          className="relative order-2 mx-auto aspect-square w-full max-w-[340px] lg:order-1 lg:aspect-[4/5] lg:max-w-[480px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.6, ease: EASE }}
            className="absolute inset-[12%] rounded-full bg-ember/25 blur-[90px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
            className="h-full w-full"
          >
            <PackStage />
          </motion.div>
        </motion.div>

        <motion.div style={isDesktop ? { y: contentY } : undefined} className="order-1 text-center lg:order-2 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            className="eyebrow mb-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-cream-100/15 bg-forest-950/40 px-3.5 py-2 !text-[9px] !tracking-[0.2em] text-sage-light backdrop-blur-md sm:mb-7 sm:gap-2.5 sm:px-4 sm:!text-[10.5px] sm:!tracking-[0.32em]"
          >
            <Leaf size={13} strokeWidth={1.6} className="text-ember-light" />
            Pure Botanical Herbal Cigarettes
          </motion.div>

          <h1 className="font-serif text-[3.4rem] font-light leading-[0.95] text-cream-50 sm:text-7xl xl:text-[5.6rem]">
            {HEADLINE.map((word, i) => (
              <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                <motion.span
                  className={`inline-block ${word === 'Conscious' ? 'italic text-ember-light' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.55 + i * 0.12, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } } }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            {CLAIMS.map((claim) => (
              <motion.li
                key={claim}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { ease: EASE, duration: 0.7 } } }}
                className="rounded-full border border-cream-100/15 bg-cream-100/5 px-4 py-1.5 text-[10.5px] uppercase tracking-[0.22em] text-cream-200 backdrop-blur-sm"
              >
                {claim}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <button onClick={() => onNavigate('shop')} className="btn-primary group px-9 py-4">
              Shop Herbal Packs
              <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <button onClick={() => onNavigate('home', 'mission')} className="btn-ghost px-9 py-4">
              Our Mission
            </button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.6 }}
            className="mt-14 grid max-w-md grid-cols-3 divide-x divide-cream-100/10 border-t border-cream-100/10 pt-6 max-lg:mx-auto"
          >
            {STATS.map((s) => (
              <div key={s.label} className="px-3 first:pl-0">
                <dt className="font-serif text-3xl text-cream-50">{s.value}</dt>
                <dd className="mt-1 text-[9.5px] uppercase tracking-[0.18em] text-cream-400">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => onNavigate('home', 'mission')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[9.5px] uppercase tracking-[0.3em] text-cream-300 sm:flex"
        aria-label="Scroll to mission"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-cream-100/15">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-full bg-ember"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.button>
    </section>
  )
}
