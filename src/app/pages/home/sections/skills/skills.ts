import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { SkillGroup } from '@shared/models/portfolio.models';
import { Pillar, pillarForSkillGroup } from '@shared/presentation/pillars';
import { PadPipe } from '@shared/pipes/pad.pipe';

/** A skill group decorated for the schema-table view. */
interface SkillTable {
  title:  string;
  icon:   string;
  name:   string;
  pillar: Pillar;
  skills: Array<string>;
}

/**
 * Skills: each group drawn as a database table (a nod to the DBA side),
 * colour-coded by pillar.
 */
@Component({
  selector: 'app-skills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, PadPipe],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  public readonly t = inject(TranslateService);

  /** Pillars shown in the colour legend. */
  public readonly legend: Array<Pillar> = ['build', 'store', 'analyze'];

  /** Skill groups as tables. */
  public readonly tables: Array<SkillTable> = inject(PortfolioService)
    .getSkillGroups()
    .map((g: SkillGroup) => ({
      title:  g.title,
      icon:   g.icon,
      name:   this.toTableName(g.title),
      pillar: pillarForSkillGroup(g.title),
      skills: g.skills
    }));

  /**
   * @param title - Group title, e.g. 'Business & Delivery'
   * @returns A snake_case table name, e.g. 'business_delivery'
   */
  private toTableName(title: string): string {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  }
}
