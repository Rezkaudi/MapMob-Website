import { PlaceSearch } from '../../models/place-search';
import { buildCategory } from '../../testing/home-content.builders';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { SearchBar } from './search-bar';

describe('SearchBar', () => {
  async function renderSearchBar() {
    const rendered = await renderComponent(SearchBar, {
      categories: [buildCategory({ id: 'cafes', name: 'مقاهي' })],
      governorates: ['طرطوس', 'حمص'],
    });
    const searches: PlaceSearch[] = [];
    rendered.fixture.componentInstance.searched.subscribe((search) => searches.push(search));
    return { ...rendered, searches };
  }

  function choose(element: HTMLElement, label: string, value: string): void {
    const select = element.querySelector<HTMLSelectElement>(`select[aria-label="${label}"]`)!;
    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  it('offers every category and governorate', async () => {
    const { element } = await renderSearchBar();

    const optionTexts = [...element.querySelectorAll('option')].map((option) =>
      option.textContent?.trim(),
    );

    expect(optionTexts).toEqual(['جميع التصنيفات', 'مقاهي', 'المحافظة', 'طرطوس', 'حمص']);
  });

  it('sends the trimmed text and the chosen filters', async () => {
    const { element, searches } = await renderSearchBar();
    const input = element.querySelector('input')!;
    input.value = '  قهوة ';
    input.dispatchEvent(new Event('input'));
    choose(element, 'التصنيف', 'cafes');
    choose(element, 'المحافظة', 'حمص');

    findButton(element, 'ابحث').click();

    expect(searches).toEqual([{ query: 'قهوة', categoryId: 'cafes', governorate: 'حمص' }]);
  });

  it('sends no filters when "all" is kept', async () => {
    const { element, searches } = await renderSearchBar();

    findButton(element, 'ابحث').click();

    expect(searches).toEqual([{ query: '', categoryId: null, governorate: null }]);
  });
});
