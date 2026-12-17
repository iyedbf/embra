import Line from './Line'
import Reveal from './Reveal'
import Wordmark from './Wordmark'

export default function FinalCTA({ onNavigate }) {
  return (
    <section className="relative px-5 pb-28 text-center sm:px-8 sm:pb-36">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <Line className="h-20 sm:h-28" />
        <Reveal>
          <p className="mt-8 text-[9.5px] uppercase tracking-[0.42em] text-cream-200 sm:text-[10.5px]">Begin Your Botanical Ritual</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 flex flex-col items-center gap-3 font-serif text-[2.6rem] font-light leading-none text-cream-50 sm:text-7xl">
            Experience
            <Wordmark gradient className="text-4xl sm:text-6xl" />
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-7 max-w-md text-[15px] font-light leading-[1.9] text-cream-200/90">
            Available in single packs of 10 botanical cigarettes or curated multi-pack bundles with flat-rate delivery across Tunisia.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <button
            onClick={() => onNavigate('shop')}
            className="mt-10 rounded-full bg-ember/90 px-9 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.3em] text-cream-50 shadow-[0_14px_40px_-14px_rgba(217,107,56,0.8)] transition-all duration-500 hover:bg-ember hover:tracking-[0.36em]"
          >
            Shop Herbal Packs
          </button>
        </Reveal>
      </div>
    </section>
  )
}
