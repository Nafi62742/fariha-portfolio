import { Injectable, signal } from '@angular/core';

import { EN, TranslationSchema } from '@i18n/en';

/** Registered UI languages. Add a code here and its labels to `TRANSLATIONS`. */
export type Lang = 'en';

/** Labels per language; every language must satisfy the English schema. */
const TRANSLATIONS: Record<Lang, TranslationSchema> = { en: EN };

/** Values substituted into `{placeholder}` tokens. */
export type TranslateParams = Record<string, string | number>;

/**
 * Resolves UI labels from `@i18n/*` by dot-notation key.
 *
 * Lookups read the `lang` signal, so templates (including OnPush ones)
 * re-render automatically if the language ever changes.
 */
@Injectable({ providedIn: 'root' })
export class TranslateService {
  private readonly _lang = signal<Lang>('en');

  /** Active language code as a read-only signal. */
  public readonly lang = this._lang.asReadonly();

  /**
   * Resolves a key to its label and fills any `{placeholder}` tokens.
   * Returns the key itself when it is missing, so gaps are visible on screen.
   *
   * @param key - Dot-notation key, e.g. 'nav.about'
   * @param params - Optional placeholder values, e.g. `{ name: 'Fariha' }`
   * @returns The translated string
   */
  public t(key: string, params?: TranslateParams): string {
    let node: unknown = TRANSLATIONS[this._lang()];
    for (const part of key.split('.')) {
      node = typeof node === 'object' && node !== null ? (node as Record<string, unknown>)[part] : undefined;
      if (node === undefined) {
        return key;
      }
    }
    if (typeof node !== 'string') {
      return key;
    }
    return params
      ? node.replace(/\{(\w+)\}/g, (token: string, name: string) => (name in params ? String(params[name]) : token))
      : node;
  }

  /**
   * Switches the UI language.
   *
   * @param lang - A registered language code
   */
  public use(lang: Lang): void {
    this._lang.set(lang);
    document.documentElement.lang = lang;
  }
}
