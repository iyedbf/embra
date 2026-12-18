import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Mission from './components/Mission'
import Botanicals from './components/Botanicals'
import Collection from './components/Collection'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import Shop from './components/Shop'
import OrderModal from './components/OrderModal'
import Toast from './components/Toast'
import AmbientPlayer from './components/AmbientPlayer'
import Backdrop from './components/Backdrop'
import EmberCursor from './components/EmberCursor'
import { EASE } from './components/Reveal'
import { PRODUCTS } from './data'

const scrollToSection = (id) => {
  if (!id || id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const [view, setView] = useState(() => (window.location.hash === '#shop' ? 'shop' : 'home'))
  const [cart, setCart] = useState([])
  const [order, setOrder] = useState(null)
  const [toast, setToast] = useState(null)
  const pendingSection = useRef(null)
  const toastTimer = useRef(null)

  const navigate = useCallback(
    (nextView, section = null) => {
      if (nextView === view) {
        scrollToSection(section)
        return
      }
      pendingSection.current = section
      window.history.replaceState(null, '', nextView === 'shop' ? '#shop' : window.location.pathname)
      setView(nextView)
    },
    [view],
  )

  const handleExitComplete = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const section = pendingSection.current
    pendingSection.current = null
    if (section && section !== 'top') setTimeout(() => scrollToSection(section), 80)
  }

  const addToCart = (id) => {
    setCart((items) => {
      const existing = items.find((i) => i.id === id)
      return existing ? items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...items, { id, qty: 1 }]
    })
    const product = PRODUCTS.find((p) => p.id === id)
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), name: product.name })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }

  const updateQty = (id, delta) =>
    setCart((items) => items.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0))

  const submitOrder = (details) => {
    setOrder(details)
    setCart([])
  }

  const closeOrder = () => {
    setOrder(null)
    navigate('home')
  }

  useEffect(() => {
    const onHashChange = () => setView(window.location.hash === '#shop' ? 'shop' : 'home')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <Backdrop />
      <Header view={view} cartCount={cartCount} onNavigate={navigate} />

      <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {view === 'home' ? (
            <main>
              <Hero onNavigate={navigate} />
              <Marquee />
              <Mission />
              <Botanicals />
              <Collection onAdd={addToCart} onNavigate={navigate} />
              <FAQ />
              <FinalCTA onNavigate={navigate} />
            </main>
          ) : (
            <Shop cart={cart} onAdd={addToCart} onUpdateQty={updateQty} onSubmitOrder={submitOrder} onNavigate={navigate} />
          )}
        </motion.div>
      </AnimatePresence>

      <Footer onNavigate={navigate} />
      {view === 'shop' && cartCount > 0 && <div aria-hidden="true" className="h-24 bg-forest-950/70 lg:hidden" />}
      <Toast toast={toast} onView={view === 'home' ? () => navigate('shop') : null} raised={view === 'shop'} />
      <OrderModal order={order} onClose={closeOrder} />
      <AmbientPlayer raised={view === 'shop' && cartCount > 0} />
      <EmberCursor />
    </>
  )
}
