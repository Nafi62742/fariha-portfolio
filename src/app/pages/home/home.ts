import { ChangeDetectionStrategy, Component } from '@angular/core';

import { AboutComponent } from '@pages/home/sections/about/about';
import { ContactComponent } from '@pages/home/sections/contact/contact';
import { EducationComponent } from '@pages/home/sections/education/education';
import { ExperienceComponent } from '@pages/home/sections/experience/experience';
import { HeroComponent } from '@pages/home/sections/hero/hero';
import { PillarsComponent } from '@pages/home/sections/pillars/pillars';
import { ProjectsComponent } from '@pages/home/sections/projects/projects';
import { PublicationsComponent } from '@pages/home/sections/publications/publications';
import { SkillsComponent } from '@pages/home/sections/skills/skills';

/**
 * Single-page home: every portfolio section in reading order.
 * Section ids must match `SECTION_IDS` in core/constants/app-routes.ts.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    PillarsComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    PublicationsComponent,
    EducationComponent,
    ContactComponent
  ],
  templateUrl: './home.html'
})
export class HomeComponent {}
