import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import PackVisual from './PackVisual'
import { EASE } from './Reveal'
import { DELIVERY_FEE, GOVERNORATES, PRODUCTS } from '../data'

const EMPTY_FORM = { name: '', phone: '', city: 'Tunis', address: '' }

export default function Cart({ cart, onUpdateQty, onSubmitOrder }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const lines = cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id)
    return { ...item, product, total: product.price * item.qty }
  })
  const totalQty = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.total, 0)
  const total = subtotal + DELIVERY_FEE

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!lines.length) return
    onSubmitOrder({
      customer: { ...form, name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim() },
      lines: lines.map((l) => ({ name: l.product.name, qty: l.qty, total: l.total })),
      subtotal,
      total,
    })
    setForm(EMPTY_FORM)
  }

  return (
    <div className="rounded-[1.75rem] border border-cream-100/10 bg-forest-900/80 p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-cream-100/10 pb-5">
        <h2 className="font-serif text-3xl text-cream-50">Your Ritual Bag</h2>
        <span className="rounded-full border border-cream-100/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cream-300">
          {totalQty} {totalQty === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {lines.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-10 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream-100/10 text-cream-400">
            <ShoppingBag size={22} strokeWidth={1.3} />
          </span>
          <p className="mt-5 text-sm font-light text-cream-300">Your bag is currently empty.</p>
          <p className="mt-1 text-xs font-light text-cream-400">Select a Single Pack or Bundle to begin.</p>
        </motion.div>
      ) : (
        <>
          <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <motion.li
                  key={line.id}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex items-center gap-4 rounded-2xl border border-cream-100/10 bg-forest-950/50 p-3"
                >
                  <div className="h-16 w-16 shrink-0 rounded-xl bg-forest-800">
                    <PackVisual count={line.product.packs} size="md" interactive={false} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-lg leading-tight text-cream-50">{line.product.name}</h4>
                    <p className="truncate text-[9.5px] uppercase tracking-[0.14em] text-cream-400">{line.product.subtitle}</p>
                    <motion.p key={line.total} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="mt-1 text-xs font-medium text-ember-light">
                      {line.total} TND
                    </motion.p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-cream-100/15 bg-forest-950 p-1">
                    <button
                      onClick={() => onUpdateQty(line.id, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-cream-300 transition-colors hover:bg-ember hover:text-cream-50"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-5 text-center text-xs font-medium text-cream-50">{line.qty}</span>
                    <button
                      onClick={() => onUpdateQty(line.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-cream-300 transition-colors hover:bg-ember hover:text-cream-50"
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-6 space-y-3 border-t border-cream-100/10 pt-5 text-sm">
            <div className="flex justify-between font-light text-cream-300">
              <span>Subtotal</span>
              <span>{subtotal} TND</span>
            </div>
            <div className="flex justify-between font-light text-cream-300">
              <span>Delivery Fee (All Tunisia)</span>
              <span>{DELIVERY_FEE} TND</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-cream-100/10 pt-4">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-cream-100">Total (Cash on Delivery)</span>
              <motion.span key={total} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="shrink-0 whitespace-nowrap font-serif text-3xl text-cream-50">
                {total} TND
              </motion.span>
            </div>
          </div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-8 space-y-4 border-t border-cream-100/10 pt-7"
          >
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-cream-100">Delivery Details</h3>
            <label className="block">
              <span className="mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-cream-400">Full Name *</span>
              <input required value={form.name} onChange={update('name')} placeholder="e.g. Amine Ben Ali" className="field" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-cream-400">Phone Number *</span>
                <input required type="tel" value={form.phone} onChange={update('phone')} placeholder="e.g. 50 123 456" className="field" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-cream-400">Governorate *</span>
                <select required value={form.city} onChange={update('city')} className="field">
                  {GOVERNORATES.map((g) => (
                    <option key={g.value} value={g.value} className="bg-forest-900">
                      {g.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-cream-400">Street Address *</span>
              <input required value={form.address} onChange={update('address')} placeholder="Street, building, neighborhood..." className="field" />
            </label>
            <button type="submit" className="btn-primary mt-2 w-full px-4 py-4 !tracking-[0.16em] sm:!tracking-[0.24em]">
              Confirm Order<span className="hidden sm:inline"> · Pay on Delivery</span>
            </button>
          </motion.form>
        </>
      )}
    </div>
  )
}
