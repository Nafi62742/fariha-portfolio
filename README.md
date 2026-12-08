# Fariha Hassan — Portfolio

Personal portfolio of **Fariha Hassan**, technical & project coordination professional (Junior Engineer, Post-Sales at Express Systems Limited).
Live at **[fariha-hasan.vercel.app](https://fariha-hasan.vercel.app)**.

Built with Angular 17 (standalone components + signals), SCSS design tokens with light/dark themes, and lazy-loaded project/publication detail pages.

## Getting started

```bash
npm install
npm run dev      # http://localhost:4200
npm run lint
npm run build    # dist/portfolio/browser
```

## Updating content

Almost everything on the site comes from one file:

- **`src/app/data/profile.data.ts`** — bio, experience, projects, skills, certifications, publications, education, contact details
- **`src/app/i18n/en.ts`** — headings, buttons and other UI labels
- **`src/assets/docs/Fariha_Hassan_CV.pdf`** — the downloadable CV
- **`src/assets/images/fariha.jpg`** — the portrait

## Project structure

```
src/app/
├── core/      services, constants, utilities (no UI)
├── data/      profile content
├── i18n/      UI labels
├── layout/    navbar, footer
├── pages/     home (+ sections/), project-details, publication-details
└── shared/    reusable components, models
src/styles/    design tokens, base, components, animations
docs/          profile source material, interview prep, upgrade plan, archived docs
```

Full architecture, design system and conventions: **[SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md)**.

## Deployment

Vercel builds only the `live` branch (see `vercel-ignore-build.sh`); all routes rewrite to `index.html` (`vercel.json`).
