# Third-Party Notices & Component Pattern Attributions

This portfolio incorporates customised UI component patterns adapted from open-source and free-tier libraries, re-styled under a single design system.

## React Bits (MIT + Commons Clause License Condition v1.0)
- Repository: https://github.com/DavidHDev/react-bits
- Used as adapted end-product code (not redistributed as a standalone library or template):
  - `src/components/ui/DecryptedText.tsx` — scramble/reveal text pattern
  - `src/components/ui/SpotlightCard.tsx` — cursor-tracked radial spotlight surface
  - `src/components/ui/MagneticButton.tsx` — subtle spring-based magnetic button wrapper

## Magic UI (MIT License)
- Repository: https://github.com/magicuidesign/magicui
- Copyright (c) Magic UI contributors. Permission is granted to use, copy, modify, merge, publish, and distribute under the MIT License:
  - `src/components/ui/BorderBeam.tsx` — animated perimeter beam accent
  - `src/components/ui/OrbitingSkills.tsx` — orbiting skill ring hub
  - `src/components/ui/AnimatedCounter.tsx` — viewport-triggered numeric counter

## Aceternity UI (Free Tier Licence)
- Source: https://ui.aceternity.com/
- Used within personal end-product terms (not redistributed as raw component files, UI kits, or templates):
  - `src/components/ui/TiltCard.tsx` — subtle 3D perspective tilt card
  - Bento grid layout pattern in `src/components/sections/Skills.tsx`
  - Scroll-progress timeline beam pattern in `src/components/sections/Timeline.tsx`

## 21st.dev (Individual Community Author Patterns)
- Source: https://21st.dev/
- Glass floating navbar and command palette (`Ctrl+K`) layout conventions were implemented cleanly in-house without reusing any 21st.dev demo pages, screenshots, or media assets.

## Runtime Libraries
- React, React DOM, Framer Motion, GSAP, Lenis, Lucide React, Tailwind CSS, clsx, tailwind-merge, Three.js, React Three Fiber, Drei — each used under their respective upstream open-source licences (MIT / Apache-2.0 / Standard GreenSock Licence for GSAP public web use).
