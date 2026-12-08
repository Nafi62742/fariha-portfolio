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
| i18n       | `TranslateService` over `src/app/i18n/en.ts` (UI labels, page titles, `{placeholder}` tokens) |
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
│   ├── upgrade/                  ← angular-upgrade-plan.md (17 → 22, step by step)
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
    │   ├── _components.scss      ← .container .section .split .rows .row-link .tags .btn .eyebrow …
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
        ├── i18n/en.ts            ← every UI string: labels, aria text, page titles
        │
        ├── layout/               ← navbar, footer
        ├── shared/
        │   ├── components/section-header/  ← numbered section heading
        │   ├── models/portfolio.models.ts  ← all domain interfaces
        │   ├── pipes/pad.pipe.ts           ← `{{ n | pad }}` → zero-padded list numbers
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

| # | id             | Content                                                     | Layout |
|---|----------------|-------------------------------------------------------------|--------|
| — | `hero`         | Name, positioning, summary, CTAs, portrait + caption, KPI figures | full width, dot pattern |
| — | *(pillars)*    | Build · Store · Analyze band (not in nav, no id)            | three ruled columns |
| 01 | `about`       | Lead paragraph, bio, numbered competencies                  | split |
| 02 | `experience`  | Current role (grouped responsibilities) + client engagement index | split |
| 03 | `projects`    | Tabs: client engagements (featured Kafka case with interactive delivery flow) / personal, as an index | split |
| 04 | `skills`      | Six skill groups drawn as open schema tables + tone legend  | split |
| 05 | `publications`| ICCIT 2025 paper + B.Sc. thesis                             | split |
| 06 | `education`   | Degrees, certifications, leadership timeline                | split |
| 07 | `contact`     | Channels, socials, Web3Forms form (idle/sending/success/error) | full width, dot pattern |

`SECTION_IDS` in `core/constants/app-routes.ts` must match these ids and order.

---

## Design system

**Direction:** "Blueprint", editorial. Calm and enterprise-professional, laid out like a well-typeset report rather than a dashboard: **no boxed cards, pills or icon tiles**. Content is separated by whitespace, hairline rules (`--border` / `--border-strong`) and type scale. Navy and cobalt carry the engineering/data side; amber marks business & delivery highlights. Each home section is a `.split`: a sticky left rail (`app-section-header`: number, label, title) and content flowing on the right. Mono eyebrow labels, a faint dot pattern behind the hero/contact/detail pages, one page background (no alternating bands).

### Pillar colour coding (Build · Store · Analyze)

Fariha's profile spans three lenses, and content is colour-coded by them site-wide:

| Pillar | Meaning | Tone token (dark / light) | Applied to |
|---|---|---|---|
| **Build** | software development | `--tone-build` `#5ec8f2` / `#0369a1` | personal projects, AI & Automation skills |
| **Store** | database engineering | `--tone-store` `#4d8dff` / `#1d4ed8` | Oracle engagements, Data/Platform skills, Database operations |
| **Analyze** | business analysis & delivery | `--tone-analyze` `#fbbf24` / `#b45309` | Kafka engagement, Business/Tools/Methods skills, coordination & documentation work |

Mechanics: add `tone-build | tone-store | tone-analyze` to an element; descendants read `--tone` / `--tone-soft` (`.tone-dot`, `.tone-bar`, `.tags--tone`, `.link-arrow`, rules, bullets, labels). The mapping lives in `shared/presentation/pillars.ts`, keyed by existing titles/types; the pillar band only shows skill names that exist in the data.

### Signature components

- **KPI figures** (hero): a ruled row of large tabular numerals split by vertical hairlines, amber metric underline (2×2 on phones).
- **Schema tables** (skills): each group is an open "table": tone bar, title, snake_case name, row count, `# | skill` header rule and numbered hairline rows.
- **Delivery flow** (projects): `shared/presentation/project-flows.ts` re-orders a project's existing contributions into stages + a "throughout" lane. On the home page it's an interactive stepper (click/hover/focus a stage; vertical on phones); on the detail page it's a vertical timeline. Projects without a flow fall back to a ruled list.
- **Navbar** (`layout/navbar`): numbered section links (numbers from 1280px) with an underline on the section in view, a reading-progress line (painted per animation frame outside Angular), auto-hide while scrolling down (`ScrollService.navHidden`), sun/moon theme swap. Below 1080px: a "03 · Projects" section indicator and a full-height menu (numbered links, résumé, socials) that locks page scroll.
- **Indexes** (projects, engagements, publications): `.rows` of `.row-link`s: number/client/year in a narrow column, title + summary, an arrow that slides in on hover.

### Tokens (`src/styles/_tokens.scss`)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` / `--bg-alt` | `#0a1428` / `#0c1830` | `#f6f8fb` / `#edf1f7` | page / spare tint |
| `--surface` / `--surface-2` | `#10203d` / `#142749` | `#ffffff` / `#f3f6fb` | navbar menu, raised elements |
| `--text` / `--text-2` / `--text-3` | `#e9effa` / `#a7b5cc` / `#7486a3` | `#0b1b33` / `#42526b` / `#6b7a90` | headings / body / meta |
| `--accent` (cobalt) | `#4d8dff` | `#1d4ed8` | primary actions, links, eyebrows |
| `--accent-2` (amber) | `#fbbf24` | `#b45309` | business/delivery highlights (metric underlines, years, numbering, current dates) |
| `--gradient` | `#4d8dff → #8ec5ff` | `#1d4ed8 → #3b82f6` | hero headline, monogram |

Components only read tokens — never hard-code colours — so both themes stay correct.

### Building blocks (`src/styles/_components.scss`)

`.container` · `.section` (top hairline) · `.split` (rail + content) · `.eyebrow` / `.kicker` · `.rows` (hairline list) · `.row-link` + `.row-arrow` (clickable row) · `.tags` / `.tags--tone` (inline "A / B / C" list) · `.btn` + `--primary` / `--sm` · `.text-link` (underlined secondary action) · `.icon-btn` (bare) · `.link-arrow` · `.tone-build|store|analyze` · `.tone-dot` · `.tone-bar` · `.text-gradient` · `.status-dot` · `.bg-dots` · `.sr-only`

Don't reintroduce bordered/filled containers for content. Group with whitespace and a rule instead; one primary button per view, other actions as `.text-link`.

### Motion

- Add `reveal` to fade/slide an element in on scroll; stagger with `delay-1…8` or `[style.transition-delay.ms]`.
- Content that mounts after load (e.g. switching project tabs) uses `fade-up` instead, because the observer has already run.
- Avoid putting `reveal` directly on a `.row-link` (the reveal transition would override the hover transition). Put it on the wrapping `<li>` instead.
- `prefers-reduced-motion` disables all motion.

### Theme

Light is the default for every visitor until they toggle. An inline script in `index.html` applies a saved choice before first paint (no flash); `ThemeService` mirrors it and persists toggles to `localStorage['portfolio-theme']`. In `_tokens.scss` the light values sit on `:root`, so light is also the CSS fallback.

---

## Localization & performance conventions

- **No hard-coded UI text.** Everything a visitor or screen reader sees (labels, `aria-label`, `alt`, page titles, the contact-mail subject) comes from `src/app/i18n/en.ts` through `t.t(key, params?)`. Names are injected with `{name}` placeholders, never typed into labels. Profile content stays in `data/profile.data.ts`.
- **Adding a language later:** create `i18n/<code>.ts` exporting a `TranslationSchema` object, add the code to the `Lang` type and `TRANSLATIONS` in `core/services/translate.service.ts`, and call `translate.use('<code>')`. Lookups read a signal, so every template re-renders on a switch. Translating the profile content would additionally need a per-language copy of `data/profile.data.ts` selected in `PortfolioService`.
- **Logic never compares display strings.** E.g. the contact section finds the email row by its `mailto:` link, not by the label "Email".
- **OnPush everywhere.** Every component uses `ChangeDetectionStrategy.OnPush`; state that changes is a signal (`signal`, `computed`, `toSignal`). Derived values used in templates are precomputed fields or `computed()`s, not methods called on every render. Zone event coalescing is on (`app.config.ts`).
- **Touch devices:** hover-only effects (row shift) are wrapped in `@media (hover: hover)` so taps don't leave them stuck.

---

## Editing content

| Want to change… | Edit |
|---|---|
| Bio, stats, competencies, experience, projects, skills, certifications, publications, education, leadership, contact info | `src/app/data/profile.data.ts` |
| Headings, buttons, form text, nav labels, aria/alt text, page titles | `src/app/i18n/en.ts` |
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
- **Angular 17 is end-of-life.** The upgrade to Angular 22 (Node 24.15+, TypeScript 6, ESLint 9) is planned in `docs/upgrade/angular-upgrade-plan.md`; follow it one major version at a time.
