# Kaushik Rekha — Portfolio

Personal developer portfolio for **Kaushik Rekha**, a third-year B.Tech AIML student at Anurag University (CGPA: 8.66) and Top 10 of 300 teams finalist at ZENITH '26 Hackathon, seeking AI/ML and Software Engineering internships.

## Tech Stack

- **Core:** React 19, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4
- **Animation & 3D:** Framer Motion, GSAP ScrollTrigger, Lenis smooth scrolling, React Three Fiber + Three.js (lazy-loaded hero scene with static SVG fallback)
- **Icons:** Lucide React
- **Hosting:** Vercel (`vercel.json` configured with SPA rewrites and caching headers)

## Features & Sections

- **Opening Intro:** ~2s dark full-screen Framer Motion scramble reveal (`KAUSHIK REKHA`) with cyan underline and vertical split reveal. Runs once per session via `sessionStorage`, skips on click/key/scroll, and skips completely under `prefers-reduced-motion`.
- **Hero:** Animated role text, lazy-loaded cursor-reactive 3D particle neural network, Projects and Resume download CTAs.
- **About:** Summary, education cards, and animated counters for CGPA (`8.66`) and Hackathon Rank (`Top 10 / 300`).
- **Skills:** Bento grid with an orbiting core-stack hub covering Languages (incl. SQL), Machine Learning (NumPy, Pandas, scikit-learn, InsightFace), Frameworks & Web, Databases, Core CS, and Tools.
- **Projects & Case Studies:** Filterable 3D-tilt cards (`All`, `AI/ML`, `Full Stack`) opening `/projects/<slug>` case studies with problem, approach, interactive architecture diagram, verified outcomes, and GitHub / live demo links:
  - [SignalOps](https://github.com/kaushik1204/SignalOps) — Voice-of-Store Engine (`AI/ML`, `Full Stack`, ZENITH '26)
  - [Margdarshi](https://github.com/kaushik1204/Margdarshi) — Campus Placement Tracker (`Full Stack`) · [Live Demo](https://margdarshi-one.vercel.app/)
  - [AI Smart Attendance System](https://github.com/kaushik1204/SMART_ATTENDANCE) — Face-Recognition Attendance (`AI/ML`, `Full Stack`)
- **Achievements & Experience:** Scroll-animated timeline (`ZENITH '26 Hackathon`, `Metaverse Gaming Club`).
- **Certifications:** Anthropic MCP and IIT Hyderabad Full-Stack Development Workshop.
- **Contact:** Click-to-copy email (`kaushikrekhapc@gmail.com`), **Open in Gmail**, **Open in mail app** (`mailto:`), LinkedIn, GitHub, LeetCode, and HackerRank.
- **Interactions & Accessibility:** Lightweight custom cursor ring (keeps native cursor visible, disabled on touch/weak/reduced-motion devices), spotlight hover, magnetic buttons, `Ctrl+K` command palette, dark/light theme toggle, and terminal easter egg (`` ` `` key).

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── Kaushik_Rekha_Resume.pdf   # Add your resume PDF here
├── src/
│   ├── data/
│   │   └── portfolio.ts           # Single source of truth for all content
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, SmoothScroll (Lenis + GSAP)
│   │   ├── sections/              # Hero, About, Skills, Projects, Case Study, Timeline, Certifications, Contact
│   │   ├── three/                 # Lazy R3F NeuralNetworkHero, SVG fallback, ErrorBoundary
│   │   ├── ui/                    # IntroOverlay, CommandPalette, TerminalEasterEgg, CustomCursor, OrbitingSkills, etc.
│   │   └── ArchitectureDiagram.tsx
│   ├── hooks/                     # useDeviceCapability, useTheme
│   ├── lib/                       # cn utility
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── THIRD_PARTY_NOTICES.md
└── vercel.json
```

## Local Development

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run typecheck   # TypeScript strict check
npm run build       # TypeScript check + production build (dist/)
npm run preview     # Preview production build locally
```

## Adding a New Project

All portfolio content lives in **`src/data/portfolio.ts`**. Append one object to `PORTFOLIO.projects` with:

- `slug`, `title`, `subtitle`, `categories` (`'AI/ML' | 'Full Stack'`), `summary`, `bullets`, `stack`, `links`
- `caseStudy` (`problem`, `approach`, `architecture.nodes`, `architecture.edges`, `results`, optional `verificationNote`)

Its filterable card, `Ctrl+K` command palette entry, terminal listing (`ls projects` / `open <slug>`), and `/projects/<slug>` case study (with interactive architecture diagram) are created automatically.

## Adding Your Resume PDF

Place your PDF at `public/Kaushik_Rekha_Resume.pdf` and commit/push. Every Resume download button points to `/Kaushik_Rekha_Resume.pdf`.

## Deployment (Vercel)

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Keep the detected Vite defaults (`npm run build`, output `dist`, no environment variables required).
3. Deploy — `vercel.json` handles SPA rewrites for direct `/projects/<slug>` links and asset caching headers.

## Contact

- Email: `kaushikrekhapc@gmail.com`
- LinkedIn: [linkedin.com/in/kaushik-rekha-rk12](https://linkedin.com/in/kaushik-rekha-rk12)
- GitHub: [github.com/kaushik1204](https://github.com/kaushik1204)
- LeetCode: [leetcode.com/u/kaushikrekha](https://leetcode.com/u/kaushikrekha)
- HackerRank: [hackerrank.com/profile/kaushikrekha1204](https://www.hackerrank.com/profile/kaushikrekha1204)

## Licences & Attributions

Component pattern attributions and upstream open-source licences are listed in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
