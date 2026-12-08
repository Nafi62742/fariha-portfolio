import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { ContactChannel, LinkItem, Profile } from '@shared/models/portfolio.models';

/** Submission state of the contact form. */
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

/** Response shape from the Web3Forms API. */
interface Web3FormsResponse {
  success: boolean;
}

/**
 * Contact: direct channels plus a form posted to Web3Forms.
 * The Web3Forms access key is read from assets/config/credentials.json.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SectionHeaderComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);

  /** Identity and email. */
  public readonly profile: Profile = this.portfolio.getProfile();

  /** Email / phone / location rows. */
  public readonly channels: Array<ContactChannel> = this.portfolio.getContactChannels();

  /** Social links. */
  public readonly socials: Array<LinkItem> = this.portfolio.getSocialLinks();

  /** Form model. */
  public name: string | null = null;
  public email: string | null = null;
  public message: string | null = null;

  /** Current submission state. */
  public readonly status = signal<FormStatus>('idle');

  /** True briefly after the email address is copied. */
  public readonly copied = signal<boolean>(false);

  /**
   * Copies the email address to the clipboard.
   */
  public copyEmail(): void {
    navigator.clipboard.writeText(this.profile.email)
      .then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
      })
      .catch((err: Error) => console.error('Failed to copy email address:', err));
  }

  /**
   * Sends the form to Web3Forms and reports success or failure.
   *
   * @param form - The template-driven form, reset on success
   */
  public async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid || this.status() === 'sending') {
      return;
    }
    this.status.set('sending');

    try {
      const configRes: Response = await fetch('assets/config/credentials.json');
      if (!configRes.ok) {
        throw new Error('Failed to load credentials configuration.');
      }
      const config: { web3FormsAccessKey: string } = await configRes.json();

      const res: Response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: config.web3FormsAccessKey,
          name: this.name,
          email: this.email,
          message: this.message,
          subject: this.t.t('contact.mail_subject')
        })
      });
      const data: Web3FormsResponse = await res.json();
      if (!data.success) {
        throw new Error('Web3Forms rejected the submission. Check the access key.');
      }

      this.status.set('success');
      form.resetForm();
      setTimeout(() => this.status.set('idle'), 6000);
    } catch (error: unknown) {
      console.error('Contact form error:', error);
      this.status.set('error');
    }
  }
}
