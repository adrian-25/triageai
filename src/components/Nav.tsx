import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'How', href: '#how' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Stack', href: '#stack' },
]

export default function Nav() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed inset-x-0 top-0 z-[92] flex justify-center px-4 pt-3"
        >
          <nav className="glass flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-2.5">
            <a
              href="#top"
              data-hover
              className="flex items-center gap-2 font-black tracking-tight"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan" />
              </span>
              <span className="text-sm text-white">
                Triage<span className="accent-text">AI</span>
              </span>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-hover
                  className="font-mono text-xs tracking-wide text-white/55 transition-colors hover:text-cyan"
                >
                  {l.label}
                </a>
              ))}
            </div>

            <a
              href="#problem"
              data-hover
              className="rounded-full border border-cyan/50 bg-cyan/5 px-4 py-1.5 font-mono text-xs tracking-wide text-cyan transition-colors hover:bg-cyan/15"
            >
              Enter System
            </a>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
