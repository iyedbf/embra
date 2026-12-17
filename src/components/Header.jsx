import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import Wordmark from './Wordmark'
import { EASE } from './Reveal'

const LINKS = [
  { label: 'Home', view: 'home', section: 'top' },
  { label: 'Mission', view: 'home', section: 'mission' },
  { label: 'Botanicals', view: 'home', section: 'botanicals' },
  { label: 'FAQ', view: 'home', section: 'faq' },
  { label: 'Shop', view: 'shop' },
]

export default function Header({ view, cartCount, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (link) => {
    setMenuOpen(false)
    onNavigate(link.view, link.section)
  }

  const isActive = (link) => (link.view === 'shop' ? view === 'shop' : view === 'home' && link.section === 'top')

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-forest-950/92 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 transition-all duration-500 sm:px-8 ${scrolled ? 'py-3' : 'py-5 md:py-6'}`}
      >
        <div className="flex items-center">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/20 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>

        <div className="flex flex-col items-center">
          <button onClick={() => onNavigate('home', 'top')} className="focus:outline-none" aria-label="EMBER home">
            <Wordmark gradient className="text-2xl sm:text-[1.7rem]" />
          </button>
          <nav
            className={`hidden items-center gap-8 overflow-hidden transition-all duration-500 md:flex ${
              scrolled ? 'mt-1.5' : 'mt-3'
            }`}
          >
            {LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => go(link)}
                className={`group relative py-1 text-[10px] uppercase tracking-[0.26em] transition-colors duration-300 ${
                  isActive(link) ? 'text-cream-50' : 'text-cream-300 hover:text-cream-50'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-cream-50/80 transition-all duration-500 ${
                    isActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-end gap-5">
          <button
            onClick={() => onNavigate('shop')}
            className="group relative hidden pb-1.5 text-[10px] uppercase tracking-[0.3em] text-cream-50 md:block"
          >
            Shop Now
            <span className="absolute bottom-0 left-0 h-px w-full origin-right bg-cream-50/70 transition-transform duration-500 group-hover:scale-x-50" />
          </button>
          <button
            onClick={() => onNavigate('shop')}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 transition-colors duration-300 hover:border-ember hover:text-ember"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingBag size={17} strokeWidth={1.5} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-semibold text-cream-50"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden border-t border-cream-100/10 bg-forest-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, ease: EASE, duration: 0.5 }}
                  onClick={() => go(link)}
                  className="border-b border-cream-100/5 py-4 text-center font-serif text-2xl text-cream-100 last:border-0"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-ember via-ember-light to-kraft" />
    </motion.header>
  )
}
