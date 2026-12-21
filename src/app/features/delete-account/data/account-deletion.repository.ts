import { Observable } from 'rxjs';
import { AccountDeletionRequest } from '../models/account-deletion-request';

export abstract class AccountDeletionRepository {
  /** Sends a one-time code to the email of the account. */
  abstract requestCode(request: AccountDeletionRequest): Observable<void>;
  abstract confirmDeletion(request: AccountDeletionRequest, code: string): Observable<void>;
}
