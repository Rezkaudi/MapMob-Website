export interface AccountDeletionRequest {
  readonly fullName: string;
  readonly email: string;
  /** The full number with its country code, for example +963945678899. */
  readonly phoneNumber: string;
  /** Null when the person gives no reason. */
  readonly reason: string | null;
}
