import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { buildDeletionRequest } from '../testing/account-deletion.builders';
import { AccountDeletionHttpRepository } from './account-deletion-http.repository';

describe('AccountDeletionHttpRepository', () => {
  let repository: AccountDeletionHttpRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AccountDeletionHttpRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://api.test' },
      ],
    });
    repository = TestBed.inject(AccountDeletionHttpRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('posts the request in the shape the server expects', async () => {
    const done = firstValueFrom(
      repository.requestDeletion(buildDeletionRequest({ reason: 'لدي حساب آخر' })),
    );

    const call = http.expectOne('https://api.test/api/account-deletion-requests');
    expect(call.request.method).toBe('POST');
    expect(call.request.body).toEqual({
      full_name: 'سامر أحمد',
      email: 'samer@example.com',
      phone: '+963945678899',
      reason: 'لدي حساب آخر',
    });
    call.flush({ message: 'ok', data: null });

    await expect(done).resolves.toBeUndefined();
  });
});
