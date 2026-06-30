# TriageAI — Intelligent Emergency Triage

A dark, cinematic landing page for an AI-powered emergency triage system. Built as an immersive 3D experience: a holographic human scan, a medical HUD, scroll-driven storytelling, and a live triage queue that reorders in real time.

## ✨ Features

- **3D holographic hero** — a real rigged human model (`@react-three/fiber` + `drei`) rendered as a cyan hologram with an idle animation, drifting particle starfield, bloom, and a mouse-following tilt.
- **Medical-scan HUD** overlay (vitals, scan ID, system readouts, rotating scan ring).
- **Scroll-driven dashboard** — the live triage queue sits inside a 3D card that tilts and flattens as you scroll (`ContainerScroll`).
- **Live triage queue** that auto-reorders by severity with spring layout animations.
- **Glowing gradient feature cards** (How It Works) using the `padding-box`/`border-box` border technique.
- **Global polish** — Lenis smooth scrolling, custom glowing cursor, film grain, scroll-progress bar, an accent color that shifts cyan → purple → red down the page, animated count-up stats, floating tech-stack pills, and an animated EKG footer.
- **Accessible & responsive** — honors `prefers-reduced-motion`, degrades gracefully on touch/mobile.

## 🛠 Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- three.js · @react-three/fiber · @react-three/drei · @react-three/postprocessing
- Framer Motion · Lenis · lucide-react

## 🚀 Getting Started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## 📁 Structure

```
src/
  components/
    sections/      Hero, Problem, HowItWorks, Dashboard, Stats, TechStack, Footer
    ui/            FeatureCard, ContainerScroll, RevealText, GlitchTitle
    HeroScene.tsx  the 3D hero (human model, starfield, bloom)
    Nav, CustomCursor, ScrollProgress, AmbientBackground
  lib/             useSmoothScroll, useAccentShift
public/models/     human.glb (hero model)
```

## 📝 Notes

The hero model (`public/models/human.glb`) is a rigged humanoid. To swap it, drop a new `.glb` in `public/models/` and update `MODEL_URL` in `src/components/HeroScene.tsx`.
