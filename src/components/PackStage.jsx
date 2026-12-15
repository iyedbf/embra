import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import { Hand } from 'lucide-react'
import Pack3D, { PACK_RATIO_H, useElementSize } from './Pack3D'

const AUTO_SPEED = 0.014
const REST_TILT = -10

export default function PackStage() {
  const [ref, { width, height }] = useElementSize()
  const rotateY = useMotionValue(-30)
  const rotateX = useMotionValue(REST_TILT)
  const drag = useRef(null)
  const velocity = useRef(AUTO_SPEED)

  useAnimationFrame((_, delta) => {
    if (drag.current) return
    const dt = Math.min(delta, 50)
    velocity.current += (AUTO_SPEED - velocity.current) * 0.035
    rotateY.set(rotateY.get() + velocity.current * dt)
    rotateX.set(rotateX.get() + (REST_TILT - rotateX.get()) * 0.06)
  })

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    velocity.current = 0
  }

  const onPointerMove = (e) => {
    if (!drag.current) return
    const now = performance.now()
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    rotateY.set(rotateY.get() + dx * 0.45)
    rotateX.set(Math.max(-30, Math.min(20, rotateX.get() - dy * 0.3)))
    velocity.current = (dx * 0.45) / Math.max(now - drag.current.t, 1)
    drag.current = { x: e.clientX, y: e.clientY, t: now }
  }

  const onPointerUp = () => {
    drag.current = null
  }

  const w = Math.min((height * 0.78) / PACK_RATIO_H, width * 0.4)
  const h = w * PACK_RATIO_H

  return (
    <div className="relative h-full w-full">
      <div
        ref={ref}
        className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ perspective: Math.max(w * 8, 600) }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <motion.div
          className="pointer-events-none absolute bottom-[6%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-[100%] bg-black/70 blur-2xl"
          animate={{ scaleX: [1, 0.86, 1], opacity: [0.9, 0.65, 0.9] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        {w > 0 && (
          <motion.div
            className="absolute left-1/2 top-1/2"
            style={{ marginLeft: -w / 2, marginTop: -h / 2 - height * 0.03, rotateX, transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Pack3D width={w} rotateY={rotateY} />
            </motion.div>
          </motion.div>
        )}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="pointer-events-none absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[9.5px] uppercase tracking-[0.28em] text-cream-300"
      >
        <Hand size={13} strokeWidth={1.5} className="text-ember-light" /> Drag to rotate
      </motion.div>
    </div>
  )
}
