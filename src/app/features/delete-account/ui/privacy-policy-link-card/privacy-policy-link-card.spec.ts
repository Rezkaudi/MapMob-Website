import { renderComponent } from '../../../../shared/testing/render-component';
import { PrivacyPolicyLinkCard } from './privacy-policy-link-card';

describe('PrivacyPolicyLinkCard', () => {
  it('links to the privacy policy from the text and the button', async () => {
    const { element } = await renderComponent(PrivacyPolicyLinkCard);

    const hrefs = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual(['/privacy-policy', '/privacy-policy']);
  });
});
