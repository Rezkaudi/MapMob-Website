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

  function enterCode(element: HTMLElement): void {
    const input = element.querySelector<HTMLInputElement>('#delete-code');
    if (input) {
      input.value = '123456';
      input.dispatchEvent(new Event('input'));
    }
    findButton(element, 'تأكيد حذف الحساب').click();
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

  it('asks for the emailed code after the details are sent', async () => {
    const { fixture, element } = await renderPage();

    fillAndSubmit(element);
    await fixture.whenStable();

    expect(repository.sentRequests.length).toBe(1);
    expect(repository.confirmations).toEqual([]);
    expect(element.textContent).toContain('samer@example.com');
    expect(element.querySelector('#delete-code')).not.toBeNull();
  });

  it('says that the account is deleted after the code is accepted', async () => {
    const { fixture, element } = await renderPage();
    fillAndSubmit(element);
    await fixture.whenStable();

    enterCode(element);
    await fixture.whenStable();

    expect(repository.confirmations.length).toBe(1);
    expect(element.querySelector('[role="status"]')?.textContent).toContain('تم حذف حسابك');
    expect(element.querySelector('form')).toBeNull();
  });

  it('keeps the typed details when the person goes back to edit them', async () => {
    const { fixture, element } = await renderPage();
    fillAndSubmit(element);
    await fixture.whenStable();

    findButton(element, 'تعديل البيانات').click();
    await fixture.whenStable();

    expect(element.querySelector('#delete-code')).toBeNull();
    expect(element.querySelector<HTMLInputElement>('#delete-email')?.value).toBe(
      'samer@example.com',
    );
  });
});
