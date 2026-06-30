import { motion } from 'framer-motion'

/**
 * Fixed, low-cost depth layer: a few large blurred radial blobs that drift
 * slowly and are tinted with the runtime --accent color, so the whole page
 * gains atmosphere that shifts cyan -> purple -> red as you scroll.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -top-40 -left-40 h-[42rem] w-[42rem] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(var(--accent),0.16), transparent 70%)' }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(var(--accent),0.13), transparent 70%)' }}
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(var(--accent),0.1), transparent 70%)' }}
        animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* faint dot grid for texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
          maskImage:
            'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 35%, transparent 80%)',
        }}
      />
    </div>
  )
}
