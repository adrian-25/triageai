import { motion } from 'framer-motion'

// flat -> heartbeat spike -> flat, repeated across the width
const EKG_PATH =
  'M0,40 L120,40 L140,40 L150,18 L160,62 L172,8 L184,40 L210,40 L360,40 ' +
  'L480,40 L500,40 L510,18 L520,62 L532,8 L544,40 L570,40 L720,40 ' +
  'L840,40 L860,40 L870,18 L880,62 L892,8 L904,40 L930,40 L1080,40'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pt-24 pb-12 md:px-16">
      {/* tagline */}
      <motion.h2
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="text-center text-[clamp(2rem,6vw,5rem)] font-black tracking-tight text-glow-cyan accent-text"
      >
        Built to save lives.
      </motion.h2>

      {/* EKG line */}
      <div className="mx-auto mt-14 max-w-5xl">
        <svg
          viewBox="0 0 1080 80"
          className="w-full"
          fill="none"
          preserveAspectRatio="none"
          style={{ height: 80 }}
        >
          <line
            x1="0"
            y1="40"
            x2="1080"
            y2="40"
            stroke="rgba(0,229,255,0.12)"
            strokeWidth="1"
          />
          <motion.path
            d={EKG_PATH}
            stroke="#00e5ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(0,229,255,0.9))',
              strokeDasharray: 1300,
            }}
            initial={{ strokeDashoffset: 1300 }}
            animate={{ strokeDashoffset: [1300, 0, -1300] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      </div>

      {/* links */}
      <div className="mx-auto mt-14 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
        <span className="font-mono text-xs tracking-wide text-white/40">
          © 2026 TriageAI
        </span>
        <span className="font-mono text-xs tracking-[0.3em] text-cyan/60 uppercase">
          AI that decides who lives first
        </span>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          data-hover
          className="group flex items-center gap-2 font-mono text-xs tracking-wide text-white/55 transition-colors hover:text-cyan"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
          </svg>
          GitHub
        </a>
      </div>
    </footer>
  )
}
