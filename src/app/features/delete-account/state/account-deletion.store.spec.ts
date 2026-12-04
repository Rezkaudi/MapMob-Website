import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { AccountDeletionRepository } from '../data/account-deletion.repository';
import { buildDeletionRequest } from '../testing/account-deletion.builders';
import { FakeAccountDeletionRepository } from '../testing/fake-account-deletion.repository';
import { AccountDeletionStore } from './account-deletion.store';

describe('AccountDeletionStore', () => {
  let repository: FakeAccountDeletionRepository;

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        AccountDeletionStore,
        { provide: AccountDeletionRepository, useValue: repository },
      ],
    });
    return TestBed.inject(AccountDeletionStore);
  }

  beforeEach(() => {
    repository = new FakeAccountDeletionRepository();
  });

  it('starts with nothing sent', () => {
    const store = createStore();

    expect(store.status()).toBe('idle');
    expect(store.isSubmitting()).toBe(false);
  });

  it('sends the request and reports success', () => {
    const store = createStore();

    store.submitRequest(buildDeletionRequest());

    expect(repository.sentRequests).toEqual([buildDeletionRequest()]);
    expect(store.hasSucceeded()).toBe(true);
  });

  it('keeps the server message when the request fails', () => {
    repository.errorMessage = 'البريد غير مسجل';
    const store = createStore();

    store.submitRequest(buildDeletionRequest());

    expect(store.status()).toBe('error');
    expect(store.errorMessage()).toBe('البريد غير مسجل');
  });

  it('ignores a second submit while the first is still running', () => {
    repository.pendingResponse = new Subject<void>();
    const store = createStore();

    store.submitRequest(buildDeletionRequest());
    store.submitRequest(buildDeletionRequest());

    expect(store.isSubmitting()).toBe(true);
    expect(repository.sentRequests.length).toBe(1);
  });
});
