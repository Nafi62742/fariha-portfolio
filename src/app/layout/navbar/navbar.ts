import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  NgZone,
  Signal,
  afterNextRender,
  computed,
  effect,
  inject,
  signal
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { SectionId } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { ScrollService } from '@core/services/scroll.service';
import { ThemeService } from '@core/services/theme.service';
import { TranslateService } from '@core/services/translate.service';
import { LinkItem, Profile } from '@shared/models/portfolio.models';
import { PadPipe } from '@shared/pipes/pad.pipe';

/** A navigation entry pointing at a home-page section. */
interface NavLink {
  key: string;
  id:  SectionId;
}

/** The section currently being read, for the compact indicator on small screens. */
interface CurrentSection {
  index: number;
  key:   string;
}

/** Viewport width at which the desktop links replace the menu button. */
const DESKTOP_MIN_WIDTH: number = 1080;

/**
 * Fixed top navigation: brand, numbered section links with active highlighting,
 * reading-progress line, theme toggle, résumé download and a full-height mobile
 * menu. The bar slides away while scrolling down and returns on scroll up.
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
  private readonly portfolio = inject(PortfolioService);

  /** Profile data for the brand and résumé link. */
  public readonly profile: Profile = this.portfolio.getProfile();

  /** Social links shown at the foot of the mobile menu. */
  public readonly socials: Array<LinkItem> = this.portfolio.getSocialLinks();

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

  /** Section in view (past the hero), shown as "03 · Projects" in the compact bar. */
  public readonly current: Signal<CurrentSection | null> = computed<CurrentSection | null>(() => {
    if (!this.onHome()) {
      return null;
    }
    const index: number = this.links.findIndex((link: NavLink) => link.id === this.scroll.activeSection());
    return index < 0 ? null : { index: index + 1, key: this.links[index].key };
  });

  /** Bar is hidden while scrolling down, never while the menu is open. */
  public readonly hidden: Signal<boolean> = computed<boolean>(() => this.scroll.navHidden() && !this.menuOpen());

  constructor() {
    const host: HTMLElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone: NgZone = inject(NgZone);
    const destroyRef: DestroyRef = inject(DestroyRef);

    // Lock page scrolling behind the open mobile menu.
    effect(() => {
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });

    // Reading progress: written straight to the DOM once per frame, outside
    // Angular, so scrolling never triggers change detection.
    afterNextRender(() => {
      const bar: HTMLElement | null = host.querySelector('.progress');
      if (!bar) {
        return;
      }
      let frame: number = 0;
      const paint = (): void => {
        frame = 0;
        const max: number = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      };
      const schedule = (): void => {
        frame ||= requestAnimationFrame(paint);
      };
      zone.runOutsideAngular(() => {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
      });
      paint();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
      });
    });
  }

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

  /**
   * Closes the mobile menu when the viewport grows to the desktop layout.
   */
  @HostListener('window:resize')
  public onResize(): void {
    if (this.menuOpen() && window.innerWidth >= DESKTOP_MIN_WIDTH) {
      this.menuOpen.set(false);
    }
  }
}
