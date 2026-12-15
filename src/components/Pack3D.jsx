import { useEffect, useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'

export const PACK_RATIO_H = 1000 / 460
export const PACK_RATIO_D = 166 / 460

const TEXTURES = {
  front: '/images/pack-front.jpg',
  back: '/images/pack-back.jpg',
  side: '/images/pack-side.jpg',
  top: '/images/pack-top.jpg',
  bottom: '/images/pack-bottom.jpg',
}

const LIGHT_YAW = -35

const normalize = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180

function useShade(rotateY, faceYaw, max = 0.5) {
  return useTransform(rotateY, (r) => {
    const a = ((r + faceYaw - LIGHT_YAW) * Math.PI) / 180
    return (max * (1 - Math.cos(a))) / 2
  })
}

function useGloss(rotateY, faceYaw) {
  return useTransform(rotateY, (r) => {
    const a = Math.max(-90, Math.min(90, normalize(r + faceYaw)))
    return `${50 + (a / 90) * 60}% 0%`
  })
}

function Face({ texture, width, height, transform, shade, gloss, style }) {
  return (
    <div
      className="absolute left-1/2 top-1/2 overflow-hidden"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        transform,
        backfaceVisibility: 'hidden',
        backgroundImage: `url(${texture})`,
        backgroundSize: '100% 100%',
        ...style,
      }}
    >
      {gloss && (
        <motion.div
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            backgroundImage: 'linear-gradient(100deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%)',
            backgroundSize: '300% 100%',
            backgroundPosition: gloss,
          }}
        />
      )}
      <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
    </div>
  )
}

export default function Pack3D({ width, rotateY }) {
  const w = width
  const h = w * PACK_RATIO_H
  const d = w * PACK_RATIO_D

  const shadeFront = useShade(rotateY, 0)
  const shadeBack = useShade(rotateY, 180)
  const shadeRight = useShade(rotateY, 90)
  const shadeLeft = useShade(rotateY, -90)
  const glossFront = useGloss(rotateY, 0)
  const glossRight = useGloss(rotateY, 90)

  return (
    <motion.div className="relative" style={{ width: w, height: h, rotateY, transformStyle: 'preserve-3d' }}>
      <Face texture={TEXTURES.front} width={w} height={h} transform={`translateZ(${d / 2}px)`} shade={shadeFront} gloss={glossFront} />
      <Face texture={TEXTURES.back} width={w} height={h} transform={`rotateY(180deg) translateZ(${d / 2}px)`} shade={shadeBack} />
      <Face texture={TEXTURES.side} width={d} height={h} transform={`rotateY(90deg) translateZ(${w / 2}px)`} shade={shadeRight} gloss={glossRight} />
      <Face texture={TEXTURES.side} width={d} height={h} transform={`rotateY(-90deg) translateZ(${w / 2}px)`} shade={shadeLeft} />
      <Face texture={TEXTURES.top} width={w} height={d} transform={`rotateX(90deg) translateZ(${h / 2}px)`} shade={0.04} />
      <Face texture={TEXTURES.bottom} width={w} height={d} transform={`rotateX(-90deg) translateZ(${h / 2}px)`} shade={0.3} />
    </motion.div>
  )
}

export function useElementSize() {
  const ref = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, size]
}
