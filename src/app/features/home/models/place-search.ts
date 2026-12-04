export interface PlaceSearch {
  readonly query: string;
  readonly categoryId: string | null;
  readonly governorate: string | null;
}

export const EMPTY_PLACE_SEARCH: PlaceSearch = { query: '', categoryId: null, governorate: null };
