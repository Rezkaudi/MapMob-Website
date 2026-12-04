import { renderComponent } from '../../shared/testing/render-component';
import { LegalBrandLogo } from './legal-brand-logo';

describe('LegalBrandLogo', () => {
  it('links to the home page with a name for screen readers', async () => {
    const { element } = await renderComponent(LegalBrandLogo, { size: 'large' });

    const link = element.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/');
    expect(link?.getAttribute('aria-label')).toBe('MapMob - الصفحة الرئيسية');
  });

  it('draws the smaller mark in the footer', async () => {
    const { element } = await renderComponent(LegalBrandLogo, { size: 'small' });

    expect(element.querySelector('img')?.getAttribute('width')).toBe('32');
  });
});
