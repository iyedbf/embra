import Line from './Line'
import Reveal from './Reveal'

export default function SectionIntro({ eyebrow, title, text, className = '' }) {
  return (
    <div className={`mx-auto flex max-w-2xl flex-col items-center text-center ${className}`}>
      <Line className="h-20 sm:h-28" />
      <Reveal>
        <p className="mt-8 text-[9.5px] uppercase tracking-[0.42em] text-cream-200 sm:text-[10.5px]">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-serif text-[2.6rem] font-light leading-[1.05] text-cream-50 sm:text-6xl">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-lg text-[15px] font-light leading-[1.9] text-cream-200/90">{text}</p>
        </Reveal>
      )}
    </div>
  )
}
