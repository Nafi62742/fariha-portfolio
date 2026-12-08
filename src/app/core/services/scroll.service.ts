import { Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { fromEvent } from 'rxjs';
import { filter, throttleTime } from 'rxjs/operators';

import { AppRoutes, SECTION_IDS, SectionId } from '@core/constants/app-routes';
import { initRevealObserver } from '@core/utils/reveal.util';

/**
 * Tracks the active home-page section, exposes smooth-scroll helpers and
 * re-arms scroll-reveal animations after every navigation.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  /** Currently visible section id. */
  public readonly activeSection = signal<SectionId>('hero');

  /** True once the page has scrolled past the top 24px. */
  public readonly isScrolled = signal<boolean>(false);

  /**
   * True while the reader is scrolling down past the first screen; the navbar
   * slides away then and returns on any upward scroll.
   */
  public readonly navHidden = signal<boolean>(false);

  private lastY: number = 0;

  private readonly router = inject(Router);
  private previousUrl: string | null = null;

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => this.onNavigationEnd(event.urlAfterRedirects || event.url));
  }

  /**
   * Attaches a throttled scroll listener that updates `isScrolled` and `activeSection`.
   */
  public init(): void {
    fromEvent(window, 'scroll', { passive: true })
      .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
      .subscribe(() => {
        const y: number = window.scrollY;
        this.isScrolled.set(y > 24);
        this.updateDirection(y);
        this.updateActive();
      });
  }

  /**
   * Scrolls to the element with the given id.
   *
   * @param id - Element id to scroll to
   * @param behavior - 'smooth' (default) or 'auto'
   */
  public scrollTo(id: string, behavior: ScrollBehavior = 'smooth'): void {
    document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
  }

  /**
   * Restores the list position when returning from a detail page and re-arms reveal animations.
   *
   * @param url - The URL that was just navigated to
   */
  private onNavigationEnd(url: string): void {
    const cameFrom: string | null = this.previousUrl;
    this.previousUrl = url;

    if (url === '/' && cameFrom) {
      const target: SectionId | null =
        cameFrom.startsWith(`/${AppRoutes.PROJECT}/`) ? 'projects'
          : cameFrom.startsWith(`/${AppRoutes.PUBLICATION}/`) ? 'publications'
            : null;
      if (target) {
        setTimeout(() => this.scrollTo(target, 'auto'), 50);
      }
    }

    setTimeout(() => initRevealObserver(), 100);
  }

  /**
   * Hides the navbar while scrolling down (beyond the first screen) and shows it on the way up.
   * Movements under 8px are ignored so trackpad jitter doesn't flicker the bar.
   *
   * @param y - Current vertical scroll offset
   */
  private updateDirection(y: number): void {
    const delta: number = y - this.lastY;
    if (Math.abs(delta) < 8) {
      return;
    }
    this.navHidden.set(delta > 0 && y > window.innerHeight * 0.6);
    this.lastY = y;
  }

  /**
   * Updates `activeSection` from the current scroll position.
   */
  private updateActive(): void {
    const probe: number = window.scrollY + window.innerHeight * 0.3;
    for (let i: number = SECTION_IDS.length - 1; i >= 0; i--) {
      const el: HTMLElement | null = document.getElementById(SECTION_IDS[i]);
      if (el && el.offsetTop <= probe) {
        this.activeSection.set(SECTION_IDS[i]);
        return;
      }
    }
  }
}
