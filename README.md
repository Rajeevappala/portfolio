# Appala Sai Rajeev — Personal Portfolio

A single-page interactive portfolio built with **React**, **Vite**, **GSAP + ScrollTrigger**, **Lenis**, **Three.js**, and **Fontsource**, grounded strictly in verified resume data.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Architecture & Content Updates

All personal data, project case studies, skills, career milestones, and certifications live in `src/data/`:

- `src/data/profile.js` — Branding, bio, summary, info grid, portrait paths, and social links
- `src/data/projects.js` — Verified case studies (`HRM Portal`, `Retail Sales Data Pipeline`, `Taxi Trip 3NF Database`) and Hero 3D cylinder screens
- `src/data/skills.js` — Categorized skills (`Software Development`, `Data Engineering & Databases`, `Cloud & Development Tools`) with experience tiers
- `src/data/experience.js` — Chronological milestones from SSC (2018) through Associate Software Engineer at GaintPro (May 2026 – Present) and Azure Data Engineering career direction
- `src/data/certifications.js` — Verified achievements and completed certifications

## Replacing Development Fallbacks With Real Media

1. **Project Screenshots / Screen Recordings:** Place `.png`/`.webp` screenshots in `public/assets/images/projects/` and `.mp4` videos in `public/assets/videos/desktop/`, then set `media.screenshot` / `media.videoDesktop` in `src/data/projects.js`.
2. **PDF Resume:** Place your PDF in `public/assets/documents/Appala_Sai_Rajeev_Resume.pdf` and set `links.resumePdf` in `src/data/profile.js`.
3. **Certification Links:** Add `verificationUrl` or issuer details in `src/data/certifications.js`.
