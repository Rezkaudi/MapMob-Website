/** The body the server expects to confirm a deletion. */
export interface LiveDeletionConfirmation {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly otp: string;
  readonly confirmation: true;
}
