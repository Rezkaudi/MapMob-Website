import { PlaceSearch } from '../../models/place-search';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  async function renderHero() {
    return renderComponent(HeroSection, { categories: [], governorates: [] });
  }

  it('states what MapMob does as the page heading', async () => {
    const { element } = await renderHero();

    expect(element.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'اكتشف أفضل الأماكن من حولك',
    );
  });

  it('passes the search on to the page', async () => {
    const { element, fixture } = await renderHero();
    const searches: PlaceSearch[] = [];
    fixture.componentInstance.searched.subscribe((search) => searches.push(search));

    findButton(element, 'ابحث').click();

    expect(searches.length).toBe(1);
  });
});
