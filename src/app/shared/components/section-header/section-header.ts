import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Consistent section heading: numbered eyebrow, title and optional subtitle.
 *
 * @example
 * <app-section-header index="03" label="Projects" title="Selected work" subtitle="…" />
 */
@Component({
  selector: 'app-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-header.html',
  styleUrl: './section-header.scss'
})
export class SectionHeaderComponent {
  /** Two-digit section number shown before the label. */
  public readonly index = input.required<string>();

  /** Short eyebrow label. */
  public readonly label = input.required<string>();

  /** Main heading text. */
  public readonly title = input.required<string>();

  /** Optional supporting sentence. */
  public readonly subtitle = input<string | null>(null);
}
