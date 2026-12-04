import { FeaturedPlace } from '../models/featured-place';
import { PlaceSearch } from '../models/place-search';

export function filterPlaces(
  places: readonly FeaturedPlace[],
  search: PlaceSearch,
): readonly FeaturedPlace[] {
  const query = search.query.trim();
  return places.filter(
    (place) =>
      isInCategory(place, search.categoryId) &&
      isInGovernorate(place, search.governorate) &&
      matchesQuery(place, query),
  );
}

function isInCategory(place: FeaturedPlace, categoryId: string | null): boolean {
  return categoryId === null || place.categoryId === categoryId;
}

function isInGovernorate(place: FeaturedPlace, governorate: string | null): boolean {
  return governorate === null || place.governorate === governorate;
}

function matchesQuery(place: FeaturedPlace, query: string): boolean {
  if (!query) {
    return true;
  }
  return [place.name, place.categoryLabel, place.description, place.address].some((text) =>
    text.includes(query),
  );
}
