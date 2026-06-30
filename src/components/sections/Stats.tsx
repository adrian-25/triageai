import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

const STATS: Stat[] = [
  { to: 98.2, decimals: 1, suffix: '%', label: 'Accuracy' },
  { to: 3, prefix: '<', suffix: 's', label: 'Response Time' },
  { to: 5, label: 'Severity Levels' },
  { to: 10, suffix: 'x', label: 'Faster Triage' },
]

function CountUp({ stat, active }: { stat: Stat; active: boolean }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    let raf = 0
    const duration = 1600
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setVal(stat.to * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, stat.to])

  return (
    <span>
      {stat.prefix}
      {val.toFixed(stat.decimals ?? 0)}
      {stat.suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section className="relative px-6 py-32 md:px-16">
      <div ref={ref} className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            data-hover
            className="glass box-glow-cyan group rounded-2xl p-8 text-center"
          >
            <div className="text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-black text-glow-cyan accent-text">
              <CountUp stat={s} active={inView} />
            </div>
            <div className="mt-4 font-mono text-xs tracking-widest text-white/45 uppercase">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
