import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { ScrollService } from '@core/services/scroll.service';
import { TranslateService } from '@core/services/translate.service';
import { LinkItem, Profile } from '@shared/models/portfolio.models';

/**
 * Site footer: identity, social links and back-to-top.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  public readonly t = inject(TranslateService);
  public readonly scroll = inject(ScrollService);
  private readonly portfolio = inject(PortfolioService);

  /** Current year for the copyright line. */
  public readonly year: number = new Date().getFullYear();

  /** Identity shown in the footer. */
  public readonly profile: Profile = this.portfolio.getProfile();

  /** Social links. */
  public readonly socials: Array<LinkItem> = this.portfolio.getSocialLinks();

  /**
   * Scrolls smoothly back to the top of the page.
   */
  public toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
