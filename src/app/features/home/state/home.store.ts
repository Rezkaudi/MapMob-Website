import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, catchError, pipe, switchMap, tap } from 'rxjs';
import { HomeContentRepository } from '../data/home-content.repository';
import { HomeContent } from '../models/home-content';
import { EMPTY_PLACE_SEARCH, PlaceSearch } from '../models/place-search';
import { RequestStatus } from '../../../shared/models/request-status';
import { filterPlaces } from './filter-places';
import { countPages, getPage } from './page-of';
import { wrapIndex } from './wrap-index';

/** The design shows one row of four place cards. */
export const PLACES_PAGE_SIZE = 4;

interface HomeState extends HomeContent {
  readonly status: RequestStatus;
  readonly search: PlaceSearch;
  readonly placesPageIndex: number;
  readonly activeOfferIndex: number;
  readonly favoritePlaceIds: readonly string[];
}

const initialState: HomeState = {
  status: 'idle',
  stories: [],
  categories: [],
  placeFilters: [],
  places: [],
  offers: [],
  governorates: [],
  stats: [],
  search: EMPTY_PLACE_SEARCH,
  placesPageIndex: 0,
  activeOfferIndex: 0,
  favoritePlaceIds: [],
};

export const HomeStore = signalStore(
  withState(initialState),
  withComputed(({ places, search, placesPageIndex, offers, activeOfferIndex }) => {
    const matchingPlaces = computed(() => filterPlaces(places(), search()));
    const placesPageCount = computed(() => countPages(matchingPlaces().length, PLACES_PAGE_SIZE));
    return {
      selectedCategoryId: computed(() => search().categoryId),
      hasActiveSearch: computed(() => search() !== EMPTY_PLACE_SEARCH),
      visiblePlaces: computed(() => getPage(matchingPlaces(), placesPageIndex(), PLACES_PAGE_SIZE)),
      hasPreviousPlacesPage: computed(() => placesPageIndex() > 0),
      hasNextPlacesPage: computed(() => placesPageIndex() < placesPageCount() - 1),
      activeOffer: computed(() => offers()[activeOfferIndex()] ?? null),
    };
  }),
  withMethods((store, repository = inject(HomeContentRepository)) => {
    const moveOffer = (step: number) =>
      patchState(store, {
        activeOfferIndex: wrapIndex(store.activeOfferIndex() + step, store.offers().length),
      });

    return {
      loadContent: rxMethod<void>(
        pipe(
          tap(() => patchState(store, { status: 'loading' })),
          switchMap(() =>
            repository.getHomeContent().pipe(
              tap((content) => patchState(store, { ...content, status: 'success' })),
              catchError(() => {
                patchState(store, { status: 'error' });
                return EMPTY;
              }),
            ),
          ),
        ),
      ),
      searchPlaces(search: PlaceSearch): void {
        patchState(store, { search, placesPageIndex: 0 });
      },
      selectCategory(categoryId: string | null): void {
        const search =
          categoryId === null ? EMPTY_PLACE_SEARCH : { ...EMPTY_PLACE_SEARCH, categoryId };
        patchState(store, { search, placesPageIndex: 0 });
      },
      showNextPlacesPage(): void {
        if (store.hasNextPlacesPage()) {
          patchState(store, { placesPageIndex: store.placesPageIndex() + 1 });
        }
      },
      showPreviousPlacesPage(): void {
        if (store.hasPreviousPlacesPage()) {
          patchState(store, { placesPageIndex: store.placesPageIndex() - 1 });
        }
      },
      showNextOffer: () => moveOffer(1),
      showPreviousOffer: () => moveOffer(-1),
      toggleFavorite(placeId: string): void {
        const favorites = store.favoritePlaceIds();
        patchState(store, {
          favoritePlaceIds: favorites.includes(placeId)
            ? favorites.filter((id) => id !== placeId)
            : [...favorites, placeId],
        });
      },
    };
  }),
  withHooks({
    onInit(store) {
      store.loadContent();
    },
  }),
);
