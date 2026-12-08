---
description: How to create a new home-page section or routed page in the portfolio
---

# Create a New Section or Page

Where things live:
- **Home-page sections** → `src/app/pages/home/sections/<name>/`
  (existing: `hero`, `about`, `experience`, `projects`, `skills`, `publications`, `education`, `contact`)
- **Routed pages** → `src/app/pages/<name>/` (existing: `project-details`, `publication-details`)
- **Reusable UI** → `src/app/shared/components/<name>/` (existing: `section-header`)
- **Navbar / footer** → `src/app/layout/`

## Steps

// turbo
1. **Scaffold the files**:
```bash
npm run g:section -- <name>   # home-page section
npm run g:page    -- <name>   # routed page
npm run g:shared  -- <name>   # shared component
```

2. **Add content** (if the section shows profile data):
   - Add the interface to `src/app/shared/models/portfolio.models.ts`.
   - Add the data to `src/app/data/profile.data.ts`.
   - Expose it with a getter in `src/app/core/services/portfolio.service.ts`.

3. **Add UI labels** to `src/app/i18n/en.ts` (schema + `EN` object). Never hardcode visible text,
   `aria-label`s, `alt` text or page titles in templates or TypeScript. Use `{placeholder}` tokens for
   values such as the name: `t.t('hero.photo_alt', { name: profile.name })`. For list numbering use
   the `pad` pipe (`{{ i + 1 | pad }}` → `01`).

4. **Write the component**: use `inject()`, typed fields, JSDoc and `ChangeDetectionStrategy.OnPush`
   (state lives in signals, so OnPush re-renders exactly when it changes):

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Testimonial } from '@shared/models/portfolio.models';

/**
 * Testimonials section.
 */
@Component({
  selector: 'app-testimonials',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent {
  public readonly t = inject(TranslateService);

  /** Testimonials in display order. */
  public readonly items: Array<Testimonial> = inject(PortfolioService).getTestimonials();
}
```

5. **Template**: reuse the global building blocks (`section`, `container split`, `rows`, `row-link`,
   `tags`, `btn btn--primary`, `text-link`, `kicker`, `reveal`) from `src/styles/_components.scss`.
   The design is editorial: no boxed cards, pills or icon tiles. Separate content with whitespace and
   hairline rules. If the content belongs to a pillar, add `tone-build | tone-store | tone-analyze`
   (mapping helpers in `src/app/shared/presentation/pillars.ts`) so markers, tags and labels pick up
   the right colour:

```html
<section class="section">
  <div class="container split">
    <app-section-header index="08" [label]="t.t('testimonials.label')" [title]="t.t('testimonials.title')" />

    <ol class="rows">
      @for (item of items; track item.name) {
        <li class="reveal">…</li>
      } @empty {
        <li>{{ t.t('testimonials.empty') }}</li>
      }
    </ol>
  </div>
</section>
```

6. **Register it**
   - Section: add `<app-testimonials id="testimonials" />` to `pages/home/home.html`, import it in
     `pages/home/home.ts`, add `'testimonials'` to `SECTION_IDS` in `core/constants/app-routes.ts`,
     and (optionally) a link in `layout/navbar/navbar.ts`. Every section uses the same background.
   - Page: add a lazy route in `src/app/app.routes.ts`:
     `{ path: 'testimonial/:id', loadComponent: () => import('@pages/…').then((m) => m.…) }`

7. **Styles** go in the component `.scss` and only use CSS variables from `src/styles/_tokens.scss`
   (`--text`, `--surface`, `--accent`, …) so both themes work. No inline `style="…"`.

// turbo
8. **Run lint**:
```bash
npm run lint
```
