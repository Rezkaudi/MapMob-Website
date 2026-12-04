import { renderComponent } from '../../../../shared/testing/render-component';
import { StatsBand } from './stats-band';

describe('StatsBand', () => {
  it('shows each number with its label', async () => {
    const { element } = await renderComponent(StatsBand, {
      stats: [{ value: '+1400', label: 'مكان مسجّل' }],
    });

    expect(element.querySelector('dd')?.textContent?.trim()).toBe('+1400');
    expect(element.querySelector('dt')?.textContent?.trim()).toBe('مكان مسجّل');
  });
});
