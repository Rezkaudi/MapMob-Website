import { renderComponent } from '../../../../shared/testing/render-component';
import { DeletionSteps } from './deletion-steps';

describe('DeletionSteps', () => {
  it('lists the four steps in order', async () => {
    const { element } = await renderComponent(DeletionSteps);

    const steps = [...element.querySelectorAll('ol h3')].map((heading) =>
      heading.textContent?.trim(),
    );
    expect(steps).toEqual(['استلام الطلب', 'معالجة الطلب', 'حذف البيانات', 'تأكيد الحذف']);
  });

  it('links the note to the privacy policy', async () => {
    const { element } = await renderComponent(DeletionSteps);

    expect(element.querySelector('a')?.getAttribute('href')).toBe('/privacy-policy');
  });
});
