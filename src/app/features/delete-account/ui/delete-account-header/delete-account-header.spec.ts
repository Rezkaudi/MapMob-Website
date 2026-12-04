import { renderComponent } from '../../../../shared/testing/render-component';
import { DeleteAccountHeader } from './delete-account-header';

describe('DeleteAccountHeader', () => {
  it('names the page in its only main heading', async () => {
    const { element } = await renderComponent(DeleteAccountHeader);

    const headings = element.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent?.trim()).toBe('حذف الحساب');
  });

  it('warns that deleting the account is final', async () => {
    const { element } = await renderComponent(DeleteAccountHeader);

    expect(element.querySelector('[role="note"]')?.textContent).toContain('حذف الحساب إجراء نهائي');
  });
});
