import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type BrandLogoVariant = 'header' | 'footer';

@Component({
  selector: 'app-brand-logo',
  imports: [RouterLink],
  templateUrl: './brand-logo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogo {
  readonly variant = input.required<BrandLogoVariant>();

  protected readonly isFooter = computed(() => this.variant() === 'footer');
  protected readonly markUrl = computed(() =>
    this.isFooter() ? '/icons/logo-mark-white.svg' : '/icons/logo-mark.svg',
  );
}
