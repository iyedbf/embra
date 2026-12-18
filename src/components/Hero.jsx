import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Line from './Line'
import { EASE } from './Reveal'

function useGhostFlicker() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer
    const schedule = () => {
      timer = setTimeout(() => {
        const el = ref.current
        if (el) {
          el.classList.remove('ghost-flicker')
          void el.offsetWidth
          el.classList.add('ghost-flicker')
        }
        schedule()
      }, 10000 + Math.random() * 10000)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [])

  return ref
}

const LINKS = [
  { label: 'Shop Herbal Packs', view: 'shop', primary: true },
  { label: 'Our Mission', view: 'home', section: 'mission' },
  { label: 'The Botanicals', view: 'home', section: 'botanicals' },
  { label: 'The Collection', view: 'home', section: 'collection' },
  { label: 'Questions', view: 'home', section: 'faq' },
]

export default function Hero({ onNavigate }) {
  const headlineRef = useGhostFlicker()

  return (
    <section
      id="top"
      className="relative overflow-clip text-center text-cream-50 [text-shadow:0_2px_24px_rgba(5,8,5,0.55)]"
    >
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center px-6 pt-32 sm:pt-40">
        <Line className="h-[8vh] sm:h-[10vh]" delay={0.6} />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="mt-6 text-[9.5px] uppercase tracking-[0.42em] text-cream-200 sm:text-[10.5px]"
        >
          Pure Botanical Herbal Cigarettes
        </motion.p>

        <h1 ref={headlineRef} onAnimationEnd={(e) => e.animationName === 'ghost-flicker' && e.currentTarget.classList.remove('ghost-flicker')} className="mt-6 font-serif leading-[0.92]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.3, delay: 1, ease: EASE }}
              className="block text-[2.9rem] font-light tracking-[-0.01em] sm:text-7xl lg:text-[5.4rem]"
            >
              The Conscious
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.3, delay: 1.15, ease: EASE }}
              className="block text-[3.6rem] font-semibold tracking-[-0.015em] sm:text-[5.6rem] lg:text-[6.8rem]"
            >
              Ritual
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="mt-5 whitespace-nowrap text-[8.5px] uppercase tracking-[0.16em] text-cream-200/90 sm:text-[10.5px] sm:tracking-[0.3em]"
        >
          Tobacco free <span className="mx-1.5 text-ember-light sm:mx-2">·</span> Nicotine free
          <span className="mx-1.5 text-ember-light sm:mx-2">·</span> Additive free
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, ease: EASE }}
          onClick={() => onNavigate('shop')}
          className="mt-9 rounded-full bg-ember/90 px-7 py-3 text-[10px] font-medium uppercase tracking-[0.3em] text-cream-50 shadow-[0_14px_40px_-14px_rgba(217,107,56,0.8)] backdrop-blur-sm transition-all duration-500 hover:bg-ember hover:tracking-[0.36em]"
        >
          Shop the Ritual
        </motion.button>

        <Line className="mt-8 min-h-[14vh] flex-1" delay={2} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-20 sm:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: EASE }}
          className="max-w-md py-8 text-[15px] font-light leading-[1.95] text-cream-100 sm:text-base"
        >
          EMBƎR is a herbal ritual. Cigarettes rolled by hand from sun-dried organic botanicals and wrapped in natural-fibre
          paper. No tobacco. No nicotine. Nothing added.
        </motion.p>

        <Line className="h-[12vh]" />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          className="mt-8 w-full max-w-sm"
        >
          {LINKS.map((link) => (
            <motion.li
              key={link.label}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
            >
              <button
                onClick={() => onNavigate(link.view, link.section)}
                className={`group relative w-full py-4 text-[10px] uppercase tracking-[0.3em] text-cream-50 transition-colors duration-500 hover:text-ember-light sm:text-[10.5px] ${
                  link.primary
                    ? 'mb-2 rounded-full border border-cream-50/60 hover:border-ember-light'
                    : 'border-b border-cream-50/25'
                }`}
              >
                <span className="inline-block transition-[letter-spacing] duration-500 group-hover:tracking-[0.38em]">{link.label}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
