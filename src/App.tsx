import { useSmoothScroll } from './lib/useSmoothScroll'
import { useAccentShift } from './lib/useAccentShift'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import AmbientBackground from './components/AmbientBackground'
import Nav from './components/Nav'
import Hero from './components/sections/Hero'
import Problem from './components/sections/Problem'
import HowItWorks from './components/sections/HowItWorks'
import Dashboard from './components/sections/Dashboard'
import Stats from './components/sections/Stats'
import TechStack from './components/sections/TechStack'
import Footer from './components/sections/Footer'

export default function App() {
  useSmoothScroll()
  useAccentShift()

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Nav />
      <AmbientBackground />
      <div className="film-grain" aria-hidden />

      <main id="top" className="relative z-10">
        <Hero />
        <Problem />
        <HowItWorks />
        <Dashboard />
        <Stats />
        <TechStack />
        <Footer />
      </main>
    </>
  )
}
