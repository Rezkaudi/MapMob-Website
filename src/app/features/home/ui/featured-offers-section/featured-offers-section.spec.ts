import { buildOffer } from '../../testing/home-content.builders';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { FeaturedOffersSection } from './featured-offers-section';

describe('FeaturedOffersSection', () => {
  async function renderSection() {
    const rendered = await renderComponent(FeaturedOffersSection, {
      offers: [
        buildOffer({ id: 'a', title: 'شامبو سنسيك' }),
        buildOffer({ id: 'b', title: 'فيلر شفاه' }),
      ],
      activeOffer: buildOffer({ id: 'a', title: 'شامبو سنسيك' }),
      activeIndex: 0,
    });
    const events: string[] = [];
    rendered.fixture.componentInstance.nextOfferRequested.subscribe(() => events.push('next'));
    rendered.fixture.componentInstance.previousOfferRequested.subscribe(() =>
      events.push('previous'),
    );
    return { ...rendered, events };
  }

  it('shows the active offer and where it is in the list', async () => {
    const { element } = await renderSection();

    expect(element.querySelector('h3')?.textContent?.trim()).toBe('شامبو سنسيك');
    expect(element.textContent).toContain('العرض 1 من 2');
  });

  it('asks for the next and the previous offer', async () => {
    const { element, events } = await renderSection();

    findButton(element, 'العرض التالي').click();
    findButton(element, 'العرض السابق').click();

    expect(events).toEqual(['next', 'previous']);
  });
});
