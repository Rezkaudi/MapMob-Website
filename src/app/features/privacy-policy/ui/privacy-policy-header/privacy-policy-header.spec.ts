import { renderComponent } from '../../../../shared/testing/render-component';
import { PrivacyPolicyHeader } from './privacy-policy-header';

describe('PrivacyPolicyHeader', () => {
  it('names the page in its only main heading', async () => {
    const { element } = await renderComponent(PrivacyPolicyHeader, { lastUpdated: '1 / 1 / 2027' });

    const headings = element.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent?.trim()).toBe('سياسة الخصوصية');
  });

  it('shows when the policy was last updated', async () => {
    const { element } = await renderComponent(PrivacyPolicyHeader, { lastUpdated: '1 / 1 / 2027' });

    expect(element.textContent).toContain('آخر تحديث: 1 / 1 / 2027');
  });
});
