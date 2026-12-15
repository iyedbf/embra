import Wordmark from './Wordmark'

export default function Footer({ onNavigate }) {
  const links = [
    { label: 'Home', view: 'home', section: 'top' },
    { label: 'Mission', view: 'home', section: 'mission' },
    { label: 'FAQ', view: 'home', section: 'faq' },
    { label: 'Shop', view: 'shop' },
  ]

  return (
    <footer className="relative border-t border-cream-100/10 bg-forest-950 px-5 pb-10 pt-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Wordmark gradient className="text-3xl" />
            <p className="mt-5 text-[9.5px] uppercase tracking-[0.16em] text-sage-light sm:text-[10.5px] sm:tracking-[0.24em]">Tobacco free · Nicotine free · Additive free</p>
          </div>
          <p className="max-w-sm text-[13px] font-light leading-[1.85] text-cream-400">
            Our herbal cigarettes contain zero tobacco and zero nicotine. Crafted for a mindful botanical ritual.
          </p>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => onNavigate(l.view, l.section)}
                className="text-[11px] uppercase tracking-[0.22em] text-cream-300 transition-colors duration-300 hover:text-ember"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream-100/10 pt-8 text-[10px] uppercase tracking-[0.2em] text-cream-400/60 sm:flex-row">
          <span>&copy; 2026 EMBƎR Botanicals. All Rights Reserved.</span>
          <span>Cash on Delivery · All of Tunisia</span>
        </div>
      </div>
    </footer>
  )
}
