import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'

export default function Problem() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // heart beats faster as the section is scrolled through
  const [beat, setBeat] = useState(1.4)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setBeat(Number((1.4 - v * 0.95).toFixed(2)))
  })

  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.05, 0.32, 0.12])

  return (
    <section
      id="problem"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden px-6 py-32 md:px-16"
    >
      {/* pulsing danger edges */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: glow,
          background:
            'radial-gradient(120% 80% at 50% 50%, rgba(5,5,16,0) 55%, rgba(255,23,68,0.55) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">
        {/* left: text */}
        <motion.div
          initial={{ opacity: 0, x: -90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-xs tracking-[0.4em] text-danger/80 uppercase">
            The Problem
          </span>
          <h2 className="mt-6 text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[1.05] font-black tracking-tight">
            Every{' '}
            <span className="text-danger text-glow-red">8 minutes</span>,
            someone dies waiting in an Indian ER.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/55">
            Overcrowded emergency rooms. No intelligent prioritization. The
            system is broken.
          </p>
        </motion.div>

        {/* right: pulsing heart */}
        <div className="flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.16, 1] }}
            transition={{ duration: beat, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div
              className="absolute inset-0 -z-10 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(255,23,68,0.5), transparent 70%)' }}
            />
            <svg
              width="260"
              height="260"
              viewBox="0 0 24 24"
              className="drop-shadow-[0_0_30px_rgba(255,23,68,0.6)]"
            >
              <path
                fill="#ff1744"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
