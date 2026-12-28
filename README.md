# Charan Patnaik - Portfolio

Personal freelance portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Update your details

Personal contact details and social links are centralized in `src/config/site.ts` (currently configured with email, WhatsApp `+91 78424 26635`, LinkedIn, and GitHub).
Project content lives in `src/data/portfolio.ts`.

## Animations & interactions

- **Load animation:** `src/components/Preloader.tsx` — brand reveal, 0–100% counter, and dual-layer curtain lift synced with the hero entrance (skippable, disabled for `prefers-reduced-motion`).
- **Shared motion primitives:** `src/components/Motion.tsx` — `Reveal`, `MaskText` line reveals, and `Parallax`.
- **Hero right-side interactive preview:** 3D pointer tilt, cursor spotlight glare, parallax floating badges, shine sweep, and quick links to Live Site / Case Study (`src/components/Hero.tsx`).
- **Scroll animations:** scroll-linked progress bar, process timeline progress line, parallax project images, sticky section intros, animated service accordion, and floating WhatsApp button.

