import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { AccountDeletionRequest } from '../models/account-deletion-request';
import { AccountDeletionRepository } from './account-deletion.repository';
import { LiveDeletionCodeRequest } from './live-deletion-code-request';
import { LiveDeletionConfirmation } from './live-deletion-confirmation';

const DELETE_ACCOUNT_PATH = '/api/delete-account';

// The server has no field for the deletion reason yet, so it is not sent.
@Injectable()
export class AccountDeletionHttpRepository implements AccountDeletionRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly deleteAccountUrl = `${inject(API_BASE_URL)}${DELETE_ACCOUNT_PATH}`;

  requestCode(request: AccountDeletionRequest): Observable<void> {
    const body: LiveDeletionCodeRequest = { ...toLiveAccount(request), channel: 'email' };
    return this.post('request', body);
  }

  confirmDeletion(request: AccountDeletionRequest, code: string): Observable<void> {
    const body: LiveDeletionConfirmation = {
      ...toLiveAccount(request),
      otp: code,
      confirmation: true,
    };
    return this.post('confirm', body);
  }

  private post(action: string, body: object): Observable<void> {
    return this.httpClient
      .post<unknown>(`${this.deleteAccountUrl}/${action}`, body)
      .pipe(map(() => undefined));
  }
}

function toLiveAccount(request: AccountDeletionRequest) {
  return { name: request.fullName, email: request.email, phone: request.phoneNumber };
}
