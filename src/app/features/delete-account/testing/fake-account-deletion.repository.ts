import { Observable, Subject, of, throwError } from 'rxjs';
import { AccountDeletionRepository } from '../data/account-deletion.repository';
import { AccountDeletionRequest } from '../models/account-deletion-request';

export class FakeAccountDeletionRepository extends AccountDeletionRepository {
  readonly sentRequests: AccountDeletionRequest[] = [];
  readonly confirmations: { request: AccountDeletionRequest; code: string }[] = [];
  errorMessage: string | null = null;
  /** Set to keep the request open, to test what happens while it runs. */
  pendingResponse: Subject<void> | null = null;

  requestCode(request: AccountDeletionRequest): Observable<void> {
    this.sentRequests.push(request);
    return this.respond();
  }

  confirmDeletion(request: AccountDeletionRequest, code: string): Observable<void> {
    this.confirmations.push({ request, code });
    return this.respond();
  }

  private respond(): Observable<void> {
    if (this.pendingResponse) {
      return this.pendingResponse;
    }
    return this.errorMessage ? throwError(() => new Error(this.errorMessage ?? '')) : of(undefined);
  }
}
