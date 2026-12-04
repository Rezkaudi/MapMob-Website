import { ComponentFixture } from '@angular/core/testing';
import { AccountDeletionRequest } from '../../models/account-deletion-request';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { AccountDeletionForm } from './account-deletion-form';

const SUBMIT = 'تقديم طلب حذف الحساب';

describe('AccountDeletionForm', () => {
  const inputs = {
    reasons: [{ id: 'other-account', label: 'لدي حساب آخر' }],
    dialCodes: [{ countryCode: 'SY', dialCode: '+963' }],
    isSubmitting: false,
    errorMessage: null as string | null,
  };

  async function renderForm(overrides: Partial<typeof inputs> = {}) {
    const rendered = await renderComponent(AccountDeletionForm, { ...inputs, ...overrides });
    const sent: AccountDeletionRequest[] = [];
    rendered.fixture.componentInstance.submitted.subscribe((request) => sent.push(request));
    return { ...rendered, sent };
  }

  function field<T extends HTMLElement>(element: HTMLElement, label: string): T {
    const labelElement = [...element.querySelectorAll('label')].find((candidate) =>
      candidate.textContent?.includes(label),
    );
    const control = element.querySelector<T>(`#${labelElement?.htmlFor}`);
    if (!control) {
      throw new Error(`No field labelled "${label}"`);
    }
    return control;
  }

  function type(control: HTMLInputElement | HTMLSelectElement, value: string): void {
    control.value = value;
    control.dispatchEvent(new Event(control instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  async function submit(fixture: ComponentFixture<AccountDeletionForm>): Promise<void> {
    findButton(fixture.nativeElement, SUBMIT).click();
    await fixture.whenStable();
  }

  function fillRequiredFields(element: HTMLElement): void {
    type(field(element, 'الاسم الكامل'), 'سامر أحمد');
    type(field(element, 'البريد الإلكتروني المسجل'), 'samer@example.com');
    type(field(element, 'رقم الهاتف المسجل'), '0945678899');
  }

  it('gives every field a label', async () => {
    const { element } = await renderForm();

    expect(field(element, 'الاسم الكامل').tagName).toBe('INPUT');
    expect(field(element, 'رمز الدولة').tagName).toBe('SELECT');
    expect(field(element, 'سبب حذف الحساب (اختياري)').tagName).toBe('SELECT');
    expect(field<HTMLInputElement>(element, 'أؤكد أنني صاحب الحساب').type).toBe('checkbox');
  });

  it('shows an error under each missing field and sends nothing', async () => {
    const { fixture, element, sent } = await renderForm();

    await submit(fixture);

    const nameField = field(element, 'الاسم الكامل');
    const error = element.querySelector(`#${nameField.getAttribute('aria-describedby')}`);
    expect(nameField.getAttribute('aria-invalid')).toBe('true');
    expect(error?.textContent?.trim()).toBe('يرجى إدخال اسمك الكامل.');
    expect(sent).toEqual([]);
  });

  it('asks for a valid email address', async () => {
    const { fixture, element } = await renderForm();
    type(field(element, 'البريد الإلكتروني المسجل'), 'samer');

    await submit(fixture);

    expect(element.textContent).toContain('يرجى إدخال بريد إلكتروني صحيح.');
  });

  it('does not send until the owner confirms', async () => {
    const { fixture, element, sent } = await renderForm();
    fillRequiredFields(element);

    await submit(fixture);

    expect(element.textContent).toContain('يرجى تأكيد أنك صاحب الحساب.');
    expect(sent).toEqual([]);
  });

  it('sends the filled request', async () => {
    const { fixture, element, sent } = await renderForm();
    fillRequiredFields(element);
    type(field(element, 'سبب حذف الحساب (اختياري)'), 'other-account');
    field<HTMLInputElement>(element, 'أؤكد أنني صاحب الحساب').click();

    await submit(fixture);

    expect(sent).toEqual([
      {
        fullName: 'سامر أحمد',
        email: 'samer@example.com',
        phoneNumber: '+963945678899',
        reason: 'لدي حساب آخر',
      },
    ]);
  });

  it('disables the button while the request is sent', async () => {
    const { element } = await renderForm({ isSubmitting: true });

    expect(findButton(element, SUBMIT).disabled).toBe(true);
  });

  it('shows the server error', async () => {
    const { element } = await renderForm({ errorMessage: 'البريد غير مسجل' });

    expect(element.querySelector('[role="alert"]')?.textContent?.trim()).toBe('البريد غير مسجل');
  });
});
