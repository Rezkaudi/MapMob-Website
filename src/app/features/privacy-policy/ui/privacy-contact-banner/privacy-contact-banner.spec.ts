import { renderComponent } from '../../../../shared/testing/render-component';
import { PrivacyContactBanner } from './privacy-contact-banner';

describe('PrivacyContactBanner', () => {
  it('asks the question in a heading', async () => {
    const { element } = await renderComponent(PrivacyContactBanner, { email: 'a@b.co' });

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('هل لديك استفسار حول خصوصيتك؟');
  });

  it('lets people email the privacy team from the button and the address', async () => {
    const { element } = await renderComponent(PrivacyContactBanner, { email: 'a@b.co' });

    const links = [...element.querySelectorAll('a[href="mailto:a@b.co"]')];
    expect(links.map((link) => link.textContent?.trim())).toEqual(['a@b.co', 'تواصل معنا']);
  });
});
