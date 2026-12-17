import Wordmark from './Wordmark'

export default function Footer({ onNavigate }) {
  const links = [
    { label: 'Home', view: 'home', section: 'top' },
    { label: 'Mission', view: 'home', section: 'mission' },
    { label: 'Botanicals', view: 'home', section: 'botanicals' },
    { label: 'FAQ', view: 'home', section: 'faq' },
    { label: 'Shop', view: 'shop' },
  ]

  return (
    <footer className="relative border-t border-cream-50/12 bg-forest-950/70 px-5 pb-10 pt-16 text-center backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <Wordmark gradient className="text-3xl" />
        <p className="mt-5 text-[9.5px] uppercase tracking-[0.16em] text-cream-200 sm:text-[10.5px] sm:tracking-[0.3em]">
          Tobacco free · Nicotine free · Additive free
        </p>
        <p className="mt-5 max-w-sm text-[13px] font-light leading-[1.85] text-cream-300">
          Our herbal cigarettes contain zero tobacco and zero nicotine. Crafted for a mindful botanical ritual.
        </p>
        <nav className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => onNavigate(l.view, l.section)}
              className="text-[10.5px] uppercase tracking-[0.26em] text-cream-200 transition-colors duration-300 hover:text-ember-light"
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="mt-12 flex w-full flex-col items-center gap-3 border-t border-cream-50/10 pt-8 text-[9.5px] uppercase tracking-[0.2em] text-cream-400/70">
          <span>&copy; 2026 EMBƎR Botanicals. All Rights Reserved.</span>
          <span>Cash on Delivery · All of Tunisia</span>
        </div>
      </div>
    </footer>
  )
}
