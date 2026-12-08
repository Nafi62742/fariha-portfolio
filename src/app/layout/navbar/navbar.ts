import { ChangeDetectionStrategy, Component, HostListener, Signal, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { SectionId } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { ScrollService } from '@core/services/scroll.service';
import { ThemeService } from '@core/services/theme.service';
import { TranslateService } from '@core/services/translate.service';
import { Profile } from '@shared/models/portfolio.models';
import { PadPipe } from '@shared/pipes/pad.pipe';

/** A navigation entry pointing at a home-page section. */
interface NavLink {
  key: string;
  id:  SectionId;
}

/**
 * Fixed top navigation with active-section highlighting, theme toggle,
 * résumé download and a mobile menu.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PadPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  public readonly scroll = inject(ScrollService);
  public readonly theme = inject(ThemeService);
  public readonly t = inject(TranslateService);
  private readonly router = inject(Router);

  /** Profile data for the logo and résumé link. */
  public readonly profile: Profile = inject(PortfolioService).getProfile();

  /** Whether the mobile menu is open. */
  public readonly menuOpen = signal<boolean>(false);

  /** Section links, in page order. */
  public readonly links: Array<NavLink> = [
    { key: 'nav.about',        id: 'about' },
    { key: 'nav.experience',   id: 'experience' },
    { key: 'nav.projects',     id: 'projects' },
    { key: 'nav.skills',       id: 'skills' },
    { key: 'nav.publications', id: 'publications' },
    { key: 'nav.education',    id: 'education' },
    { key: 'nav.contact',      id: 'contact' }
  ];

  /** Current URL, updated after every navigation. */
  private readonly url: Signal<string> = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  /** True when on the home page. */
  public readonly onHome: Signal<boolean> = computed<boolean>(() => {
    const url: string = this.url();
    return url === '/' || url.startsWith('/#');
  });

  /**
   * @param id - Section id
   * @returns True when the section is the one currently in view.
   */
  public isActive(id: SectionId): boolean {
    return this.onHome() && this.scroll.activeSection() === id;
  }

  /**
   * Scrolls to a section, navigating home first when on a detail page.
   *
   * @param id - Section id to show
   */
  public go(id: SectionId): void {
    this.menuOpen.set(false);
    if (this.onHome()) {
      this.scroll.scrollTo(id);
      return;
    }
    this.router.navigate(['/']).then(() => setTimeout(() => this.scroll.scrollTo(id), 120));
  }

  /**
   * Opens or closes the mobile menu.
   */
  public toggleMenu(): void {
    this.menuOpen.update((open: boolean) => !open);
  }

  /**
   * Closes the mobile menu on Escape.
   */
  @HostListener('document:keydown.escape')
  public onEscape(): void {
    this.menuOpen.set(false);
  }
}
