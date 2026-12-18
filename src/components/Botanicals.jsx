import { motion } from 'framer-motion'
import SectionIntro from './SectionIntro'
import { staggerChild, staggerParent } from './Reveal'
import { BOTANICALS } from '../data'

export default function Botanicals() {
  return (
    <section id="botanicals" className="relative scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionIntro
        eyebrow="The Organic Blend"
        title={
          <>
            Light, floral, <span className="block font-semibold">earthy.</span>
          </>
        }
        text="Unlike harsh commercial tobacco, herbal cigarettes burn gently with a light, floral, and slightly earthy aroma—leaving a clean botanical aftertaste."
      />

      <motion.ul
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3"
      >
        {BOTANICALS.map((b, i) => (
          <motion.li
            key={b.latin}
            variants={staggerChild}
            className="flex flex-col items-center rounded-[1.75rem] border border-cream-50/12 bg-forest-950/40 px-6 py-9 text-center backdrop-blur-md"
          >
            <span className="text-[10px] tracking-[0.3em] text-cream-300">0{i + 1}</span>
            <h3 className="mt-3 font-serif text-[1.9rem] italic leading-tight text-cream-50">{b.latin}</h3>
            <span className="mt-5 rounded-full border border-cream-50/25 px-4 py-1.5 text-[9.5px] uppercase tracking-[0.24em] text-ember-light">
              {b.role}
            </span>
            <p className="mt-5 text-[13px] font-light leading-[1.85] text-cream-200/85">{b.text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
