import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { COUNTRY_DIAL_CODES } from '../../data/country-dial-codes';
import { DELETION_REASONS } from '../../data/deletion-reasons';
import { AccountDeletionStore } from '../../state/account-deletion.store';
import { AccountDeletionForm } from '../../ui/account-deletion-form/account-deletion-form';
import { DeleteAccountHeader } from '../../ui/delete-account-header/delete-account-header';
import { DeletionCodeForm } from '../../ui/deletion-code-form/deletion-code-form';
import { DeletionSteps } from '../../ui/deletion-steps/deletion-steps';
import { PrivacyPolicyLinkCard } from '../../ui/privacy-policy-link-card/privacy-policy-link-card';

@Component({
  selector: 'app-delete-account-page',
  imports: [
    DeleteAccountHeader,
    AccountDeletionForm,
    DeletionCodeForm,
    DeletionSteps,
    PrivacyPolicyLinkCard,
  ],
  templateUrl: './delete-account-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AccountDeletionStore],
})
export class DeleteAccountPage {
  protected readonly store = inject(AccountDeletionStore);
  protected readonly reasons = DELETION_REASONS;
  protected readonly dialCodes = COUNTRY_DIAL_CODES;
}
