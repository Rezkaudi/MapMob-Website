import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type LegalBrandLogoSize = 'large' | 'small';

const MARK_SIZES: Record<LegalBrandLogoSize, number> = { large: 36, small: 32 };

@Component({
  selector: 'app-legal-brand-logo',
  imports: [RouterLink],
  templateUrl: './legal-brand-logo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex' },
})
export class LegalBrandLogo {
  readonly size = input.required<LegalBrandLogoSize>();

  protected readonly markSize = computed(() => MARK_SIZES[this.size()]);
  protected readonly isLarge = computed(() => this.size() === 'large');
}
