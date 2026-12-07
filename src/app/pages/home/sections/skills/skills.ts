import { Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { SkillGroup } from '@shared/models/portfolio.models';

/**
 * Skills: grouped delivery, data, platform and automation skills.
 */
@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  public readonly t = inject(TranslateService);

  /** Skill groups in display order. */
  public readonly groups: Array<SkillGroup> = inject(PortfolioService).getSkillGroups();
}
