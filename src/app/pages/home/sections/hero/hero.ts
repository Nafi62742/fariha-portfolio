import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { ScrollService } from '@core/services/scroll.service';
import { TranslateService } from '@core/services/translate.service';
import { LinkItem, Profile, Stat } from '@shared/models/portfolio.models';

/**
 * Hero: identity, positioning statement, calls to action, portrait and key figures.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  public readonly t = inject(TranslateService);
  public readonly scroll = inject(ScrollService);
  private readonly portfolio = inject(PortfolioService);

  /** Identity and summary. */
  public readonly profile: Profile = this.portfolio.getProfile();

  /** Key figures for the proof strip. */
  public readonly stats: Array<Stat> = this.portfolio.getStats();

  /** Social links. */
  public readonly socials: Array<LinkItem> = this.portfolio.getSocialLinks();
}
