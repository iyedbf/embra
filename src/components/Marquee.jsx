import { Asterisk } from 'lucide-react'

const ITEMS = [
  'Tobacco free',
  'Nicotine free',
  'Additive free',
  'Organic botanicals',
  'FSC™ biodegradable filters',
  'Cash on delivery',
  'Delivered across Tunisia',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-cream-50/15 bg-forest-950/30 py-5 text-cream-100 backdrop-blur-sm">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-serif text-xl font-light italic sm:text-2xl">
            {item}
            <Asterisk size={14} className="text-ember-light" strokeWidth={1.5} />
          </span>
        ))}
      </div>
    </div>
  )
}
