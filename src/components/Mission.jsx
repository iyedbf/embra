import { motion } from 'framer-motion'
import { Moon, Recycle, ShieldCheck, Sprout } from 'lucide-react'
import Reveal, { staggerChild, staggerParent } from './Reveal'
import { PILLARS } from '../data'

const ICONS = { ShieldCheck, Sprout, Moon, Recycle }

export default function Mission() {
  return (
    <section id="mission" className="grain relative scroll-mt-20 overflow-clip bg-forest-950 px-5 py-28 sm:px-8 sm:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-sage/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-ember/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow flex items-center gap-3 text-sage-light">
                <span className="h-px w-10 bg-ember" /> Our Mission
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] text-cream-50 sm:text-6xl lg:text-7xl">
                Pure Herbs.
                <br />
                <span className="italic text-ember-light">Zero</span> Compromise.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <p className="text-base font-light leading-[1.9] text-cream-300 sm:text-lg">
              Our mission is to liberate the smoking ritual from chemical dependency—offering a clean, earth-grown alternative crafted with transparency and respect for nature.
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PILLARS.map((pillar, i) => {
            const Icon = ICONS[pillar.icon]
            return (
              <motion.article
                key={pillar.title}
                variants={staggerChild}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-cream-100/10 bg-gradient-to-b from-forest-800/80 to-forest-900/60 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-ember/50"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/0 to-transparent transition-all duration-700 group-hover:via-ember/80" />
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cream-100/10 bg-forest-950/60 text-ember-light transition-transform duration-700 group-hover:rotate-[10deg] group-hover:scale-110">
                    <Icon size={20} strokeWidth={1.4} />
                  </span>
                  <span className="font-serif text-4xl text-cream-100/10 transition-colors duration-500 group-hover:text-ember/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-[12px] font-medium uppercase leading-relaxed tracking-[0.2em] text-cream-50">{pillar.title}</h3>
                <p className="mt-4 text-[13px] font-light leading-[1.8] text-cream-300">{pillar.text}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
