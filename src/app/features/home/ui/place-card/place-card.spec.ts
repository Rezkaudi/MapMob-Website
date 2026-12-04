import { buildPlace } from '../../testing/home-content.builders';
import { findButton, renderComponent } from '../../../../shared/testing/render-component';
import { PlaceCard } from './place-card';

describe('PlaceCard', () => {
  const place = buildPlace({ id: 'royal', name: 'فندق رويال ان', categoryLabel: 'فنادق' });

  it('shows the place name, category and address', async () => {
    const { element } = await renderComponent(PlaceCard, { place, isFavorite: false });

    expect(element.querySelector('h3')?.textContent?.trim()).toBe('فندق رويال ان');
    expect(element.textContent).toContain('فنادق');
    expect(element.textContent).toContain(place.address);
  });

  it('asks to toggle the favorite and shows its state', async () => {
    const { element, fixture } = await renderComponent(PlaceCard, { place, isFavorite: true });
    const toggled: string[] = [];
    fixture.componentInstance.favoriteToggled.subscribe((id) => toggled.push(id));

    const heart = findButton(element, 'إضافة فندق رويال ان إلى المفضلة');
    heart.click();

    expect(heart.getAttribute('aria-pressed')).toBe('true');
    expect(toggled).toEqual(['royal']);
  });
});
