import { EMPTY_PLACE_SEARCH } from '../models/place-search';
import { buildPlace } from '../testing/home-content.builders';
import { filterPlaces } from './filter-places';

describe('filterPlaces', () => {
  const restaurant = buildPlace({ id: 'chef', name: 'مطعم الشيف مان', categoryId: 'restaurants' });
  const hotel = buildPlace({
    id: 'royal',
    name: 'فندق رويال ان',
    categoryId: 'hotels',
    categoryLabel: 'فنادق',
    governorate: 'اللاذقية',
  });
  const places = [restaurant, hotel];

  it('keeps every place when the search is empty', () => {
    expect(filterPlaces(places, EMPTY_PLACE_SEARCH)).toEqual(places);
  });

  it('keeps only places in the chosen category', () => {
    const result = filterPlaces(places, { ...EMPTY_PLACE_SEARCH, categoryId: 'hotels' });

    expect(result).toEqual([hotel]);
  });

  it('keeps only places in the chosen governorate', () => {
    const result = filterPlaces(places, { ...EMPTY_PLACE_SEARCH, governorate: 'اللاذقية' });

    expect(result).toEqual([hotel]);
  });

  it('matches the query against the name, ignoring outer spaces', () => {
    const result = filterPlaces(places, { ...EMPTY_PLACE_SEARCH, query: '  رويال ' });

    expect(result).toEqual([hotel]);
  });

  it('matches the query against the category label', () => {
    const result = filterPlaces(places, { ...EMPTY_PLACE_SEARCH, query: 'فنادق' });

    expect(result).toEqual([hotel]);
  });

  it('matches the query against the address', () => {
    const result = filterPlaces(places, { ...EMPTY_PLACE_SEARCH, query: 'هنانو' });

    expect(result).toEqual([restaurant, hotel]);
  });

  it('needs every condition to match', () => {
    const result = filterPlaces(places, {
      query: 'رويال',
      categoryId: 'restaurants',
      governorate: null,
    });

    expect(result).toEqual([]);
  });
});
