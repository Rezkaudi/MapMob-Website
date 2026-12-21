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

  it('starts by asking for the account details', () => {
    const store = createStore();

    expect(store.step()).toBe('details');
    expect(store.isSubmitting()).toBe(false);
  });

  it('asks for the code once the server has sent it', () => {
    const store = createStore();

    store.requestCode(buildDeletionRequest());

    expect(repository.sentRequests).toEqual([buildDeletionRequest()]);
    expect(store.step()).toBe('code');
    expect(store.email()).toBe('samer@example.com');
  });

  it('stays on the details with the server message when no code was sent', () => {
    repository.errorMessage = 'البريد غير مسجل';
    const store = createStore();

    store.requestCode(buildDeletionRequest());

    expect(store.step()).toBe('details');
    expect(store.errorMessage()).toBe('البريد غير مسجل');
  });

  it('ignores a second submit while the first is still running', () => {
    repository.pendingResponse = new Subject<void>();
    const store = createStore();

    store.requestCode(buildDeletionRequest());
    store.requestCode(buildDeletionRequest());

    expect(store.isSubmitting()).toBe(true);
    expect(repository.sentRequests.length).toBe(1);
  });

  it('confirms the deletion with the same details and the code', () => {
    const store = createStore();
    store.requestCode(buildDeletionRequest());

    store.confirmDeletion('123456');

    expect(repository.confirmations).toEqual([{ request: buildDeletionRequest(), code: '123456' }]);
    expect(store.step()).toBe('done');
  });

  it('stays on the code step when the code is wrong', () => {
    const store = createStore();
    store.requestCode(buildDeletionRequest());
    repository.errorMessage = 'رمز التحقق غير صحيح';

    store.confirmDeletion('000000');

    expect(store.step()).toBe('code');
    expect(store.errorMessage()).toBe('رمز التحقق غير صحيح');
  });

  it('never confirms before a code was requested', () => {
    const store = createStore();

    store.confirmDeletion('123456');

    expect(repository.confirmations).toEqual([]);
  });

  it('sends a new code for the same details', () => {
    const store = createStore();
    store.requestCode(buildDeletionRequest());

    store.resendCode();

    expect(repository.sentRequests).toEqual([buildDeletionRequest(), buildDeletionRequest()]);
    expect(store.step()).toBe('code');
  });

  it('goes back to the details and clears the error', () => {
    const store = createStore();
    store.requestCode(buildDeletionRequest());
    repository.errorMessage = 'رمز التحقق غير صحيح';
    store.confirmDeletion('000000');

    store.editDetails();

    expect(store.step()).toBe('details');
    expect(store.errorMessage()).toBeNull();
  });
});
