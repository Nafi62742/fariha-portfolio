#!/usr/bin/env node
/**
 * Scaffolds files that follow the project structure and conventions.
 *
 *   npm run g:section -- testimonials   → src/app/pages/home/sections/testimonials/
 *   npm run g:page    -- case-study     → src/app/pages/case-study/
 *   npm run g:shared  -- stat-card      → src/app/shared/components/stat-card/
 *   npm run g:service -- analytics      → src/app/core/services/analytics.service.ts
 */
const fs = require('fs');
const path = require('path');

const APP = path.resolve(__dirname, '../src/app');
const TARGETS = {
  section: (name) => path.join(APP, 'pages/home/sections', name),
  page:    (name) => path.join(APP, 'pages', name),
  shared:  (name) => path.join(APP, 'shared/components', name),
  service: ()     => path.join(APP, 'core/services')
};

const [kind, rawName] = process.argv.slice(2);
if (!TARGETS[kind] || !rawName) {
  console.error('Usage: node scripts/generate.js <section|page|shared|service> <kebab-name>');
  process.exit(1);
}

const name = rawName.toLowerCase().replace(/\.service$/, '').replace(/[^a-z0-9-]/g, '-');
const pascal = name.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const rel = (p) => path.relative(path.resolve(__dirname, '..'), p);

function write(file, content) {
  if (fs.existsSync(file)) {
    console.error(`Error: ${rel(file)} already exists.`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log(`created ${rel(file)}`);
}

if (kind === 'service') {
  write(path.join(TARGETS.service(), `${name}.service.ts`), `import { Injectable } from '@angular/core';

/**
 * ${pascal} service.
 */
@Injectable({ providedIn: 'root' })
export class ${pascal}Service {}
`);
  process.exit(0);
}

const dir = TARGETS[kind](name);
const isSection = kind === 'section';

write(path.join(dir, `${name}.ts`), `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TranslateService } from '@core/services/translate.service';${isSection ? `
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';` : ''}

/**
 * ${pascal} ${kind === 'shared' ? 'component' : kind}.
 */
@Component({
  selector: 'app-${name}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [${isSection ? 'SectionHeaderComponent' : ''}],
  templateUrl: './${name}.html',
  styleUrl: './${name}.scss'
})
export class ${pascal}Component {
  public readonly t = inject(TranslateService);
}
`);

write(path.join(dir, `${name}.html`), isSection
  ? `<!-- Add '${name}.label' and '${name}.title' to src/app/i18n/en.ts -->
<section class="section">
  <div class="container split">
    <app-section-header index="00" [label]="t.t('${name}.label')" [title]="t.t('${name}.title')" />

    <div class="content"></div>
  </div>
</section>
`
  : `<div class="${name}"></div>
`);

write(path.join(dir, `${name}.scss`), `:host {
  display: block;
}
`);

if (isSection) {
  console.log(`\nNext: add <app-${name} id="${name}" /> to pages/home/home.html, import it in home.ts,
add '${name}' to SECTION_IDS (core/constants/app-routes.ts), and add labels to i18n/en.ts.`);
}
