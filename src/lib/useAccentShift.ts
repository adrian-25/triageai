import { useEffect } from 'react'

type RGB = [number, number, number]

const CYAN: RGB = [0, 229, 255]
const PURPLE: RGB = [139, 92, 246]
const RED: RGB = [255, 23, 68]

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ]
}

/**
 * Drives the runtime --accent variable across the page scroll:
 * cyan (top) -> purple (middle) -> red (bottom).
 */
export function useAccentShift() {
  useEffect(() => {
    let rafQueued = false

    const update = () => {
      rafQueued = false
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0

      let rgb: RGB
      if (p < 0.5) rgb = mix(CYAN, PURPLE, p / 0.5)
      else rgb = mix(PURPLE, RED, (p - 0.5) / 0.5)

      document.documentElement.style.setProperty(
        '--accent',
        `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`,
      )
    }

    const onScroll = () => {
      if (rafQueued) return
      rafQueued = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
