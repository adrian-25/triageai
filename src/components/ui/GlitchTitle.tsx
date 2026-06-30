import { useEffect, useState } from 'react'

interface GlitchTitleProps {
  text: string
  className?: string
  /** ms per typed character */
  speed?: number
  onDone?: () => void
}

const SCRAMBLE = '01<>/\\#$%&[]{}*+=ABCXZ'

/**
 * Types the title character by character. While a character is "landing"
 * it briefly scrambles, and once fully typed the whole word carries a
 * CSS glitch (RGB-split) treatment via data-text layers.
 */
export default function GlitchTitle({
  text,
  className = '',
  speed = 105,
  onDone,
}: GlitchTitleProps) {
  const [count, setCount] = useState(0)
  const [scramble, setScramble] = useState('')

  useEffect(() => {
    if (count >= text.length) {
      onDone?.()
      return
    }
    const typeTimer = setTimeout(() => setCount((c) => c + 1), speed)

    // scramble the "incoming" character a few times before it locks in
    let ticks = 0
    const scrambleTimer = setInterval(() => {
      ticks += 1
      setScramble(SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)])
      if (ticks > 2) clearInterval(scrambleTimer)
    }, speed / 3)

    return () => {
      clearTimeout(typeTimer)
      clearInterval(scrambleTimer)
    }
  }, [count, text.length, speed, onDone])

  const typed = text.slice(0, count)
  const done = count >= text.length
  const display = done ? text : typed + scramble

  return (
    <span
      className={`glitch ${className}`}
      data-text={done ? text : undefined}
      data-done={done}
    >
      {display}
      {!done && <span className="glitch-caret">▌</span>}
    </span>
  )
}
