import { Observable } from 'rxjs';
import { AccountDeletionRequest } from '../models/account-deletion-request';

export abstract class AccountDeletionRepository {
  abstract requestDeletion(request: AccountDeletionRequest): Observable<void>;
}
