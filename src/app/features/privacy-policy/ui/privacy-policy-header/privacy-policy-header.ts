import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LegalPageBadge } from '../../../../shared/ui/legal-page-badge/legal-page-badge';

@Component({
  selector: 'app-privacy-policy-header',
  imports: [LegalPageBadge],
  templateUrl: './privacy-policy-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PrivacyPolicyHeader {
  readonly lastUpdated = input.required<string>();
}
