import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface FeatureCardProps {
  title: string
  description: string
  icon: ReactNode
  gradient: string
  delay?: number
  /** optional small mono label shown above the title (e.g. "STEP 1") */
  label?: string
}

/**
 * Dark glowing feature card:
 *  - a blurred radial "glow" sits behind the card, tinted with `gradient`
 *  - the foreground card uses the background-clip padding-box/border-box
 *    trick to render a gradient border around a solid dark fill
 *
 * Reveals on scroll instead of on mount so it fits a long landing page.
 */
export default function FeatureCard({
  title,
  description,
  icon,
  gradient,
  delay = 0,
  label,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
      className="group relative mx-auto flex w-full max-w-[260px] flex-col items-start justify-start md:max-w-[300px]"
    >
      {/* glow background */}
      <div
        className="pointer-events-none absolute h-[260px] w-full rounded-[40px] opacity-60 transition-opacity duration-500 group-hover:opacity-90 md:h-[300px]"
        style={{ background: gradient, filter: 'blur(45px)' }}
      />

      {/* foreground card with gradient border */}
      <div
        className="relative z-10 h-[260px] self-stretch overflow-hidden rounded-[40px] md:h-[300px]"
        style={{
          border: '8px solid transparent',
          background: `linear-gradient(#0c0c14, #0c0c14) padding-box, ${gradient} border-box`,
        }}
      >
        <div className="flex h-full w-full flex-col justify-between p-7 text-left">
          <div className="text-white/90">{icon}</div>

          <div>
            {label && (
              <div className="mb-2 font-mono text-[0.7rem] tracking-widest text-white/40">
                {label}
              </div>
            )}
            <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
              {title}
            </h3>
            <p className="text-[14px] leading-[1.6] font-normal text-gray-400 selection:bg-white/20">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
