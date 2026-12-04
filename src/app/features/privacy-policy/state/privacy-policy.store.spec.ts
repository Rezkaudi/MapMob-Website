import { TestBed } from '@angular/core/testing';
import { PrivacyPolicyRepository } from '../data/privacy-policy.repository';
import { FakePrivacyPolicyRepository } from '../testing/fake-privacy-policy.repository';
import { PrivacyPolicyStore } from './privacy-policy.store';

describe('PrivacyPolicyStore', () => {
  let repository: FakePrivacyPolicyRepository;

  function createStore() {
    TestBed.configureTestingModule({
      providers: [PrivacyPolicyStore, { provide: PrivacyPolicyRepository, useValue: repository }],
    });
    return TestBed.inject(PrivacyPolicyStore);
  }

  beforeEach(() => {
    repository = new FakePrivacyPolicyRepository();
  });

  it('loads the policy when it is created', () => {
    const store = createStore();

    expect(store.status()).toBe('success');
    expect(store.sections()).toEqual(repository.policy.sections);
    expect(store.lastUpdated()).toBe(repository.policy.lastUpdated);
  });

  it('marks the load as failed when the policy cannot be read', () => {
    repository.shouldFail = true;

    const store = createStore();

    expect(store.status()).toBe('error');
    expect(store.hasLoadFailed()).toBe(true);
    expect(store.hasSections()).toBe(false);
  });

  it('starts with the first section as the one being read', () => {
    const store = createStore();

    expect(store.activeSectionId()).toBe('introduction');
  });

  it('follows the section the reader scrolls to', () => {
    const store = createStore();

    store.showSection('contact-us');

    expect(store.activeSectionId()).toBe('contact-us');
  });
});
