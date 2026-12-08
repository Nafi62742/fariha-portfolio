# SYSTEM_ARCHITECTURE.md — Fariha Hassan Portfolio
> Angular 17 standalone single-page portfolio. Read this before touching anything.

> [!IMPORTANT]
> **Developer Work Rules:**
> 1. **No Git Actions:** DO NOT run any Git commands (such as `git add`, `git commit`, `git push`, `git pull`). Staging, committing, and pushing/pulling must be managed manually by the user. Do not push, commit, or pull on GitHub.
> 2. **Do Not Build:** DO NOT run build commands (`npm run build` or `ng build`) during development unless explicitly requested or needed to check production bundle outputs.
> 3. **Run Lint After Every Change:** ALWAYS run the linter (`npm run lint` or `ng lint`) after making any code or styling changes to ensure zero warnings or errors are introduced.
> 4. **No Unnecessary Testing:** DO NOT test the project (e.g. running browser tests or launch tests) unless it is explicitly needed to debug a specific issue.

---

## Quick start

```bash
npm install
npm run dev        # → http://localhost:4200
npm run lint       # must pass with zero warnings
npm run build      # production build → dist/portfolio/browser (deployed by Vercel from the `live` branch)
```

---

## Tech stack

| Layer      | Choice                                                    |
|------------|-----------------------------------------------------------|
| Framework  | Angular 17, standalone components, signals                |
| Styling    | SCSS + CSS custom properties (design tokens); Tailwind for occasional utilities |
| Content    | Typed constants in `src/app/data/profile.data.ts`         |
| i18n       | `TranslateService` over `src/app/i18n/en.ts` (UI labels)  |
| Motion     | CSS transitions + one shared `IntersectionObserver`       |
| Icons      | Font Awesome 6 (CDN)                                      |
| Fonts      | Host Grotesk (display), Inter (body), Azeret Mono (labels) |
| Contact    | Web3Forms (key in `src/assets/config/credentials.json`)   |

---

## Repository layout

```
.
├── SYSTEM_ARCHITECTURE.md        ← this file
├── README.md
├── docs/
│   ├── profile/                  ← source profile material (detailed profile, LaTeX résumé)
│   ├── interview/                ← interview prep notes
│   └── archive/                  ← legacy docs from the original template (not maintained)
├── scripts/generate.js           ← scaffolding: npm run g:section | g:page | g:shared | g:service
├── .agents/workflows/            ← step-by-step recipes for common tasks
└── src/
    ├── index.html                ← SEO/OG meta, fonts, pre-paint theme script
    ├── main.ts
    ├── styles.scss               ← entry: @use partials + Tailwind
    ├── styles/
    │   ├── _tokens.scss          ← colour/typography/spacing tokens for dark + light
    │   ├── _base.scss            ← element resets & typography (inside @layer base)
    │   ├── _components.scss      ← .container .section .card .btn .chip .icon-tile .eyebrow …
    │   └── _animations.scss      ← .reveal, .fade-up, delays, reduced-motion
    ├── assets/
    │   ├── docs/Fariha_Hassan_CV.pdf   ← downloadable CV
    │   ├── images/               ← fariha.jpg (portrait), logo.jpg
    │   ├── icons/                ← favicons / touch icons
    │   └── config/credentials.json
    └── app/
        ├── app.component.*       ← shell: skip link, navbar, <router-outlet>, footer
        ├── app.config.ts         ← router providers
        ├── app.routes.ts         ← home + lazy detail pages
        │
        ├── core/                 ← app-wide singletons, no UI
        │   ├── constants/app-routes.ts   ← AppRoutes, SECTION_IDS
        │   ├── services/                 ← portfolio, scroll, theme, translate
        │   └── utils/reveal.util.ts      ← scroll-reveal observer
        │
        ├── data/profile.data.ts  ← ALL profile content (mirrors the résumé)
        ├── i18n/en.ts            ← UI labels only
        │
        ├── layout/               ← navbar, footer
        ├── shared/
        │   ├── components/section-header/  ← numbered section heading
        │   ├── models/portfolio.models.ts  ← all domain interfaces
        │   └── presentation/               ← visual config only (no content)
        │       ├── pillars.ts              ← Build·Store·Analyze + which item belongs to which
        │       └── project-flows.ts        ← stage order for project delivery flows
        │
        └── pages/
            ├── _detail-layout.scss          ← shared styles for detail pages
            ├── home/
            │   ├── home.ts / home.html      ← assembles the sections
            │   └── sections/                ← hero, pillars, about, experience, projects,
            │                                   skills, publications, education, contact
            ├── project-details/             ← /project/:slug
            └── publication-details/         ← /publication/:slug
```

### Path aliases (tsconfig.json)

`@app/*` `@core/*` `@data/*` `@i18n/*` `@layout/*` `@pages/*` `@shared/*` — always import through these, never `../../`.

---

## Data flow

```
data/profile.data.ts ──► core/services/portfolio.service.ts ──► section / page components
i18n/en.ts           ──► core/services/translate.service.ts  ──► {{ t.t('section.key') }}
ThemeService  (signal) ──► <html data-theme="dark|light">
ScrollService (signal) ──► navbar active link, scroll restore after detail pages, reveal re-arm
```

---

## Home page sections (DOM + nav order)

| # | id             | Content                                                     | Background |
|---|----------------|-------------------------------------------------------------|------------|
| — | `hero`         | Name, positioning, summary, CTAs, portrait, KPI tiles       | dot pattern |
| — | *(pillars)*    | Build · Store · Analyze band (not in nav, no id)            | base |
| 01 | `about`       | Bio + core competencies                                     | base |
| 02 | `experience`  | Current role (grouped responsibilities) + client engagements | alt |
| 03 | `projects`    | Tabs: client engagements (featured Kafka case with interactive delivery flow) / personal | base |
| 04 | `skills`      | Six skill groups drawn as database tables + tone legend     | alt |
| 05 | `publications`| ICCIT 2025 paper + B.Sc. thesis                             | base |
| 06 | `education`   | Degrees, certifications, leadership timeline                | alt |
| 07 | `contact`     | Channels, socials, Web3Forms form (idle/sending/success/error) | base |

`SECTION_IDS` in `core/constants/app-routes.ts` must match these ids and order.

---

## Design system

**Direction:** "Blueprint" — calm, editorial, enterprise-professional. Navy and cobalt carry the engineering/data side; amber marks business & delivery highlights. Generous whitespace, numbered section headers, mono eyebrow labels, a faint dot pattern behind the hero/contact/detail pages (no glow blobs).

### Pillar colour coding (Build · Store · Analyze)

Fariha's profile spans three lenses, and content is colour-coded by them site-wide:

| Pillar | Meaning | Tone token (dark / light) | Applied to |
|---|---|---|---|
| **Build** | software development | `--tone-build` `#5ec8f2` / `#0369a1` | personal projects, AI & Automation skills |
| **Store** | database engineering | `--tone-store` `#4d8dff` / `#1d4ed8` | Oracle engagements, Data/Platform skills, Database operations |
| **Analyze** | business analysis & delivery | `--tone-analyze` `#fbbf24` / `#b45309` | Kafka engagement, Business/Tools/Methods skills, coordination & documentation work |

Mechanics: add `tone-build | tone-store | tone-analyze` to an element; descendants read `--tone` / `--tone-soft` (`.icon-tile`, `.chip--tone`, `.tone-dot`, borders, bullets). The mapping lives in `shared/presentation/pillars.ts`, keyed by existing titles/types; the pillar band only shows skill names that exist in the data.

### Signature components

- **KPI tiles** (hero): stats as dashboard tiles, tabular numerals, amber metric underline.
- **Schema tables** (skills): each group is a "table" with a snake_case name, row count, `# | skill` header and numbered rows.
- **Delivery flow** (projects): `shared/presentation/project-flows.ts` re-orders a project's existing contributions into stages + a "throughout" lane. On the home page it's an interactive stepper (click/hover/focus a stage; vertical on phones); on the detail page it's a vertical timeline. Projects without a flow fall back to a checklist.

### Tokens (`src/styles/_tokens.scss`)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` / `--bg-alt` | `#0a1428` / `#0c1830` | `#f6f8fb` / `#edf1f7` | page / alternating sections |
| `--surface` / `--surface-2` | `#10203d` / `#142749` | `#ffffff` / `#f3f6fb` | cards / insets |
| `--text` / `--text-2` / `--text-3` | `#e9effa` / `#a7b5cc` / `#7486a3` | `#0b1b33` / `#42526b` / `#6b7a90` | headings / body / meta |
| `--accent` (cobalt) | `#4d8dff` | `#1d4ed8` | primary actions, links, eyebrows |
| `--accent-2` (amber) | `#fbbf24` | `#b45309` | business/delivery highlights (`.chip--warm`, `.icon-tile--warm`) |
| `--gradient` | `#4d8dff → #8ec5ff` | `#1d4ed8 → #3b82f6` | headline, portrait frame, monogram |

Components only read tokens — never hard-code colours — so both themes stay correct.

### Building blocks (`src/styles/_components.scss`)

`.container` · `.section` / `.section--alt` · `.eyebrow` · `.card` / `.card--interactive` · `.btn` + `--primary` / `--ghost` / `--sm` · `.icon-btn` · `.chip` + `--accent` / `--warm` / `--tone` · `.chip-list` · `.icon-tile` (+ `--warm`, follows `--tone`) · `.tone-build|store|analyze` · `.tone-dot` · `.link-arrow` · `.text-gradient` · `.status-dot` · `.bg-dots` · `.sr-only`

### Motion

- Add `reveal` to fade/slide an element in on scroll; stagger with `delay-1…8` or `[style.transition-delay.ms]`.
- Content that mounts after load (e.g. switching project tabs) uses `fade-up` instead, because the observer has already run.
- Avoid putting `reveal` directly on a `card--interactive` (the reveal transition would override the hover transition) — wrap it instead.
- `prefers-reduced-motion` disables all motion.

### Theme

Light is the default for every visitor until they toggle. An inline script in `index.html` applies a saved choice before first paint (no flash); `ThemeService` mirrors it and persists toggles to `localStorage['portfolio-theme']`. In `_tokens.scss` the light values sit on `:root`, so light is also the CSS fallback.

---

## Editing content

| Want to change… | Edit |
|---|---|
| Bio, stats, competencies, experience, projects, skills, certifications, publications, education, leadership, contact info | `src/app/data/profile.data.ts` |
| Headings, buttons, form text, nav labels | `src/app/i18n/en.ts` |
| Downloadable CV | replace `src/assets/docs/Fariha_Hassan_CV.pdf` (keep the file name) |
| Portrait | replace `src/assets/images/fariha.jpg` |
| Page title / SEO | `src/index.html` and the home route `title` in `app.routes.ts` |

Projects and publications have explicit `slug`s; detail URLs are `/project/<slug>` and `/publication/<slug>`.

### Add a section / page / service

See `.agents/workflows/create-page.md` and `create-service.md`, or run `npm run g:section -- <name>` (also `g:page`, `g:shared`, `g:service`).

---

## Known limitations / TODOs

- **Contact form** needs a real Web3Forms access key in `src/assets/config/credentials.json`; until then submissions show the error message.
- **CV PDF** must be kept in sync with `data/profile.data.ts` manually.
