import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CONTACT_DETAILS } from '../../../../core/config/contact-details';
import { SectionSpy } from '../../../../shared/ui/section-spy/section-spy';
import { PrivacyPolicyStore } from '../../state/privacy-policy.store';
import { PolicySectionCard } from '../../ui/policy-section-card/policy-section-card';
import { PolicyTableOfContents } from '../../ui/policy-table-of-contents/policy-table-of-contents';
import { PrivacyContactBanner } from '../../ui/privacy-contact-banner/privacy-contact-banner';
import { PrivacyPolicyHeader } from '../../ui/privacy-policy-header/privacy-policy-header';

@Component({
  selector: 'app-privacy-policy-page',
  imports: [
    SectionSpy,
    PrivacyPolicyHeader,
    PolicyTableOfContents,
    PolicySectionCard,
    PrivacyContactBanner,
  ],
  templateUrl: './privacy-policy-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [PrivacyPolicyStore],
})
export class PrivacyPolicyPage {
  protected readonly store = inject(PrivacyPolicyStore);
  protected readonly contactEmail = inject(CONTACT_DETAILS).email;
}
