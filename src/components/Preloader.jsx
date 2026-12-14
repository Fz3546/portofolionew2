import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const completed = useRef(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const duration = reduceMotion ? 700 : 1800
    const hold = reduceMotion ? 120 : 320
    const start = performance.now()
    let frame
    let holdTimer

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * 100))

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else if (!completed.current) {
        holdTimer = window.setTimeout(() => {
          completed.current = true
          onComplete()
        }, hold)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(holdTimer)
    }
  }, [onComplete, reduceMotion])

  const digits = String(count).padStart(3, '0')

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-bg"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${count} percent`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="mesh-orb orb-1 opacity-75" />
        <div className="mesh-orb orb-2 opacity-75" />
        <div className="absolute inset-0 grid-pattern" />
      </div>

      <div className="section-shell relative flex items-center justify-between pt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-text3">
        <span>Faiz Al Amirin</span>
        <span className="hidden sm:inline">Portfolio / 2026</span>
      </div>

      <div className="section-shell relative flex flex-1 flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
          />
          <div className="relative flex items-end justify-center gap-2">
            <span className="font-outfit text-[26vw] font-semibold leading-none tracking-[-0.07em] text-text sm:text-[190px]">
              {digits}
            </span>
            <span className="mb-3 font-mono text-xs text-gold sm:mb-6 sm:text-sm">%</span>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col items-center gap-2 text-center">
          <span className="font-signature text-3xl text-gradient">Faiz Al Amirin</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-text3">
            Risk · Compliance · Data · Design
          </span>
        </div>
      </div>

      <div className="section-shell relative pb-8">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-text3">
          <span>Loading experience</span>
          <span>{count}%</span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-surface3">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent via-gold to-accent"
            animate={{ width: `${count}%` }}
            transition={{ duration: 0.12, ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
