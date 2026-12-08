import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs/operators';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { Publication } from '@shared/models/portfolio.models';

/**
 * Detail page for a single publication, resolved from the `:id` slug.
 * Unknown slugs redirect to the home page.
 */
@Component({
  selector: 'app-publication-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './publication-details.html',
  styleUrl: './publication-details.scss'
})
export class PublicationDetailsComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  /** Publication for the current route, or null while redirecting. */
  public readonly publication = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params: ParamMap) => this.resolve(params.get('id')))),
    { initialValue: null }
  );

  /**
   * Finds the publication for a slug, updating the page title or redirecting home.
   *
   * @param slug - Route slug
   * @returns The publication, or null when not found
   */
  private resolve(slug: string | null): Publication | null {
    const publication: Publication | undefined = slug ? this.portfolio.getPublicationBySlug(slug) : undefined;
    if (!publication) {
      this.router.navigate(['/']);
      return null;
    }
    this.title.setTitle(this.t.t('meta.page_title', {
      page: `${publication.kind} · ${publication.year}`,
      name: this.portfolio.getProfile().name
    }));
    return publication;
  }
}
