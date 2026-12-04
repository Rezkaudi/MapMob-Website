import { PlaceFilter } from '../../models/place-filter';
import { buildPlace } from '../../testing/home-content.builders';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { FeaturedPlacesSection } from './featured-places-section';

describe('FeaturedPlacesSection', () => {
  const filters: PlaceFilter[] = [
    { categoryId: null, label: 'الكل' },
    { categoryId: 'hotels', label: 'فنادق' },
  ];

  async function renderSection(inputs: Record<string, unknown> = {}) {
    const rendered = await renderComponent(FeaturedPlacesSection, {
      filters,
      selectedCategoryId: null,
      places: [buildPlace()],
      favoritePlaceIds: [],
      hasPreviousPage: false,
      hasNextPage: true,
      ...inputs,
    });
    const events: string[] = [];
    const component = rendered.fixture.componentInstance;
    component.categorySelected.subscribe((id) => events.push(`category:${id}`));
    component.nextPageRequested.subscribe(() => events.push('next'));
    component.previousPageRequested.subscribe(() => events.push('previous'));
    return { ...rendered, events };
  }

  it('marks the chosen chip as pressed', async () => {
    const { element } = await renderSection({ selectedCategoryId: 'hotels' });

    expect(findButton(element, 'فنادق').getAttribute('aria-pressed')).toBe('true');
    expect(findButton(element, 'الكل').getAttribute('aria-pressed')).toBe('false');
  });

  it('asks for a category when a chip is chosen', async () => {
    const { element, events } = await renderSection();

    findButton(element, 'فنادق').click();

    expect(events).toEqual(['category:hotels']);
  });

  it('shows every place again from "see all"', async () => {
    const { element, events } = await renderSection({ selectedCategoryId: 'hotels' });

    findButton(element, 'رؤية الكل').click();

    expect(events).toEqual(['category:null']);
  });

  it('turns the pager buttons on only when there is a page to go to', async () => {
    const { element, events } = await renderSection();

    expect(findButton(element, 'الأماكن السابقة').disabled).toBe(true);
    findButton(element, 'المزيد من الأماكن').click();

    expect(events).toEqual(['next']);
  });

  it('says so when no place matches', async () => {
    const { element } = await renderSection({ places: [] });

    expect(element.textContent).toContain('لا توجد أماكن تطابق اختيارك حالياً.');
  });
});
