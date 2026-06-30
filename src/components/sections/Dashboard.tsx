import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ContainerScroll } from '../ui/ContainerScroll'

interface Patient {
  id: string
  severity: 1 | 2 | 3 | 4 | 5
  symptoms: string
  dept: string
  wait: string
}

const SEV: Record<number, { color: string; label: string }> = {
  5: { color: '#ff1744', label: 'CRITICAL' },
  4: { color: '#ff5722', label: 'SEVERE' },
  3: { color: '#ff9800', label: 'MODERATE' },
  2: { color: '#cddc39', label: 'MINOR' },
  1: { color: '#00e676', label: 'STABLE' },
}

const INITIAL: Patient[] = [
  { id: 'PT-2291', severity: 5, symptoms: 'Chest pain, dyspnea', dept: 'Cardiology', wait: '0m' },
  { id: 'PT-2287', severity: 2, symptoms: 'Sprained ankle', dept: 'Ortho', wait: '14m' },
  { id: 'PT-2305', severity: 4, symptoms: 'Severe abdominal pain', dept: 'Surgery', wait: '3m' },
  { id: 'PT-2294', severity: 1, symptoms: 'Mild fever', dept: 'General', wait: '22m' },
  { id: 'PT-2310', severity: 3, symptoms: 'Deep laceration', dept: 'Trauma', wait: '8m' },
  { id: 'PT-2299', severity: 2, symptoms: 'Migraine', dept: 'Neuro', wait: '17m' },
]

function Row({ p }: { p: Patient }) {
  const s = SEV[p.severity]
  const critical = p.severity >= 4
  const stable = p.severity <= 2
  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      className="flex items-center gap-3 rounded-lg border px-4 py-3"
      style={{
        background: critical
          ? 'rgba(255,23,68,0.07)'
          : stable
            ? 'rgba(0,230,118,0.05)'
            : 'rgba(255,255,255,0.02)',
        borderColor: critical
          ? 'rgba(255,23,68,0.35)'
          : stable
            ? 'rgba(0,230,118,0.25)'
            : 'rgba(255,255,255,0.06)',
        boxShadow: critical ? `0 0 18px rgba(255,23,68,0.18)` : 'none',
      }}
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-black"
        style={{ background: s.color, boxShadow: `0 0 12px ${s.color}` }}
      >
        {p.severity}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-white/90">{p.id}</span>
          <span className="font-mono text-[0.65rem] tracking-wider" style={{ color: s.color }}>
            {s.label}
          </span>
        </div>
        <div className="truncate text-sm text-white/50">{p.symptoms}</div>
      </div>
      <div className="hidden shrink-0 text-right sm:block">
        <div className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[0.65rem] text-white/55">
          {p.dept}
        </div>
        <div className="mt-1 font-mono text-xs text-white/40">{p.wait}</div>
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  const [queue, setQueue] = useState<Patient[]>(() =>
    [...INITIAL].sort((a, b) => b.severity - a.severity),
  )

  // simulate real-time reordering
  useEffect(() => {
    let n = 2400
    const id = setInterval(() => {
      setQueue((prev) => {
        const next = [...prev]
        const i = Math.floor(Math.random() * next.length)
        const newSev = (Math.floor(Math.random() * 5) + 1) as Patient['severity']
        next[i] = {
          ...next[i],
          id: `PT-${(n += Math.floor(Math.random() * 7) + 1)}`,
          severity: newSev,
        }
        return next.sort((a, b) => b.severity - a.severity)
      })
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="dashboard" className="relative">
      <ContainerScroll
        titleComponent={
          <div className="px-4">
            <span className="font-mono text-xs tracking-[0.4em] text-cyan/80 uppercase">
              Live Dashboard
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-black tracking-tight">
              Watch the queue reorder in{' '}
              <span className="text-glow-cyan accent-text">real-time</span>
            </h2>
            <div className="mx-auto mt-6 mb-2 flex flex-wrap items-center justify-center gap-3">
              {[
                ['47', 'Patients'],
                ['12m', 'Avg Wait'],
                ['3', 'Critical'],
              ].map(([v, l]) => (
                <span
                  key={l}
                  className="glass rounded-full px-5 py-2 font-mono text-xs text-white/80"
                >
                  <span className="accent-text font-bold">{v}</span> {l}
                </span>
              ))}
            </div>
          </div>
        }
      >
        {/* live triage panel inside the 3D card */}
        <div className="flex h-full w-full flex-col p-5 md:p-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <span className="font-mono text-xs tracking-widest text-success">
                LIVE
              </span>
            </div>
            <span className="font-mono text-[0.7rem] tracking-wide text-white/40">
              TRIAGE QUEUE · AUTO-SORTED
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-2.5">
            {queue.map((p) => (
              <Row key={p.id} p={p} />
            ))}
          </div>
        </div>
      </ContainerScroll>
    </section>
  )
}
