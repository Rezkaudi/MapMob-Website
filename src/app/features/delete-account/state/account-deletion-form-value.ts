/** The raw values of the deletion form, before they are cleaned up. */
export interface AccountDeletionFormValue {
  readonly fullName: string;
  readonly email: string;
  readonly dialCode: string;
  readonly phoneNumber: string;
  /** Empty when no reason is chosen. */
  readonly reasonId: string;
  readonly isOwnerConfirmed: boolean;
}
