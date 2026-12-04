import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { AccountDeletionRequest } from '../models/account-deletion-request';
import { AccountDeletionRepository } from './account-deletion.repository';
import { LiveAccountDeletionRequest } from './live-account-deletion-request';

/** Planned endpoint: the backend does not have it yet, so until then every submit shows the error. */
const DELETION_REQUESTS_PATH = '/api/account-deletion-requests';

@Injectable()
export class AccountDeletionHttpRepository implements AccountDeletionRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly requestsUrl = `${inject(API_BASE_URL)}${DELETION_REQUESTS_PATH}`;

  requestDeletion(request: AccountDeletionRequest): Observable<void> {
    return this.httpClient
      .post<unknown>(this.requestsUrl, toLiveRequest(request))
      .pipe(map(() => undefined));
  }
}

function toLiveRequest(request: AccountDeletionRequest): LiveAccountDeletionRequest {
  return {
    full_name: request.fullName,
    email: request.email,
    phone: request.phoneNumber,
    reason: request.reason,
  };
}
