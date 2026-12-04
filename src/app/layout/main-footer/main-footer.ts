import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_DETAILS } from '../../core/config/contact-details';
import { SITE_LINKS } from '../../core/config/site-links';
import { BrandLogo } from '../../shared/ui/brand-logo/brand-logo';
import { FOOTER_LINK_GROUPS, PAGES_NOT_BUILT_YET } from './footer-link-groups';

@Component({
  selector: 'app-main-footer',
  imports: [RouterLink, BrandLogo],
  templateUrl: './main-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainFooter {
  protected readonly contact = inject(CONTACT_DETAILS);
  protected readonly socialLinks = inject(SITE_LINKS).socialLinks;
  protected readonly linkGroups = FOOTER_LINK_GROUPS;
  protected readonly pagesNotBuiltYet = PAGES_NOT_BUILT_YET;
}
