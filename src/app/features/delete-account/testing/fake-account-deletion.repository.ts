import { Observable, Subject, of, throwError } from 'rxjs';
import { AccountDeletionRepository } from '../data/account-deletion.repository';
import { AccountDeletionRequest } from '../models/account-deletion-request';

export class FakeAccountDeletionRepository extends AccountDeletionRepository {
  readonly sentRequests: AccountDeletionRequest[] = [];
  errorMessage: string | null = null;
  /** Set to keep the request open, to test what happens while it runs. */
  pendingResponse: Subject<void> | null = null;

  requestDeletion(request: AccountDeletionRequest): Observable<void> {
    this.sentRequests.push(request);
    if (this.pendingResponse) {
      return this.pendingResponse;
    }
    return this.errorMessage ? throwError(() => new Error(this.errorMessage ?? '')) : of(undefined);
  }
}
