import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppRoutes } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Publication } from '@shared/models/portfolio.models';

/**
 * Research: published paper and thesis, each linking to a summary page.
 */
@Component({
  selector: 'app-publications',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, SectionHeaderComponent],
  templateUrl: './publications.html',
  styleUrl: './publications.scss'
})
export class PublicationsComponent {
  public readonly t = inject(TranslateService);

  /** Route prefix for publication detail links. */
  public readonly publicationRoute: string = `/${AppRoutes.PUBLICATION}`;

  /** Papers and thesis. */
  public readonly publications: Array<Publication> = inject(PortfolioService).getPublications();
}
