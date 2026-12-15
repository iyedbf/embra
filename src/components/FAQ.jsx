import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal, { EASE } from './Reveal'
import { FAQS } from '../data'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative scroll-mt-20 bg-forest-950 px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <span className="eyebrow flex items-center gap-3 text-sage-light">
                <span className="h-px w-10 bg-ember" /> Questions &amp; Clarity
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.05] text-cream-50 sm:text-6xl">
                Frequently Asked <span className="italic text-ember-light">Questions</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-[14px] font-light leading-[1.85] text-cream-300">
                Everything you need to know about our tobacco-free botanical ritual, its ingredients and delivery across Tunisia.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-cream-100/10">
            {FAQS.map((item, i) => {
              const isOpen = open === i
              return (
                <Reveal key={item.question} delay={i * 0.06} y={20} className="border-b border-cream-100/10">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-5">
                      <span className={`font-serif text-base transition-colors duration-300 ${isOpen ? 'text-ember' : 'text-cream-400'}`}>
                        0{i + 1}
                      </span>
                      <span
                        className={`font-serif text-2xl leading-snug transition-colors duration-300 sm:text-[1.7rem] ${
                          isOpen ? 'text-cream-50' : 'text-cream-200 group-hover:text-cream-50'
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen ? 'border-ember bg-ember text-cream-50' : 'border-cream-100/20 text-cream-200 group-hover:border-ember'
                      }`}
                    >
                      <Plus size={16} strokeWidth={1.5} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 pl-10 text-[14.5px] font-light leading-[1.9] text-cream-300">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
