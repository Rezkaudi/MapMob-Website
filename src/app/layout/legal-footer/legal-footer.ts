import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LegalBrandLogo } from '../legal-brand-logo/legal-brand-logo';
import { LegalNavLink } from '../legal-nav-link';

const COUNTRY = 'سوريا';

@Component({
  selector: 'app-legal-footer',
  imports: [RouterLink, RouterLinkActive, LegalBrandLogo],
  templateUrl: './legal-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalFooter {
  readonly links = input.required<readonly LegalNavLink[]>();

  /** Pages are prerendered, so this is the year of the last build. */
  protected readonly copyrightYear = new Date().getFullYear();
  protected readonly country = COUNTRY;
}
