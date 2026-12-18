import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Pause, Play } from 'lucide-react'
import EntryGate from './EntryGate'
import { EASE } from './Reveal'

const TRACK = { src: '/audio/sanctuary-chimes.mp3', title: 'Sanctuary Chimes', artist: 'Forest & wind chimes' }
const TARGET_VOLUME = 0.55
const STORAGE_KEY = 'ember-sound'

function fadeVolume(audio, to, duration, done) {
  const from = audio.volume
  const start = performance.now()
  let frame
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1)
    audio.volume = Math.min(1, Math.max(0, from + (to - from) * t))
    if (t < 1) frame = requestAnimationFrame(step)
    else done?.()
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}

function Equalizer({ playing, small = false }) {
  return (
    <span className={`flex items-end ${small ? 'h-2 gap-[2px]' : 'h-3 gap-[3px]'}`} aria-hidden="true">
      {[0.55, 1, 0.7, 0.9].map((peak, i) => (
        <motion.span
          key={i}
          className={`origin-bottom rounded-full ${small ? 'w-[1.5px] bg-forest-950' : 'w-[2px] bg-kraft'}`}
          style={{ height: '100%' }}
          animate={playing ? { scaleY: [0.25, peak, 0.4, peak * 0.8, 0.25] } : { scaleY: 0.25 }}
          transition={playing ? { duration: 1.6 + i * 0.25, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
        />
      ))}
    </span>
  )
}

function Disc({ playing, size }) {
  return (
    <span
      className="relative block shrink-0 overflow-hidden rounded-full ring-1 ring-kraft/40"
      style={{ width: size, height: size }}
    >
      <img
        src="/images/hero-nature.jpg"
        alt=""
        className="h-full w-full scale-150 animate-[spin_16s_linear_infinite] object-cover"
        style={{ animationPlayState: playing ? 'running' : 'paused' }}
      />
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_30%,rgba(11,15,11,0.45)_100%)]" />
      <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-kraft/60 bg-forest-950" />
    </span>
  )
}

export default function AmbientPlayer({ raised = false }) {
  const audioRef = useRef(null)
  const cancelFade = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [expanded, setExpanded] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  const [gateOpen, setGateOpen] = useState(true)

  const play = () => {
    const audio = audioRef.current
    cancelFade.current?.()
    audio.volume = 0
    return audio.play().then(
      () => {
        setPlaying(true)
        sessionStorage.removeItem(STORAGE_KEY)
        cancelFade.current = fadeVolume(audio, TARGET_VOLUME, 2200)
        return true
      },
      () => {
        setPlaying(false)
        return false
      },
    )
  }

  const pause = () => {
    const audio = audioRef.current
    cancelFade.current?.()
    setPlaying(false)
    sessionStorage.setItem(STORAGE_KEY, 'paused')
    cancelFade.current = fadeVolume(audio, 0, 700, () => audio.pause())
  }

  // Browsers refuse audible autoplay until the visitor's first gesture: try it silently, and if
  // it is refused, the entry gate's "Enter" click provides that gesture and starts the music.
  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === 'paused') {
      setGateOpen(false)
      return
    }
    play().then((started) => {
      if (started) setTimeout(() => setGateOpen(false), 900)
    })
  }, [])

  const enter = () => {
    setGateOpen(false)
    if (audioRef.current?.paused) play()
  }

  const enterMuted = () => {
    setGateOpen(false)
    sessionStorage.setItem(STORAGE_KEY, 'paused')
  }

  useEffect(() => () => cancelFade.current?.(), [])

  const onTimeUpdate = (e) => {
    const { currentTime, duration } = e.currentTarget
    if (duration) setProgress(currentTime / duration)
  }

  return (
    <>
      <audio ref={audioRef} src={TRACK.src} preload="auto" loop onTimeUpdate={onTimeUpdate} />
      <EntryGate open={gateOpen} onEnter={enter} onEnterMuted={enterMuted} />

      <motion.div
        data-player
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.2, ease: EASE }}
        className={`fixed left-4 z-[45] transition-[bottom] duration-500 sm:left-6 ${raised ? 'bottom-24 lg:bottom-6' : 'bottom-4 sm:bottom-6'}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="card"
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative w-[288px] origin-bottom-left overflow-hidden rounded-[1.4rem] border border-kraft/20 bg-forest-950/75 p-3 pr-3.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            >
              <span className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full bg-ember/15 blur-2xl" />

              <div className="relative flex items-center gap-3.5">
                <Disc playing={playing} size={52} />

                <div className="min-w-0 flex-1 text-left">
                  <div className="flex items-center gap-2 text-[8.5px] uppercase tracking-[0.3em] text-kraft">
                    <Equalizer playing={playing} />
                    {playing ? 'Now playing' : 'Ambient sound'}
                  </div>
                  <div className="mt-1 truncate font-serif text-[1.15rem] leading-tight text-cream-50">{TRACK.title}</div>
                  <div className="truncate text-[10.5px] font-light text-cream-400">{TRACK.artist}</div>
                </div>

                <button
                  onClick={playing ? pause : play}
                  className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50 text-forest-950 transition-transform duration-300 hover:scale-105 active:scale-95"
                  aria-label={playing ? 'Pause music' : 'Play music'}
                >
                  {playing && <span className="absolute inset-0 animate-ping rounded-full bg-cream-50/30 [animation-duration:2.4s]" />}
                  {playing ? <Pause size={16} fill="currentColor" strokeWidth={0} /> : <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />}
                </button>
              </div>

              <button
                onClick={() => setExpanded(false)}
                className="absolute right-2 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-cream-400 transition-colors hover:text-cream-50"
                aria-label="Minimise player"
              >
                <Minus size={12} />
              </button>

              <div className="relative mt-3 h-px w-full bg-cream-100/10">
                <span
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-kraft to-ember"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="disc"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={() => setExpanded(true)}
              className="relative flex h-14 w-14 items-center justify-center rounded-full border border-kraft/25 bg-forest-950/75 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              aria-label="Open music player"
            >
              <Disc playing={playing} size={44} />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-cream-50 text-forest-950">
                {playing ? <Equalizer playing small /> : <Play size={9} fill="currentColor" strokeWidth={0} className="ml-px" />}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
