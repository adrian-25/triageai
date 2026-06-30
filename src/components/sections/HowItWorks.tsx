import { motion } from 'framer-motion'
import { Stethoscope, Brain, Zap } from 'lucide-react'
import RevealText from '../ui/RevealText'
import FeatureCard from '../ui/FeatureCard'

const STEPS = [
  {
    icon: <Stethoscope size={32} strokeWidth={2.5} />,
    label: 'STEP 1',
    title: 'Describe Symptoms',
    description: 'Patient or nurse enters symptoms via text or voice.',
    gradient: 'linear-gradient(137deg, #FFFFFF 0%, #7DD3FC 45%, #06B6D4 100%)',
    delay: 0.1,
  },
  {
    icon: <Brain size={32} strokeWidth={2.5} />,
    label: 'STEP 2',
    title: 'AI Scores Severity 1–5',
    description: 'NLP extracts entities, ML predicts condition in under 3 seconds.',
    gradient: 'linear-gradient(137deg, #4361EE 0%, #E0AEFF 45%, #F72585 100%)',
    delay: 0.2,
  },
  {
    icon: <Zap size={32} strokeWidth={2.5} />,
    label: 'STEP 3',
    title: 'Real-time Priority',
    description: 'Queue reorders instantly. Critical patients seen first.',
    gradient: 'linear-gradient(137deg, #00E676 0%, #A7F3D0 45%, #06B6D4 100%)',
    delay: 0.3,
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative px-6 py-32 md:px-16">
      <div className="mx-auto max-w-6xl text-center">
        <RevealText
          as="h2"
          text="How It Works"
          className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight text-glow-cyan accent-text"
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-lg text-white/55"
        >
          Three steps. Three seconds. One life saved.
        </motion.p>

        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-3 lg:gap-3">
          {STEPS.map((s) => (
            <FeatureCard
              key={s.title}
              icon={s.icon}
              label={s.label}
              title={s.title}
              description={s.description}
              gradient={s.gradient}
              delay={s.delay}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
