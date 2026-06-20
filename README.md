# Apoorv Kumar — Portfolio

A premium, interactive portfolio website showcasing work in Consumer AI, Personalisation, GenAI, Recommendation/Ranking, and Marketplace Growth.

## Tech Stack

- **Next.js 16** with App Router and TypeScript
- **Tailwind CSS v4** for styling
- **Framer Motion** for scroll animations and transitions
- **SVG diagrams** for system visualizations and pipeline illustrations

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Design system (CSS custom properties)
│   ├── work/
│   │   ├── page.tsx          # Work listing with category filters
│   │   └── [slug]/page.tsx   # Individual case study pages
│   ├── systems/page.tsx      # Operating model & playbook
│   └── about/page.tsx        # About & career timeline
├── components/
│   ├── Navigation.tsx        # Fixed nav with glassmorphism
│   ├── Footer.tsx
│   ├── WorkGrid.tsx          # Filterable project grid
│   ├── SystemsContent.tsx    # Interactive playbook sections
│   ├── AboutContent.tsx      # Bio and career timeline
│   ├── home/
│   │   ├── Hero.tsx          # Animated hero section
│   │   ├── WorkMap.tsx       # Capability domain cards
│   │   ├── FeaturedProjects.tsx
│   │   ├── OperatingModel.tsx # SVG loop diagram
│   │   └── CTASection.tsx
│   └── case-study/
│       ├── MetricsBar.tsx    # Animated metric counters
│       ├── ProjectVisual.tsx # Per-project SVG diagrams
│       └── StickyNav.tsx     # Section progress navigation
└── content/
    └── projects.ts           # Structured project data
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, domain map, featured projects, operating model |
| `/work` | All projects with category filtering |
| `/work/[slug]` | Individual case study with metrics, visuals, sections |
| `/systems` | AI product loop, metrics stack, PM strength map |
| `/about` | Career timeline, bio, contact |

## Case Studies

7 projects with full narratives:
1. **Virtual Try-On** — GenAI try-on on Gemini/VTO (Live)
2. **AI Look Generation** — Hybrid retrieval-augmented pipeline (Pilot)
3. **Infinite PDP Feed** — DLRM+DHEN learning-to-rank (Live)
4. **Homepage Contextual Bandit** — Thompson-sampling MAB (Experiment)
5. **CARS24 Thailand Launch** — 0→1 international marketplace
6. **Fintech & Risk** — ML pricing, affordability products
7. **CRM & Conversational AI** — Omni-channel automation

## Design

- Light-mode-first with dark mode support
- Deep teal accent (#0D5C63), warm off-white background
- Professional editorial typography (Inter + JetBrains Mono)
- Respects `prefers-reduced-motion`
- Fully responsive

## Deployment

### Vercel (recommended)

```bash
npm run build   # Verify build passes
```

Push to GitHub and connect to Vercel — zero-config deployment.

### Resume

Place your resume PDF at `public/Apoorv_Kumar_Resume.pdf` to enable the download links.

## Build

```bash
npm run build   # Production build
npm start       # Serve production build
```
