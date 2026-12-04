import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { findButton } from '../../../../shared/testing/render-component';
import { AccountDeletionRepository } from '../../data/account-deletion.repository';
import { FakeAccountDeletionRepository } from '../../testing/fake-account-deletion.repository';
import { DeleteAccountPage } from './delete-account-page';

describe('DeleteAccountPage', () => {
  let repository: FakeAccountDeletionRepository;

  async function renderPage() {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AccountDeletionRepository, useValue: repository }],
    });
    const fixture = TestBed.createComponent(DeleteAccountPage);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  function fillAndSubmit(element: HTMLElement): void {
    const values: Record<string, string> = {
      'delete-full-name': 'سامر أحمد',
      'delete-email': 'samer@example.com',
      'delete-phone': '0945678899',
    };
    for (const [id, value] of Object.entries(values)) {
      const input = element.querySelector<HTMLInputElement>(`#${id}`);
      if (input) {
        input.value = value;
        input.dispatchEvent(new Event('input'));
      }
    }
    element.querySelector<HTMLInputElement>('#delete-confirm')?.click();
    findButton(element, 'تقديم طلب حذف الحساب').click();
  }

  beforeEach(() => {
    repository = new FakeAccountDeletionRepository();
  });

  it('shows the form, the next steps and the privacy link', async () => {
    const { element } = await renderPage();

    expect(element.querySelector('form')).not.toBeNull();
    expect(element.textContent).toContain('ماذا يحدث بعد تقديم طلب الحذف؟');
    expect(element.querySelector('a[href="/privacy-policy"]')).not.toBeNull();
  });

  it('confirms that the request was received', async () => {
    const { fixture, element } = await renderPage();

    fillAndSubmit(element);
    await fixture.whenStable();

    expect(repository.sentRequests.length).toBe(1);
    expect(element.querySelector('[role="status"]')?.textContent).toContain(
      'تم استلام طلب حذف حسابك',
    );
    expect(element.querySelector('form')).toBeNull();
  });
});
