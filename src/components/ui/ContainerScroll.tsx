import { useRef, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import type { MotionValue } from 'framer-motion'

/**
 * Scroll-driven 3D "container" reveal (adapted from Aceternity for Vite).
 * The card starts tilted back and flattens + scales as it scrolls into view.
 */
export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: ReactNode
  children: ReactNode
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const scaleDimensions = (): [number, number] =>
    isMobile ? [0.7, 0.9] : [1.05, 1]

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0])
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions())
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <div
      className="relative flex h-[48rem] items-center justify-center p-2 md:h-[64rem] md:p-20"
      ref={containerRef}
    >
      <div className="relative w-full py-10 md:py-24" style={{ perspective: '1000px' }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  )
}

function Header({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>
  titleComponent: ReactNode
}) {
  return (
    <motion.div
      style={{ translateY: translate }}
      className="mx-auto max-w-5xl text-center"
    >
      {titleComponent}
    </motion.div>
  )
}

function Card({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>
  scale: MotionValue<number>
  translate: MotionValue<number>
  children: ReactNode
}) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          '0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003',
      }}
      className="glass-cyan box-glow-cyan mx-auto -mt-4 h-[28rem] w-full max-w-5xl rounded-[30px] border border-cyan/25 p-2 shadow-2xl md:h-[40rem] md:p-4"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-[#0b0b14] md:rounded-2xl">
        {children}
      </div>
    </motion.div>
  )
}
