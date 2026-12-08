import { Injectable, computed, signal } from '@angular/core';

/** Supported colour themes. */
export type Theme = 'dark' | 'light';

const STORAGE_KEY: string = 'portfolio-theme';

/**
 * Manages the light/dark theme. Light is the default; a saved choice is
 * applied before first paint by an inline script in index.html. This
 * service mirrors it and persists the user's toggles.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _theme = signal<Theme>('light');

  /** Current theme as a read-only signal. */
  public readonly theme = this._theme.asReadonly();

  /** True when the dark theme is active. */
  public readonly isDark = computed<boolean>(() => this._theme() === 'dark');

  /**
   * Reads the theme already set on <html> into the signal (light when unset).
   */
  public init(): void {
    const attr: string | null = document.documentElement.getAttribute('data-theme');
    this.apply(attr === 'dark' ? 'dark' : 'light');
  }

  /**
   * Switches between light and dark and persists the choice.
   */
  public toggle(): void {
    const next: Theme = this.isDark() ? 'light' : 'dark';
    this.apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable (private mode); the theme still applies for this visit.
    }
  }

  /**
   * Applies a theme to the document.
   *
   * @param theme - Theme to apply
   */
  private apply(theme: Theme): void {
    this._theme.set(theme);
    document.documentElement.setAttribute('data-theme', theme);
  }
}
