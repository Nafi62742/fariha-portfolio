# Angular upgrade plan: 17.3 → 22

> Status: **planned, not started.** Written December 2026. Version numbers and
> requirements below were checked against the npm registry at that time;
> re-check them with `npm view <package>@<version> peerDependencies engines`
> before starting.

## Why

| | Today | Target |
|---|---|---|
| Angular (core, CLI, compiler) | 17.3.12 / 17.3.17 | 22.3.x |
| TypeScript | 5.4.5 | 6.0.x |
| zone.js | 0.14.10 | 0.15.x or 0.16.x (or removed, see step 7) |
| Node.js | 24.14.1 | **24.15 or newer** (Angular 22 requires `^22.22.3 \|\| ^24.15.0 \|\| >=26`) |
| ESLint | 8.57 (`.eslintrc.json`) | 9.x (`eslint.config.js`) |
| angular-eslint | 21.0.1 | 22.x |
| typescript-eslint | 7.11 | 8.x |

- Angular 17 stopped receiving updates, including security fixes, in May 2025.
- Editors already run TypeScript 6 and flag the project config. `tsconfig.json` was adjusted for this: no `baseUrl`, explicit `rootDir`.
- ESLint 8 is end-of-life, and typescript-eslint 7 doesn't support TypeScript 6.
- Nothing breaks on the live site if we wait: it's a static build. The cost of waiting is tooling drift and no fixes.

## Expected impact on this codebase: low

The project already uses the patterns newer Angular versions migrate towards:
- standalone components
- signals (`signal`, `computed`, `effect`, `input`, `toSignal`)
- `@if` / `@for` control flow and `inject()`
- OnPush change detection everywhere
- the esbuild `application` builder

| Change | Where | Handled by |
|---|---|---|
| `standalone: true` becomes the default (v19) | every `@Component` | `ng update` migration removes the flags (cosmetic) |
| Builder package `@angular-devkit/build-angular` → `@angular/build` | `angular.json` (`build`, `serve`) | optional `ng update` migration; accept it |
| `effect()` timing changed (v19): effects run during change detection | `layout/navbar/navbar.ts` (body scroll lock) | no change expected: it only writes `document.body.style` |
| `afterNextRender` API reworked (v19) | `layout/navbar/navbar.ts` (reading progress) | the single-callback form used here is still supported; verify |
| Signal APIs leave developer preview | `input`, `toSignal`, `effect` | nothing to do |
| Default test runner becomes Vitest (v21) | `ng test` | `ng test` doesn't work today (no Karma installed, no specs). Ignore, or add Vitest later. |
| ESLint 9 flat config required by angular-eslint 22 | `.eslintrc.json` → `eslint.config.js` | **manual**, see step 6 |
| TypeScript 6 strictness/deprecations | `tsconfig*.json` | already prepared; fix any new errors |

Unaffected: content (`data/`), labels (`i18n/`), styles (SCSS + Tailwind 3 via `postcss.config.js`), routing, the contact form logic, and the Vercel config (`vercel.json`, `vercel-ignore-build.sh`).

## Ground rules

- Work on a **separate branch**, never directly on `live` (the branch Vercel deploys).
- Go **one major version at a time**. `ng update` only migrates code between adjacent majors.
- After **every** step, run the verification checklist below. Don't stack steps on a failing one.
- Keep each step as its own commit so it can be reverted alone.

## Prerequisites

1. Upgrade local Node.js to **24.15+** (e.g. `nvm install 24 && nvm use 24`), then confirm with `node -v`.
2. In Vercel → Project Settings → Node.js Version, make sure it's a 24.x release ≥ 24.15.
3. Start from a clean working tree with `npm ci` passing, a passing `npm run lint`, and a passing `npm run build`.

## Steps

Each `ng update` step updates `package.json`, the lockfile and code, and prints what it migrated. Read that output.

### Step 1: Angular 18 (TypeScript stays 5.4–5.5)

```bash
npx ng update @angular/core@18 @angular/cli@18
```

### Step 2: Angular 19 (TypeScript 5.5–5.8)

```bash
npx ng update @angular/core@19 @angular/cli@19
```

Expect the `standalone: true` removal and the offer to switch to `@angular/build`. Accept both.

### Step 3: Angular 20 (TypeScript 5.8–5.9)

```bash
npx ng update @angular/core@20 @angular/cli@20
```

### Step 4: Angular 21 (TypeScript 5.9–6.0)

```bash
npx ng update @angular/core@21 @angular/cli@21
```

### Step 5: Angular 22 (TypeScript 6.0)

```bash
npx ng update @angular/core@22 @angular/cli@22
```

Fix any new TypeScript 6 errors (run `npx tsc -p tsconfig.app.json --noEmit` for a quick check).

### Step 6: Lint toolchain (ESLint 9, angular-eslint 22, typescript-eslint 8)

```bash
npx ng update @angular-eslint/schematics@22
npm i -D eslint@9 typescript-eslint@8
```

- Convert `.eslintrc.json` to `eslint.config.js` (flat config). The angular-eslint schematic may offer to do this; otherwise port the rules by hand.
- Keep **all** current rules: `--max-warnings=0`, JSDoc requirements, typed definitions, import order.
- Update the `lint` script in `package.json` if the glob syntax changes.
- Remove `@typescript-eslint/eslint-plugin` and `@typescript-eslint/parser` once `typescript-eslint` replaces them.
- `npm run lint` and `npx ng lint` must both pass with zero warnings.

### Step 7 (optional, separate change): remove zone.js

Every component is OnPush and all changing state is a signal, so the app is a good candidate for zoneless change detection. This means a smaller download and less work per browser event.

1. In `app.config.ts`, replace `provideZoneChangeDetection({ eventCoalescing: true })` with `provideZonelessChangeDetection()`.
2. Remove `"zone.js"` from `polyfills` in `angular.json` and uninstall `zone.js`.
3. Test carefully:
   - the contact form (`ngModel`, sending/success/error states, copy-email button)
   - the project tabs and the Kafka flow stepper
   - the navbar active link, auto-hide and mobile menu
   - the scroll restore when returning from a detail page

Do this only after steps 1–6 are deployed and stable.

## Verification checklist (after every step)

- [ ] `npm ci` installs without peer-dependency errors
- [ ] `npm run lint` and `npx ng lint` pass with zero warnings
- [ ] `npm run build` succeeds; no new budget warnings; initial bundle about 375 kB raw / 98 kB transferred (it shouldn't grow noticeably)
- [ ] `npm run dev`, then click through, in light **and** dark:
  - [ ] home: every section renders and scroll-reveal animations play
  - [ ] navbar: active link follows scrolling; bar hides on scroll down and returns on scroll up; progress line; theme toggle persists after reload
  - [ ] projects: tabs switch; Kafka flow stages and the "throughout" lane respond to click/hover/focus
  - [ ] `/project/<slug>` and `/publication/<slug>` load; the back link returns to the same list position; unknown slugs redirect home
  - [ ] page titles are correct on home and detail pages
  - [ ] contact form validates and shows the sending/error state; copy-email works
  - [ ] mobile width (390px): section indicator, full-height menu, no sideways scroll
- [ ] Tailwind utilities still apply (check that Tailwind's `container` stays disabled and base styles still come from `_base.scss`)
- [ ] No Sass deprecation warnings in the build output (the project uses `@use` only)

## Rollback

Each step is a separate commit: revert the commit, then `npm ci`. Nothing ships until the branch is merged into `live`, so production is never at risk during the upgrade.

## Effort estimate

- Steps 1–5: mostly automated; about one short session including checks.
- Step 6: the main manual work (lint config migration).
- Step 7: optional; half a session including testing.
