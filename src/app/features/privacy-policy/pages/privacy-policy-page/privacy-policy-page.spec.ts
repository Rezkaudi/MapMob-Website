import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PrivacyPolicyRepository } from '../../data/privacy-policy.repository';
import { FakePrivacyPolicyRepository } from '../../testing/fake-privacy-policy.repository';
import { PrivacyPolicyPage } from './privacy-policy-page';

describe('PrivacyPolicyPage', () => {
  let repository: FakePrivacyPolicyRepository;

  async function renderPage(): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: PrivacyPolicyRepository, useValue: repository }],
    });
    const fixture = TestBed.createComponent(PrivacyPolicyPage);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  beforeEach(() => {
    repository = new FakePrivacyPolicyRepository();
  });

  it('shows the header, the table of contents and every section', async () => {
    const element = await renderPage();

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('nav[aria-label="محتويات السياسة"]')).not.toBeNull();
    expect(element.querySelectorAll('article').length).toBe(repository.policy.sections.length);
  });

  it('marks the first section in the table of contents at the start', async () => {
    const element = await renderPage();

    expect(element.querySelector('[aria-current="location"]')?.textContent?.trim()).toBe('مقدمة');
  });

  it('says so when the policy cannot be loaded', async () => {
    repository.shouldFail = true;

    const element = await renderPage();

    expect(element.querySelector('[role="alert"]')?.textContent).toContain(
      'تعذر تحميل سياسة الخصوصية',
    );
  });
});
