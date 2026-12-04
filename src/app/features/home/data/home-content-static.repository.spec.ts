import { firstValueFrom } from 'rxjs';
import { HOME_CONTENT } from './home-content.data';
import { HomeContentStaticRepository } from './home-content-static.repository';

describe('HomeContentStaticRepository', () => {
  it('serves the content drawn in the design', async () => {
    const repository = new HomeContentStaticRepository();

    const content = await firstValueFrom(repository.getHomeContent());

    expect(content).toBe(HOME_CONTENT);
  });

  it('gives every place a category that a chip or a category card can match', () => {
    const knownCategoryIds = new Set([
      ...HOME_CONTENT.categories.map((category) => category.id),
      ...HOME_CONTENT.placeFilters.map((filter) => filter.categoryId),
      'sweets',
    ]);

    const unknownPlaces = HOME_CONTENT.places.filter(
      (place) => !knownCategoryIds.has(place.categoryId),
    );

    expect(unknownPlaces).toEqual([]);
  });
});
