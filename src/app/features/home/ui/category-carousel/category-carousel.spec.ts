import { buildCategory } from '../../testing/home-content.builders';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { CategoryCarousel } from './category-carousel';

describe('CategoryCarousel', () => {
  async function renderCarousel() {
    const rendered = await renderComponent(CategoryCarousel, {
      categories: [
        buildCategory({ id: 'cafes', name: 'مقاهي', placeCountLabel: 'أكتر من 100 مقهى' }),
      ],
    });
    const chosen: string[] = [];
    rendered.fixture.componentInstance.categorySelected.subscribe((id) => chosen.push(id));
    return { ...rendered, chosen };
  }

  it('browses the places of a category when it is chosen', async () => {
    const { element, chosen } = await renderCarousel();

    findButton(element, 'تصفح مقاهي، أكتر من 100 مقهى').click();

    expect(chosen).toEqual(['cafes']);
  });

  it('names the scroll buttons', async () => {
    const { element } = await renderCarousel();

    expect(findButton(element, 'الفئات السابقة')).toBeTruthy();
    expect(findButton(element, 'الفئات التالية')).toBeTruthy();
  });
});
