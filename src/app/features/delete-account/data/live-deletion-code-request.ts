/** The body the server expects before it sends a code. */
export interface LiveDeletionCodeRequest {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly channel: 'email';
}
