import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ScrollService } from '@core/services/scroll.service';
import { ThemeService } from '@core/services/theme.service';
import { FooterComponent } from '@layout/footer/footer';
import { NavbarComponent } from '@layout/navbar/navbar';

/**
 * Application shell: navbar, routed page and footer.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styles: [`
    .skip-link {
      position: fixed; top: 0.75rem; left: 0.75rem; z-index: 2000;
      padding: 0.6rem 1rem; border-radius: 9999px;
      background: var(--accent); color: var(--accent-ink); font-weight: 600;
      transform: translateY(-200%); transition: transform 200ms ease;
    }
    .skip-link:focus { transform: none; }
  `]
})
export class AppComponent implements OnInit {
  private readonly themeService = inject(ThemeService);
  private readonly scrollService = inject(ScrollService);

  /**
   * Initialises theme and scroll tracking.
   */
  public ngOnInit(): void {
    this.themeService.init();
    this.scrollService.init();
  }
}
