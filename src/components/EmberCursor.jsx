import { useEffect, useRef } from 'react'

const HOT_TARGETS = 'a, button, [role="button"], label, select, summary, input[type="submit"]'

export default function EmberCursor() {
  const dotRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const dot = dotRef.current
    const root = document.documentElement
    root.classList.add('ember-cursor')

    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let frame

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.35
      pos.y += (target.y - pos.y) * 0.35
      dot.style.translate = `${pos.x}px ${pos.y}px`
      frame = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (target.x < 0) {
        pos.x = e.clientX
        pos.y = e.clientY
      }
      target.x = e.clientX
      target.y = e.clientY
      dot.classList.remove('is-hidden')
    }
    const onOver = (e) => dot.classList.toggle('is-hot', Boolean(e.target.closest?.(HOT_TARGETS)))
    const onLeave = () => dot.classList.add('is-hidden')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('ember-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={dotRef} className="ember-dot is-hidden" aria-hidden="true" />
}
