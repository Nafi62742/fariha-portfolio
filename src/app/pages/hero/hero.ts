import { Component, inject } from '@angular/core';

import { TranslateService } from '@services/translate.service';

/**
 * Hero section component displaying name, animated roles, tagline, and personal detail highlights.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  /**
   * @param t - Translation service for i18n labels
   */
  public readonly t = inject(TranslateService);
}
