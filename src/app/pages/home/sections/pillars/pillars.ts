import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { Project, SkillGroup } from '@shared/models/portfolio.models';
import { PILLARS, Pillar, PillarDef } from '@shared/presentation/pillars';
import { PadPipe } from '@shared/pipes/pad.pipe';

/** A pillar ready to render: only items that exist in the profile data. */
interface PillarView {
  key:   Pillar;
  icon:  string;
  items: Array<string>;
}

/**
 * "Build · Store · Analyze" band under the hero: the three lenses that the
 * rest of the page is colour-coded by.
 */
@Component({
  selector: 'app-pillars',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PadPipe],
  templateUrl: './pillars.html',
  styleUrl: './pillars.scss'
})
export class PillarsComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);

  /** Pillars with their featured skills, filtered to names present in the data. */
  public readonly pillars: Array<PillarView> = this.build();

  /**
   * @returns Pillar views whose items all exist in the skills or project tech.
   */
  private build(): Array<PillarView> {
    const known: Set<string> = new Set<string>([
      ...this.portfolio.getSkillGroups().flatMap((g: SkillGroup) => g.skills),
      ...this.portfolio.getProjects().flatMap((p: Project) => p.tech)
    ]);
    return PILLARS.map((p: PillarDef) => ({
      key:   p.key,
      icon:  p.icon,
      items: p.items.filter((item: string) => known.has(item))
    }));
  }
}
