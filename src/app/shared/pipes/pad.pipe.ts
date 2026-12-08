import { Pipe, PipeTransform } from '@angular/core';

/**
 * Zero-pads a number to two digits for list numbering.
 *
 * @example
 * {{ i + 1 | pad }}  <!-- 3 → "03", 12 → "12" -->
 */
@Pipe({ name: 'pad', standalone: true })
export class PadPipe implements PipeTransform {
  /**
   * @param value - Number to format
   * @returns The number as a string of at least two digits
   */
  public transform(value: number): string {
    return String(value).padStart(2, '0');
  }
}
