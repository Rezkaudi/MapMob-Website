import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountDeletionRequest } from '../../models/account-deletion-request';
import { CountryDialCode } from '../../models/country-dial-code';
import { DeletionReason } from '../../models/deletion-reason';
import { toAccountDeletionRequest } from '../../state/to-account-deletion-request';
import {
  ACCOUNT_DELETION_FIELD_ERRORS,
  AccountDeletionCheckedField,
} from './account-deletion-field-errors';

const DEFAULT_DIAL_CODE = '+963';
/** Digits, with optional spaces or dashes, as people usually type a phone number. */
const PHONE_NUMBER_PATTERN = /^[0-9\s-]{6,20}$/;

@Component({
  selector: 'app-account-deletion-form',
  imports: [ReactiveFormsModule],
  templateUrl: './account-deletion-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class AccountDeletionForm {
  readonly reasons = input.required<readonly DeletionReason[]>();
  readonly dialCodes = input.required<readonly CountryDialCode[]>();
  readonly isSubmitting = input.required<boolean>();
  readonly errorMessage = input.required<string | null>();
  readonly submitted = output<AccountDeletionRequest>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    dialCode: [DEFAULT_DIAL_CODE, Validators.required],
    phoneNumber: ['', [Validators.required, Validators.pattern(PHONE_NUMBER_PATTERN)]],
    reasonId: [''],
    isOwnerConfirmed: [false, Validators.requiredTrue],
  });

  protected submit(): void {
    if (this.isSubmitting()) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(toAccountDeletionRequest(this.form.getRawValue(), this.reasons()));
  }

  /** The message to show under a field, or null while it is fine or untouched. */
  protected errorFor(field: AccountDeletionCheckedField): string | null {
    const control = this.form.controls[field];
    if (!control.touched || control.valid) {
      return null;
    }
    const messages: Record<string, string> = ACCOUNT_DELETION_FIELD_ERRORS[field];
    const failedValidator = Object.keys(control.errors ?? {}).find((name) => name in messages);
    return messages[failedValidator ?? 'required'] ?? null;
  }
}
