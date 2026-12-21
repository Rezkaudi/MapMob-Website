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

  it('asks the server to email a code to the account owner', async () => {
    const done = firstValueFrom(repository.requestCode(buildDeletionRequest()));

    const call = http.expectOne('https://api.test/api/delete-account/request');
    expect(call.request.method).toBe('POST');
    expect(call.request.body).toEqual({
      name: 'سامر أحمد',
      email: 'samer@example.com',
      phone: '+963945678899',
      channel: 'email',
    });
    call.flush({ message: 'ok' });

    await expect(done).resolves.toBeUndefined();
  });

  it('confirms the deletion with the code', async () => {
    const done = firstValueFrom(repository.confirmDeletion(buildDeletionRequest(), '123456'));

    const call = http.expectOne('https://api.test/api/delete-account/confirm');
    expect(call.request.method).toBe('POST');
    expect(call.request.body).toEqual({
      name: 'سامر أحمد',
      email: 'samer@example.com',
      phone: '+963945678899',
      otp: '123456',
      confirmation: true,
    });
    call.flush({ message: 'ok' });

    await expect(done).resolves.toBeUndefined();
  });
});
