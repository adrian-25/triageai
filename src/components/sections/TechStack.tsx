import { motion } from 'framer-motion'
import RevealText from '../ui/RevealText'

const PILLS = [
  { label: 'React', x: -2 },
  { label: 'FastAPI', x: 6 },
  { label: 'NLP', x: -8 },
  { label: 'XGBoost', x: 3 },
  { label: 'WebSocket', x: -5 },
  { label: 'PostgreSQL', x: 7 },
  { label: 'TypeScript', x: -3 },
  { label: 'spaCy', x: 4 },
]

export default function TechStack() {
  return (
    <section id="stack" className="relative px-6 py-32 md:px-16">
      <div className="mx-auto max-w-4xl text-center">
        <RevealText
          as="h2"
          text="Built With"
          className="text-[clamp(2rem,4.4vw,3.4rem)] font-black tracking-tight text-glow-cyan accent-text"
        />

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-5 gap-y-7">
          {PILLS.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, type: 'spring', stiffness: 240 }}
              style={{ transform: `translateY(${p.x}px)` }}
            >
              <div
                data-hover
                className="glass-cyan group cursor-none rounded-full px-7 py-3 font-mono text-sm tracking-wide text-cyan transition-all duration-300 hover:scale-110 hover:text-white"
                style={{
                  animation: `bob ${3 + (i % 4) * 0.7}s ease-in-out ${i * 0.25}s infinite`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    '0 0 30px rgba(0,229,255,0.5)'
                  e.currentTarget.style.borderColor = 'rgba(0,229,255,0.8)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.borderColor = ''
                }}
              >
                {p.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
