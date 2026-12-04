import { renderComponent } from '../../testing/render-component';
import { LegalPageBadge } from './legal-page-badge';

describe('LegalPageBadge', () => {
  it('shows its label in left-to-right text', async () => {
    const { element } = await renderComponent(LegalPageBadge, {
      label: 'Privacy Policy',
      iconUrl: '/icons/privacy/badge-shield.svg',
      tone: 'info',
    });

    const label = [...element.querySelectorAll('span')]
      .filter((span) => span.textContent?.trim() === 'Privacy Policy')
      .at(-1);
    expect(label?.getAttribute('dir')).toBe('ltr');
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('');
  });
});
