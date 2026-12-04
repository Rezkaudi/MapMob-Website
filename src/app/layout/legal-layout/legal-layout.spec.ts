import { renderComponent } from '../../shared/testing/render-component';
import { LegalLayout } from './legal-layout';

describe('LegalLayout', () => {
  it('wraps the page in a header, a main region and a footer', async () => {
    const { element } = await renderComponent(LegalLayout, { footerLinks: [] });

    expect(element.querySelector('header')).not.toBeNull();
    expect(element.querySelector('main#main-content router-outlet')).not.toBeNull();
    expect(element.querySelector('footer')).not.toBeNull();
  });

  it('lets keyboard users skip to the content', async () => {
    const { element } = await renderComponent(LegalLayout, { footerLinks: [] });

    expect(element.querySelector('a[href="#main-content"]')?.textContent?.trim()).toBe(
      'تخطَّ إلى المحتوى',
    );
  });
});
