import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LegalFooter } from '../legal-footer/legal-footer';
import { LegalHeader } from '../legal-header/legal-header';
import { LegalNavLink } from '../legal-nav-link';
import { SkipLink } from '../skip-link/skip-link';

/** The shell of the privacy policy and delete account pages. */
@Component({
  selector: 'app-legal-layout',
  imports: [RouterOutlet, SkipLink, LegalHeader, LegalFooter],
  templateUrl: './legal-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-h-dvh flex-col bg-page' },
})
export class LegalLayout {
  /** Set from the route's data. */
  readonly footerLinks = input.required<readonly LegalNavLink[]>();
}
