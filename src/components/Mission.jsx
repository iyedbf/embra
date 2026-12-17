import { motion } from 'framer-motion'
import { Moon, Recycle, ShieldCheck, Sprout } from 'lucide-react'
import SectionIntro from './SectionIntro'
import { staggerChild, staggerParent } from './Reveal'
import { PILLARS } from '../data'

const ICONS = { ShieldCheck, Sprout, Moon, Recycle }

export default function Mission() {
  return (
    <section id="mission" className="relative scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionIntro
        eyebrow="Our Mission"
        title={
          <>
            Pure Herbs. <span className="block font-semibold">Zero Compromise.</span>
          </>
        }
        text="Our mission is to liberate the smoking ritual from chemical dependency—offering a clean, earth-grown alternative crafted with transparency and respect for nature."
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PILLARS.map((pillar, i) => {
          const Icon = ICONS[pillar.icon]
          return (
            <motion.article
              key={pillar.title}
              variants={staggerChild}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="group flex flex-col items-center rounded-[1.75rem] border border-cream-50/12 bg-forest-950/40 px-6 py-9 text-center backdrop-blur-md transition-colors duration-500 hover:border-cream-50/30"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream-50/20 text-cream-50 transition-colors duration-500 group-hover:border-ember-light group-hover:text-ember-light">
                <Icon size={20} strokeWidth={1.3} />
              </span>
              <span className="mt-5 text-[10px] tracking-[0.3em] text-cream-300">0{i + 1}</span>
              <h3 className="mt-3 text-[11px] font-medium uppercase leading-relaxed tracking-[0.24em] text-cream-50">{pillar.title}</h3>
              <span className="my-5 h-px w-10 bg-cream-50/25" />
              <p className="text-[13px] font-light leading-[1.85] text-cream-200/85">{pillar.text}</p>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}
