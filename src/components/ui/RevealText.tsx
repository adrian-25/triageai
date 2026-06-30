import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealTextProps {
  text: string
  className?: string
  /** delay before the first char, in seconds */
  delay?: number
  /** per-character stagger, in seconds */
  stagger?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

/**
 * Reveals text character-by-character when scrolled into view.
 * Whitespace is preserved with non-breaking handling so words wrap nicely.
 */
export default function RevealText({
  text,
  className = '',
  delay = 0,
  stagger = 0.022,
  as = 'h2',
}: RevealTextProps) {
  const Tag = motion[as]
  const chars = Array.from(text)

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
      style={{ display: 'inline-block' }}
    >
      {chars.map((char, i) => (
        <Char key={i} char={char} />
      ))}
    </Tag>
  )
}

function Char({ char }: { char: string }): ReactNode {
  return (
    <motion.span
      aria-hidden
      style={{ display: 'inline-block', whiteSpace: 'pre' }}
      variants={{
        hidden: { opacity: 0, y: '0.5em', filter: 'blur(8px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { type: 'spring', damping: 16, stiffness: 200 },
        },
      }}
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}
