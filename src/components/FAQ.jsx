import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionIntro from './SectionIntro'
import Reveal, { EASE } from './Reveal'
import { FAQS } from '../data'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionIntro
        eyebrow="Questions & Clarity"
        title={
          <>
            Frequently Asked <span className="block font-semibold">Questions</span>
          </>
        }
        text="Everything you need to know about our tobacco-free botanical ritual, its ingredients and delivery across Tunisia."
      />

      <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-[1.75rem] border border-cream-50/12 bg-forest-950/40 px-5 backdrop-blur-md sm:px-9">
        {FAQS.map((item, i) => {
          const isOpen = open === i
          return (
            <Reveal key={item.question} delay={i * 0.06} y={16} className="border-b border-cream-50/12 last:border-0">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-5 py-6 text-left sm:py-7"
                aria-expanded={isOpen}
              >
                <span className="flex items-baseline gap-4 sm:gap-5">
                  <span className={`text-[10px] tracking-[0.3em] transition-colors duration-300 ${isOpen ? 'text-ember-light' : 'text-cream-300'}`}>
                    0{i + 1}
                  </span>
                  <span
                    className={`font-serif text-xl leading-snug transition-colors duration-300 sm:text-[1.6rem] ${
                      isOpen ? 'text-cream-50' : 'text-cream-200 group-hover:text-cream-50'
                    }`}
                  >
                    {item.question}
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    isOpen ? 'border-cream-50 bg-cream-50 text-forest-950' : 'border-cream-50/25 text-cream-100 group-hover:border-cream-50/60'
                  }`}
                >
                  <Plus size={15} strokeWidth={1.5} />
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
                    <p className="pb-7 pl-8 text-[14px] font-light leading-[1.9] text-cream-200/85 sm:pl-10">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
