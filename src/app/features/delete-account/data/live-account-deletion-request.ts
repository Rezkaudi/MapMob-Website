/** The body the server expects for a deletion request. */
export interface LiveAccountDeletionRequest {
  readonly full_name: string;
  readonly email: string;
  readonly phone: string;
  readonly reason: string | null;
}
