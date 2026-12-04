import { AccountDeletionRequest } from '../models/account-deletion-request';
import { DeletionReason } from '../models/deletion-reason';
import { AccountDeletionFormValue } from './account-deletion-form-value';

const NOT_A_DIGIT = /\D/g;
const LOCAL_TRUNK_PREFIX = /^0+/;

/** Cleans the form values into the request the server receives. */
export function toAccountDeletionRequest(
  formValue: AccountDeletionFormValue,
  reasons: readonly DeletionReason[],
): AccountDeletionRequest {
  const localNumber = formValue.phoneNumber
    .replace(NOT_A_DIGIT, '')
    .replace(LOCAL_TRUNK_PREFIX, '');
  return {
    fullName: formValue.fullName.trim(),
    email: formValue.email.trim(),
    phoneNumber: `${formValue.dialCode}${localNumber}`,
    reason: reasons.find((reason) => reason.id === formValue.reasonId)?.label ?? null,
  };
}
