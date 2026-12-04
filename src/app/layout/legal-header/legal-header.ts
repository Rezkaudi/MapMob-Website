import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LegalBrandLogo } from '../legal-brand-logo/legal-brand-logo';
import { LEGAL_HEADER_LINKS } from '../legal-nav-links';

@Component({
  selector: 'app-legal-header',
  imports: [RouterLink, RouterLinkActive, LegalBrandLogo],
  templateUrl: './legal-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalHeader {
  protected readonly links = LEGAL_HEADER_LINKS;
}
