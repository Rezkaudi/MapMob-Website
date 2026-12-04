import { renderComponent } from '../../../../shared/testing/render-component';
import { ProviderCtaBanner } from './provider-cta-banner';

describe('ProviderCtaBanner', () => {
  it('invites places to join as service providers', async () => {
    const { element } = await renderComponent(ProviderCtaBanner);

    expect(element.querySelector('h2')?.textContent?.trim()).toBe(
      'عندك محل أو خدمة؟خلي الناس توصلك',
    );
    expect(element.querySelector('a')?.textContent?.trim()).toBe('انضم إلينا كمقدم خدمة');
  });
});
