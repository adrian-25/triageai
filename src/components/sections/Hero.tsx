import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import GlitchTitle from '../ui/GlitchTitle'

const HeroScene = lazy(() => import('../HeroScene'))

const STATS = ['98.2% Accuracy', '< 3s Response', '5 Severity Levels']

export default function Hero() {
  const [titleDone, setTitleDone] = useState(false)

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* radial vignette glow behind the body */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 45%, rgba(0,229,255,0.12), rgba(5,5,16,0) 70%)',
        }}
      />

      {/* 3D scene */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* medical-scan HUD overlay */}
      <HeroHud />

      {/* text overlay */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* legibility scrim directly behind the text column */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[60vh] w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(closest-side, rgba(5,5,16,0.72), rgba(5,5,16,0.45) 55%, rgba(5,5,16,0) 80%)',
          }}
        />
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 font-mono text-xs tracking-[0.45em] text-cyan/70 uppercase"
        >
          Intelligent Emergency Triage
        </motion.span>

        <h1 className="text-[clamp(3.5rem,13vw,9.5rem)] leading-[0.9] font-black tracking-[-0.03em]">
          <GlitchTitle text="TriageAI" onDone={() => setTitleDone(true)} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={titleDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mt-6 text-[clamp(1.1rem,2.4vw,1.8rem)] font-light text-white/85"
        >
          AI that decides{' '}
          <span className="font-semibold text-glow-cyan accent-text">
            who lives first.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={titleDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="pointer-events-auto mt-10"
        >
          <a
            href="#problem"
            data-hover
            className="heartbeat inline-flex items-center gap-3 rounded-full border border-cyan/60 bg-cyan/5 px-9 py-4 text-sm font-semibold tracking-wide text-cyan uppercase transition-colors hover:bg-cyan/15"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Enter System
          </a>
        </motion.div>

        {/* stats pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {STATS.map((s) => (
            <span
              key={s}
              className="glass rounded-full px-5 py-2 font-mono text-xs tracking-wide text-white/80"
            >
              {s}
            </span>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-cyan"
          />
        </div>
      </motion.div>

      {/* fade into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#050510]" />
    </section>
  )
}

/** Subtle medical-scan HUD framing around the hero (desktop only). */
function HeroHud() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
      className="pointer-events-none absolute inset-0 z-[5] hidden md:block"
      aria-hidden
    >
      {/* corner brackets */}
      <div className="absolute top-6 left-6 h-10 w-10 border-t border-l border-cyan/25" />
      <div className="absolute top-6 right-6 h-10 w-10 border-t border-r border-cyan/25" />
      <div className="absolute bottom-6 left-6 h-10 w-10 border-b border-l border-cyan/25" />
      <div className="absolute right-6 bottom-6 h-10 w-10 border-r border-b border-cyan/25" />

      {/* top readout */}
      <div className="absolute top-7 left-1/2 -translate-x-1/2 font-mono text-[0.6rem] tracking-[0.4em] text-cyan/40">
        ONLINE · TRIAGE SCAN · 034.88.2RS
      </div>

      {/* left labels */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 space-y-3 font-mono text-[0.6rem] tracking-widest text-cyan/40">
        <div>SCAN ID // 0xA3F</div>
        <div className="text-white/30">VITALS ▁▃▅▇▅▃</div>
        <div>
          BPM <span className="text-cyan/70">72</span>
        </div>
        <div>
          SpO₂ <span className="text-cyan/70">98%</span>
        </div>
      </div>

      {/* right labels */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 space-y-3 text-right font-mono text-[0.6rem] tracking-widest text-cyan/40">
        <div>
          <span className="text-[#ff7a1a]">●</span> DIGESTIVE
        </div>
        <div>
          <span className="text-cyan/70">●</span> SKELETAL
        </div>
        <div>
          <span className="text-purple/70">●</span> NEURAL
        </div>
        <div className="text-white/30">SYS 51028</div>
      </div>

      {/* slow scan ring behind the body */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan/10"
      />
    </motion.div>
  )
}
