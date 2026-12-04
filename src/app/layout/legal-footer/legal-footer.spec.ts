import { renderComponent } from '../../shared/testing/render-component';
import { LEGAL_FOOTER_LINKS_WITH_ACCOUNT_DELETION } from '../legal-nav-links';
import { LegalFooter } from './legal-footer';

describe('LegalFooter', () => {
  it('shows the links it is given', async () => {
    const { element } = await renderComponent(LegalFooter, {
      links: LEGAL_FOOTER_LINKS_WITH_ACCOUNT_DELETION,
    });

    const deleteLink = [...element.querySelectorAll('a')].find(
      (link) => link.textContent?.trim() === 'حذف الحساب',
    );
    expect(deleteLink?.getAttribute('href')).toBe('/delete-account');
  });

  it('shows the copyright for this year and the country', async () => {
    const { element } = await renderComponent(LegalFooter, { links: [] });

    expect(element.textContent).toContain(
      `© ${new Date().getFullYear()} MapMob. جميع الحقوق محفوظة.`,
    );
    expect(element.textContent).toContain('سوريا');
  });
});
