import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LegalPageBadge } from '../../../../shared/ui/legal-page-badge/legal-page-badge';

@Component({
  selector: 'app-delete-account-header',
  imports: [LegalPageBadge],
  templateUrl: './delete-account-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class DeleteAccountHeader {}
