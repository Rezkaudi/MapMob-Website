import { renderComponent } from '../../../../shared/testing/render-component';
import { WhyUsSection } from './why-us-section';

describe('WhyUsSection', () => {
  it('lists the three reasons to use MapMob', async () => {
    const { element } = await renderComponent(WhyUsSection);

    const reasons = [...element.querySelectorAll('h3')].map((heading) =>
      heading.textContent?.trim(),
    );

    expect(reasons).toEqual(['كل الأماكن بمكان واحد', 'عروض و خصومات', 'تقييمات المستخدمين']);
  });
});
