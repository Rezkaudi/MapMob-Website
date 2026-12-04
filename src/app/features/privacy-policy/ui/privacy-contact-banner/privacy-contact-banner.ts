import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-privacy-contact-banner',
  templateUrl: './privacy-contact-banner.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PrivacyContactBanner {
  readonly email = input.required<string>();

  protected readonly mailtoUrl = computed(() => `mailto:${this.email()}`);
}
