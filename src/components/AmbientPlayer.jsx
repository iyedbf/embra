import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import EntryGate from './EntryGate'
import { EASE } from './Reveal'

const TRACK_SRC = '/audio/sanctuary-chimes.mp3'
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

  return (
    <>
      <audio ref={audioRef} src={TRACK_SRC} preload="auto" loop />
      <EntryGate open={gateOpen} onEnter={enter} onEnterMuted={enterMuted} />

      <motion.div
        data-player
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.2, ease: EASE }}
        className={`fixed left-4 z-[45] transition-[bottom] duration-500 sm:left-6 ${raised ? 'bottom-24 lg:bottom-6' : 'bottom-4 sm:bottom-6'}`}
      >
        <div className="flex items-center gap-2.5 rounded-full border border-kraft/20 bg-forest-950/75 p-1.5 pr-2 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
          <Disc playing={playing} size={48} />
          <button
            onClick={playing ? pause : play}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-50 text-forest-950 transition-transform duration-300 hover:scale-105 active:scale-95"
            aria-label={playing ? 'Pause music' : 'Play music'}
          >
            {playing && <span className="absolute inset-0 animate-ping rounded-full bg-cream-50/30 [animation-duration:2.4s]" />}
            {playing ? <Pause size={15} fill="currentColor" strokeWidth={0} /> : <Play size={15} fill="currentColor" strokeWidth={0} className="ml-0.5" />}
          </button>
        </div>
      </motion.div>
    </>
  )
}
