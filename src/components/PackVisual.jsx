import { motion, useSpring, useTransform } from 'framer-motion'
import Pack3D, { PACK_RATIO_H, useElementSize } from './Pack3D'

const LAYOUTS = {
  1: [{ x: 0, z: 0, r: 0 }],
  2: [
    { x: -0.42, z: -0.35, r: 12 },
    { x: 0.42, z: 0.1, r: -8 },
  ],
  3: [
    { x: -0.78, z: -0.6, r: 18 },
    { x: 0.78, z: -0.6, r: -14 },
    { x: 0, z: 0.15, r: 0 },
  ],
}

const REST = { rotate: -26, spread: 1 }
const HOVER = { rotate: -44, spread: 1.22 }

function PackItem({ pos, w, h, baseRotate, spread }) {
  const rotateY = useTransform(baseRotate, (v) => v + pos.r)
  const x = useTransform(spread, (s) => pos.x * w * s - w / 2)
  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ x, y: -h / 2, z: pos.z * w, transformStyle: 'preserve-3d' }}
    >
      <Pack3D width={w} rotateY={rotateY} />
    </motion.div>
  )
}

export default function PackVisual({ count = 1, interactive = true, scale = 1, className = '' }) {
  const [ref, { width, height }] = useElementSize()
  const layout = LAYOUTS[count] ?? LAYOUTS[1]
  const baseRotate = useSpring(REST.rotate, { stiffness: 120, damping: 18 })
  const spread = useSpring(REST.spread, { stiffness: 140, damping: 18 })

  const maxByHeight = (height * 0.74) / PACK_RATIO_H
  const maxByWidth = width * (count === 1 ? 0.34 : count === 2 ? 0.27 : 0.22)
  const w = Math.min(maxByHeight, maxByWidth) * scale
  const h = w * PACK_RATIO_H

  const setState = (state) => {
    if (!interactive) return
    baseRotate.set(state.rotate)
    spread.set(state.spread)
  }

  return (
    <div
      ref={ref}
      className={`relative h-full w-full ${className}`}
      style={{ perspective: Math.max(w * 9, 300) }}
      onMouseEnter={() => setState(HOVER)}
      onMouseLeave={() => setState(REST)}
    >
      <div className="pointer-events-none absolute bottom-[10%] left-1/2 h-[8%] w-[60%] -translate-x-1/2 rounded-[100%] bg-black/55 blur-xl" />
      {w > 0 && (
        <div className="absolute inset-0" style={{ transform: 'rotateX(-9deg)', transformStyle: 'preserve-3d' }}>
          {layout.map((pos, i) => (
            <PackItem key={i} pos={pos} w={w} h={h} baseRotate={baseRotate} spread={spread} />
          ))}
        </div>
      )}
    </div>
  )
}
