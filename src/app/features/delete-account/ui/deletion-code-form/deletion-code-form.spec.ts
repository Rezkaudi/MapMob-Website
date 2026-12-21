import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { DeletionCodeForm } from './deletion-code-form';

const CONFIRM = 'تأكيد حذف الحساب';

describe('DeletionCodeForm', () => {
  const inputs = {
    email: 'samer@example.com',
    isSubmitting: false,
    errorMessage: null as string | null,
  };

  async function renderForm(overrides: Partial<typeof inputs> = {}) {
    const rendered = await renderComponent(DeletionCodeForm, { ...inputs, ...overrides });
    const codes: string[] = [];
    rendered.fixture.componentInstance.confirmed.subscribe((code) => codes.push(code));
    return { ...rendered, codes };
  }

  function typeCode(element: HTMLElement, code: string): void {
    const input = element.querySelector<HTMLInputElement>('#delete-code');
    if (!input) {
      throw new Error('No code field');
    }
    input.value = code;
    input.dispatchEvent(new Event('input'));
  }

  it('focuses the code field and brings it into view', async () => {
    const scrolledElements: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolledElements.push(this);
    };

    const { element } = await renderForm();

    expect(document.activeElement?.id).toBe('delete-code');
    expect(scrolledElements).toEqual([element.querySelector('#delete-code')]);
  });

  it('says where the code was sent', async () => {
    const { element } = await renderForm();

    expect(element.textContent).toContain('samer@example.com');
    expect(element.querySelector('label[for="delete-code"]')).not.toBeNull();
  });

  it('sends the typed code without the spaces around it', async () => {
    const { element, codes } = await renderForm();
    typeCode(element, ' 123456 ');

    findButton(element, CONFIRM).click();

    expect(codes).toEqual(['123456']);
  });

  it('shows an error and sends nothing when the code is not six digits', async () => {
    const { fixture, element, codes } = await renderForm();
    typeCode(element, '12ab');

    findButton(element, CONFIRM).click();
    await fixture.whenStable();

    expect(element.querySelector('#delete-code-error')?.textContent).toContain('6 أرقام');
    expect(codes).toEqual([]);
  });

  it('asks for a new code', async () => {
    const { fixture, element } = await renderForm();
    let resendCount = 0;
    fixture.componentInstance.resendRequested.subscribe(() => resendCount++);

    findButton(element, 'إعادة إرسال الرمز').click();

    expect(resendCount).toBe(1);
  });

  it('disables every button while a request is running', async () => {
    const { element } = await renderForm({ isSubmitting: true });

    const buttons = [...element.querySelectorAll('button')];
    expect(buttons.length).toBe(3);
    expect(buttons.every((button) => button.disabled)).toBe(true);
  });

  it('shows the server error', async () => {
    const { element } = await renderForm({ errorMessage: 'رمز التحقق غير صحيح' });

    expect(element.querySelector('[role="alert"]')?.textContent?.trim()).toBe(
      'رمز التحقق غير صحيح',
    );
  });
});
