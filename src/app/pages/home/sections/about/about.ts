import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Profile } from '@shared/models/portfolio.models';
import { PadPipe } from '@shared/pipes/pad.pipe';

/**
 * About: short narrative bio alongside core competencies.
 */
@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, PadPipe],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);

  /** Bio paragraphs and identity. */
  public readonly profile: Profile = this.portfolio.getProfile();

  /** Core competencies list. */
  public readonly competencies: Array<string> = this.portfolio.getCompetencies();
}
