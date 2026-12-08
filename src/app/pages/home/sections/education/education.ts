import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Certification, Education, Leadership } from '@shared/models/portfolio.models';

/**
 * Education & credentials: degrees, certifications and leadership roles.
 */
@Component({
  selector: 'app-education',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class EducationComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);

  /** Academic qualifications. */
  public readonly education: Array<Education> = this.portfolio.getEducation();

  /** Certifications. */
  public readonly certifications: Array<Certification> = this.portfolio.getCertifications();

  /** Leadership and involvement. */
  public readonly leadership: Array<Leadership> = this.portfolio.getLeadership();
}
