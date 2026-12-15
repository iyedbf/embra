import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, useMotionValue } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import Pack3D, { PACK_RATIO_H, useElementSize } from './Pack3D'
import Wordmark from './Wordmark'
import './origin-parallax.css'

gsap.registerPlugin(ScrollTrigger)

/*
 * Layer assets — swap these files for your own cut-outs (keep the same paths or edit here).
 *  background : JPG, wide, blurred dried herbs on linen / raw kraft under raking light
 *  cigFilter  : transparent PNG, the filter section of the cigarette (left part, horizontal)
 *  cigBody    : transparent PNG, the paper body of the cigarette with the open herb tip on the RIGHT
 *  crumbs     : transparent PNG, loose dried herbs spilling (dense on the left, sparse on the right)
 *  herbs      : transparent PNG, dried herb bundle (mullein spike, sage leaves, chamomile)
 *  leaf       : transparent PNG, fresh raspberry-leaf branch (used blurred in the foreground)
 * The pack itself is the real EMBƎR pack rendered in 3D from /images/pack-*.jpg.
 */
const IMAGES = {
  background: '/images/origin-bg.jpg',
  cigFilter: '/images/origin-cig-filter.png',
  cigBody: '/images/origin-cig-body.png',
  crumbs: '/images/origin-crumbs.png',
  herbs: '/images/origin-herbs.png',
  leaf: '/images/origin-leaf.png',
}

const TITLE = 'NATURA'
const CIGARETTE_ANGLE = -11
const FILTER_SHARE = 0.2854

/* at = anchor inside its part, dx/dy = label offset as a fraction of the stage width */
const CALLOUTS = {
  filter: {
    id: 'filter',
    num: '01',
    at: { x: '50%', y: '50%' },
    dx: 0.05,
    dy: 0.13,
    align: 'start',
    card: { corner: 'bl', x: -0.07, y: -0.07 },
    title: 'Natural Fibre Filter',
    text: 'Composed of certified FSC™ wood fibres — non-toxic and biodegradable, for minimal environmental impact.',
  },
  paper: {
    id: 'paper',
    num: '02',
    at: { x: '34%', y: '50%' },
    dx: 0.06,
    dy: 0.19,
    align: 'start',
    card: { corner: 'bl', x: -0.05, y: -0.07 },
    title: 'Natural Fibre Paper',
    text: 'Bio-derived paper made from natural fibres. No chemical burn accelerants, no synthetic flavourings.',
  },
  blend: {
    id: 'blend',
    num: '03',
    at: { x: '97%', y: '50%' },
    dx: 0.03,
    dy: -0.17,
    align: 'end',
    card: { corner: 'br', x: 0.04, y: -0.215 },
    title: 'Pure Herb Blend',
    text: 'Sun-dried organic Verbascum thapsus, Rubus idaeus and Matricaria chamomilla. Zero tobacco, zero nicotine.',
  },
  pack: {
    id: 'pack',
    num: '04',
    at: { x: '72%', y: '22%' },
    dx: 0.14,
    dy: -0.09,
    align: 'start',
    card: { corner: 'tl', x: 0.155, y: -0.05 },
    title: '10 Handcrafted Cigarettes',
    text: 'Tobacco free, nicotine free & additive free — every EMBƎR pack holds ten hand-rolled botanical cigarettes.',
  },
}

const SCROLL_RANGE = {
  bg: [-7, 7],
  product: [12, -12],
  botanical: [32, -32],
  ui: [20, -20],
  particles: [16, -16],
}

function Callout({ spot, stageWidth, active, onActivate, onDeactivate, counter = 0 }) {
  const dx = spot.dx * stageWidth
  const dy = spot.dy * stageWidth
  const elbowX = dx * 0.28
  const fromMouse = (fn) => (e) => e.pointerType === 'mouse' && fn()
  const cardRef = useRef(null)
  const [nudge, setNudge] = useState({ x: 0, y: 0 })

  useLayoutEffect(() => {
    if (!active || !cardRef.current) {
      setNudge({ x: 0, y: 0 })
      return
    }
    const card = cardRef.current.getBoundingClientRect()
    const section = cardRef.current.closest('.parallax-container').getBoundingClientRect()
    const safeTop = Math.max(section.top, 0) + 96
    const safeBottom = Math.min(section.bottom, window.innerHeight) - 24
    const safeRight = Math.min(section.right, window.innerWidth) - 16
    let x = 0
    let y = 0
    if (card.bottom > safeBottom) y = safeBottom - card.bottom
    if (card.top + y < safeTop) y = safeTop - card.top
    if (card.right > safeRight) x = safeRight - card.right
    setNudge({ x, y })
  }, [active])

  return (
    <div
      className={`callout ${active ? 'is-active' : ''}`}
      style={{ left: spot.at.x, top: spot.at.y, '--counter': `${counter}deg` }}
      onPointerEnter={fromMouse(() => onActivate(spot.id))}
      onPointerLeave={fromMouse(onDeactivate)}
    >
      <svg className="callout-line" width="1" height="1" aria-hidden="true">
        <path className="js-callout-line" d={`M0 0 L${elbowX} ${dy} L${dx} ${dy}`} pathLength="1" />
        <circle cx={dx} cy={dy} r="2" />
      </svg>
      <button
        type="button"
        className="ember-point js-ember"
        aria-label={spot.title}
        aria-expanded={active}
        onClick={(e) => {
          if (e.nativeEvent.pointerType === 'mouse') return
          active ? onDeactivate() : onActivate(spot.id)
        }}
      >
        <span className="ember-halo" />
        <span className="ember-ring" />
        <span className="ember-core" />
      </button>
      <div className={`callout-label is-${spot.align} js-callout-label`} style={{ left: dx, top: dy }}>
        <div className="callout-head">
          <span className="callout-num">{spot.num}</span>
          <span className="callout-title">{spot.title}</span>
        </div>
      </div>
      <div
        className={`callout-card-pos is-${spot.card.corner}`}
        style={{ left: spot.card.x * stageWidth, top: spot.card.y * stageWidth, marginLeft: nudge.x, marginTop: nudge.y }}
      >
        <AnimatePresence>
          {active && (
            <motion.div
              ref={cardRef}
              role="tooltip"
              className="callout-card"
              initial={{ opacity: 0, y: 10, scale: 0.96, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 6, scale: 0.98, filter: 'blur(4px)' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="callout-card__head">
                <span className="callout-num">{spot.num}</span>
                <span className="callout-card__rule" />
              </div>
              <div className="callout-card__title">{spot.title}</div>
              <p className="callout-card__text">{spot.text}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let raf = 0
    let visible = false
    let dust = []
    let leaves = []

    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sctx = sprite.getContext('2d')
    const glow = sctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    glow.addColorStop(0, 'rgba(255,228,170,1)')
    glow.addColorStop(0.35, 'rgba(240,190,110,0.5)')
    glow.addColorStop(1, 'rgba(240,190,110,0)')
    sctx.fillStyle = glow
    sctx.fillRect(0, 0, 32, 32)

    const LEAF_COLORS = ['#7d8c5a', '#a68a4e', '#5f6e45', '#c9a874']

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, (width * height) / 14000))
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.5 + Math.random() * 5,
        vx: (Math.random() - 0.3) * 0.15,
        vy: -0.06 - Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.4 + Math.random(),
      }))
      leaves = Array.from({ length: width < 700 ? 4 : 8 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.012,
        vx: 0.12 + Math.random() * 0.3,
        vy: 0.08 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
      }))
      if (reduceMotion) draw(0)
    }

    const wrap = (p, margin) => {
      if (p.x > width + margin) p.x = -margin
      if (p.x < -margin) p.x = width + margin
      if (p.y > height + margin) p.y = -margin
      if (p.y < -margin) p.y = height + margin
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      for (const d of dust) {
        if (!reduceMotion) {
          d.x += d.vx + Math.sin(t * 0.0005 + d.phase) * 0.12
          d.y += d.vy
          wrap(d, 10)
        }
        ctx.globalAlpha = 0.25 + 0.55 * Math.sin(t * 0.001 * d.twinkle + d.phase) ** 2
        ctx.drawImage(sprite, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2)
      }
      ctx.globalCompositeOperation = 'source-over'
      for (const l of leaves) {
        if (!reduceMotion) {
          l.x += l.vx + Math.sin(t * 0.0007 + l.phase) * 0.35
          l.y += l.vy
          l.rot += l.vr
          wrap(l, 20)
        }
        ctx.save()
        ctx.translate(l.x, l.y)
        ctx.rotate(l.rot)
        ctx.globalAlpha = 0.5
        ctx.fillStyle = l.color
        ctx.beginPath()
        ctx.ellipse(0, 0, l.size, l.size * 0.42, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'
        ctx.lineWidth = 0.6
        ctx.beginPath()
        ctx.moveTo(-l.size, 0)
        ctx.lineTo(l.size, 0)
        ctx.stroke()
        ctx.restore()
      }
      ctx.globalAlpha = 1
      if (visible && !reduceMotion) raf = requestAnimationFrame(draw)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduceMotion) raf = requestAnimationFrame(draw)
    })
    intersection.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersection.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}

export default function OriginParallax({ onNavigate }) {
  const root = useRef(null)
  const tiltRef = useRef(null)
  const [stageRef, stage] = useElementSize()
  const [active, setActive] = useState(null)
  const packRotate = useMotionValue(-30)
  const activeRef = useRef(null)
  const floatTweens = useRef([])

  useEffect(() => {
    activeRef.current = active
    floatTweens.current.forEach((tween) => (active ? tween.pause() : tween.resume()))
  }, [active])

  const packW = stage.width * 0.25
  const packH = packW * PACK_RATIO_H

  useLayoutEffect(() => {
    const el = root.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const isMobile = window.matchMedia('(max-width: 1023px)').matches
    const scrollScale = isMobile ? 0.35 : 1

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-scroll]').forEach((layer) => {
        const [from, to] = SCROLL_RANGE[layer.dataset.scroll]
        gsap.fromTo(
          layer,
          { yPercent: from * scrollScale },
          { yPercent: to * scrollScale, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
        )
      })

      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 5%', scrub: 1 } })
        .fromTo('.js-cig-filter', { xPercent: 0 }, { xPercent: -24, ease: 'power2.out' }, 0)
        .fromTo('.js-cig-body', { xPercent: 0 }, { xPercent: 3, ease: 'power2.out' }, 0)
        .fromTo('.js-crumbs', { xPercent: -45, scale: 0.25, opacity: 0 }, { xPercent: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0.05)

      if (!reduceMotion) {
        floatTweens.current = [
          gsap.to('.js-cig-float', { y: -10, rotation: 0.8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
          gsap.to('.js-cig-shadow', { scaleX: 0.84, opacity: 0.5, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        ]

        gsap
          .timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: { trigger: el, start: 'top 65%', once: true },
          })
          .from('.bg-intro', { scale: 1.25, opacity: 0, duration: 2.2 })
          .from('.product-intro', { y: 140, opacity: 0, duration: 1.6 }, 0.15)
          .from('.js-leaf', { x: (i, t) => (t.dataset.from === 'left' ? -220 : 220), opacity: 0, duration: 1.8, stagger: 0.12 }, 0.1)
          .from('.char', { yPercent: 115, duration: 1.3, stagger: 0.07 }, 0.35)
          .from('.js-ui', { y: 30, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.7)
          .from('.js-ember', { scale: 0, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'back.out(2.4)' }, 1.4)
          .from('.js-callout-line', { strokeDashoffset: 1, duration: 1.2, stagger: 0.15, ease: 'power3.inOut' }, 1.6)
          .from('.js-callout-label', { opacity: 0, y: 8, duration: 0.9, stagger: 0.15 }, 2.1)
      }

      const layers = gsap.utils.toArray('[data-depth]').map((node) => ({
        depth: parseFloat(node.dataset.depth),
        tilt: node.dataset.flat === undefined && !isMobile ? 1 : 0,
        x: gsap.quickSetter(node, 'x', 'px'),
        y: gsap.quickSetter(node, 'y', 'px'),
        rx: gsap.quickSetter(node, 'rotationX', 'deg'),
        ry: gsap.quickSetter(node, 'rotationY', 'deg'),
      }))
      const tiltX = gsap.quickSetter(tiltRef.current, 'rotationX', 'deg')
      const tiltY = gsap.quickSetter(tiltRef.current, 'rotationY', 'deg')

      const pointer = { x: 0, y: 0, inside: false }
      const current = { x: 0, y: 0 }

      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
        pointer.inside = e.pointerType === 'mouse'
      }
      const bgImage = el.querySelector('.layer-bg img')
      const onEnter = () => gsap.to(bgImage, { scale: 1.16, duration: 2, ease: 'power3.out' })
      const onLeave = () => {
        pointer.inside = false
        gsap.to(bgImage, { scale: 1.1, duration: 2, ease: 'power3.out' })
      }

      const tick = (time) => {
        if (activeRef.current) return
        const target = pointer.inside
          ? pointer
          : { x: Math.sin(time * 0.35) * 0.35, y: Math.cos(time * 0.28) * 0.22 }
        current.x += (target.x - current.x) * 0.055
        current.y += (target.y - current.y) * 0.055
        for (const l of layers) {
          l.x(-current.x * l.depth * 34)
          l.y(-current.y * l.depth * 22)
          l.ry(current.x * l.depth * 3 * l.tilt)
          l.rx(-current.y * l.depth * 2.2 * l.tilt)
        }
        tiltY(current.x * 8)
        tiltX(-current.y * 5)
        packRotate.set(-30 + current.x * 26)
      }

      if (!reduceMotion) {
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerenter', onEnter)
        el.addEventListener('pointerleave', onLeave)
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
        })
      }

      return () => {
        gsap.ticker.remove(tick)
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerenter', onEnter)
        el.removeEventListener('pointerleave', onLeave)
      }
    }, root)

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 800)
    return () => {
      clearTimeout(refresh)
      ctx.revert()
    }
  }, [packRotate])

  const activate = (id) => setActive(id)
  const deactivate = () => setActive(null)
  const calloutProps = (id) => ({
    spot: CALLOUTS[id],
    stageWidth: stage.width,
    active: active === id,
    onActivate: activate,
    onDeactivate: deactivate,
  })
  const activeSpot = active ? CALLOUTS[active] : null

  return (
    <section ref={root} id="origin" className="parallax-container" aria-label="NATURA — the anatomy of an EMBƎR herbal cigarette">
      {/* LAYER 1 — background */}
      <div className="layer layer-bg" data-scroll="bg">
        <div className="layer-inner" data-depth="0.2">
          <div className="bg-intro">
            <img src={IMAGES.background} alt="" />
          </div>
        </div>
        <div className="layer-bg-shade" />
      </div>

      {/* LAYER 2 — product */}
      <div className={`layer layer-product ${active ? 'is-raised' : ''}`} data-scroll="product">
        <div className="layer-inner" data-depth="0.55">
          <div ref={stageRef} className="product-stage">
            <div className="product-intro">
              <div ref={tiltRef} className="product-tilt" data-active={active ?? undefined}>
                <div className="product-glow" />
                <img className="product-herbs" data-part="herbs" src={IMAGES.herbs} alt="" />
                <div className="product-shadow" />

                {packW > 0 && (
                  <div className="product-pack" data-part="pack" style={{ width: packW, height: packH }}>
                    <div className="product-pack-3d">
                      <Pack3D width={packW} rotateY={packRotate} />
                    </div>
                    <Callout {...calloutProps('pack')} />
                  </div>
                )}

                <div className="product-cigarette" style={{ '--angle': `${CIGARETTE_ANGLE}deg` }}>
                  <div className="cig-shadow js-cig-shadow" />
                  <div className="cig-float js-cig-float">
                    <div className="cig-crumbs" data-part="crumbs">
                      <img className="js-crumbs" src={IMAGES.crumbs} alt="" />
                    </div>
                    <div
                      className="cig-part js-cig-filter"
                      data-part="filter"
                      style={{ left: 0, width: `${FILTER_SHARE * 100}%`, '--mask': `url(${IMAGES.cigFilter})` }}
                    >
                      <img src={IMAGES.cigFilter} alt="" />
                      <span className="cig-shade" />
                      {stage.width > 0 && <Callout {...calloutProps('filter')} counter={-CIGARETTE_ANGLE} />}
                    </div>
                    <div
                      className="cig-part js-cig-body"
                      data-part="body"
                      style={{ left: `${FILTER_SHARE * 100}%`, width: `${(1 - FILTER_SHARE) * 100}%`, '--mask': `url(${IMAGES.cigBody})` }}
                    >
                      <img src={IMAGES.cigBody} alt="EMBƎR natural herbal cigarette" />
                      <span className="cig-shade" />
                      {stage.width > 0 && <Callout {...calloutProps('paper')} counter={-CIGARETTE_ANGLE} />}
                      {stage.width > 0 && <Callout {...calloutProps('blend')} counter={-CIGARETTE_ANGLE} />}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {activeSpot && (
                <motion.div
                  key={activeSpot.id}
                  className="callout-panel"
                  initial={{ opacity: 0, y: -12, z: 160 }}
                  animate={{ opacity: 1, y: 0, z: 160 }}
                  exit={{ opacity: 0, y: -8, z: 160 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="callout-panel__head">
                    <span className="callout-num">{activeSpot.num}</span>
                    <span className="callout-panel__title">{activeSpot.title}</span>
                    <button type="button" onClick={deactivate} aria-label="Close">
                      <X size={14} />
                    </button>
                  </div>
                  <p>{activeSpot.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* LAYER 3 — botanical foreground */}
      <div className="layer layer-botanical" data-scroll="botanical" aria-hidden="true">
        <div className="layer-inner" data-depth="1.3">
          <div className="botanical-piece piece-1 js-leaf" data-from="left">
            <img src={IMAGES.leaf} alt="" />
          </div>
          <div className="botanical-piece piece-2 js-leaf" data-from="right">
            <img src={IMAGES.herbs} alt="" />
          </div>
          <div className="botanical-piece piece-3 js-leaf" data-from="right">
            <img src={IMAGES.leaf} alt="" />
          </div>
          <div className="botanical-piece piece-4 js-leaf" data-from="left">
            <img src={IMAGES.leaf} alt="" />
          </div>
        </div>
      </div>

      {/* LAYER 4 — typography & UI */}
      <div className="layer layer-ui-text" data-scroll="ui">
        <div className="layer-inner" data-depth="0.8" data-flat>
          <div className="ui-content">
            <span className="origin-eyebrow js-ui">
              <Wordmark className="text-[11px] text-cream-100" /> The Origin
            </span>
            <h2 className="origin-title" aria-label={TITLE}>
              {TITLE.split('').map((char, i) => (
                <span key={i} className="char-mask" aria-hidden="true">
                  <span className={`char ${i === TITLE.length - 1 ? 'is-accent' : ''}`}>{char}</span>
                </span>
              ))}
            </h2>
            <p className="origin-slogan js-ui">
              100% Plant-Based<span>•</span>Additive Free<span>•</span>Natural Herbs
            </p>
            <p className="origin-text js-ui">
              Ten handcrafted herbal cigarettes, rolled from sun-dried organic botanicals in natural-fibre paper with a biodegradable wood-fibre filter. Nothing more.
            </p>
            <div className="origin-actions js-ui">
              <button onClick={() => onNavigate('home', 'botanicals')} className="btn-primary group px-8 py-4">
                Discover the Harvest
                <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
              <button onClick={() => onNavigate('home', 'mission')} className="btn-ghost px-8 py-4">
                Our Philosophy
              </button>
            </div>
            <div className="origin-hint js-ui">
              <span className="origin-hint__ember" /> Touch the embers to explore its anatomy
            </div>
          </div>
        </div>
      </div>

      {/* LAYER 5 — particles & light */}
      <div className="layer layer-particles" data-scroll="particles" aria-hidden="true">
        <div className="layer-inner" data-depth="1.6">
          <div className="light-beam" />
          <div className="light-beam is-second" />
          <Particles />
        </div>
      </div>
    </section>
  )
}
