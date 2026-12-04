import { TestBed } from '@angular/core/testing';
import { HomeContentRepository } from '../data/home-content.repository';
import { EMPTY_PLACE_SEARCH } from '../models/place-search';
import { FakeHomeContentRepository } from '../testing/fake-home-content.repository';
import { buildHomeContent, buildOffer, buildPlace } from '../testing/home-content.builders';
import { HomeStore, PLACES_PAGE_SIZE } from './home.store';

describe('HomeStore', () => {
  let repository: FakeHomeContentRepository;

  function createStore() {
    TestBed.configureTestingModule({
      providers: [HomeStore, { provide: HomeContentRepository, useValue: repository }],
    });
    return TestBed.inject(HomeStore);
  }

  function buildPlaces(count: number) {
    return Array.from({ length: count }, (_, index) => buildPlace({ id: `place-${index}` }));
  }

  beforeEach(() => {
    repository = new FakeHomeContentRepository();
  });

  describe('loading', () => {
    it('loads the content when it is created', () => {
      const store = createStore();

      expect(store.status()).toBe('success');
      expect(store.offers()).toEqual(repository.content.offers);
    });

    it('marks the load as failed when the server fails', () => {
      repository.shouldFail = true;

      const store = createStore();

      expect(store.status()).toBe('error');
      expect(store.places()).toEqual([]);
    });
  });

  describe('places', () => {
    it('shows one page of places at a time', () => {
      repository.content = buildHomeContent({ places: buildPlaces(PLACES_PAGE_SIZE + 1) });

      const store = createStore();

      expect(store.visiblePlaces().length).toBe(PLACES_PAGE_SIZE);
      expect(store.hasPreviousPlacesPage()).toBe(false);
      expect(store.hasNextPlacesPage()).toBe(true);
    });

    it('moves to the next and the previous page', () => {
      repository.content = buildHomeContent({ places: buildPlaces(PLACES_PAGE_SIZE + 1) });
      const store = createStore();

      store.showNextPlacesPage();

      expect(store.visiblePlaces().map((place) => place.id)).toEqual([`place-${PLACES_PAGE_SIZE}`]);
      expect(store.hasNextPlacesPage()).toBe(false);

      store.showPreviousPlacesPage();

      expect(store.visiblePlaces().length).toBe(PLACES_PAGE_SIZE);
    });

    it('does not move past the last page', () => {
      const store = createStore();

      store.showNextPlacesPage();

      expect(store.visiblePlaces()).toEqual(repository.content.places);
    });

    it('filters by category and goes back to the first page', () => {
      const hotel = buildPlace({ id: 'hotel', categoryId: 'hotels' });
      repository.content = buildHomeContent({ places: [...buildPlaces(PLACES_PAGE_SIZE), hotel] });
      const store = createStore();
      store.showNextPlacesPage();

      store.selectCategory('hotels');

      expect(store.selectedCategoryId()).toBe('hotels');
      expect(store.visiblePlaces()).toEqual([hotel]);
      expect(store.hasPreviousPlacesPage()).toBe(false);
    });

    it('clears the search text and governorate when a chip is chosen', () => {
      const store = createStore();
      store.searchPlaces({ query: 'شيف', categoryId: null, governorate: 'طرطوس' });

      store.selectCategory(null);

      expect(store.search()).toEqual(EMPTY_PLACE_SEARCH);
    });

    it('searches places by the given criteria', () => {
      const chef = buildPlace({ id: 'chef', name: 'مطعم الشيف مان' });
      const candy = buildPlace({ id: 'candy', name: 'حلويات كاندي', categoryId: 'sweets' });
      repository.content = buildHomeContent({ places: [chef, candy] });
      const store = createStore();

      store.searchPlaces({ query: 'كاندي', categoryId: null, governorate: null });

      expect(store.visiblePlaces()).toEqual([candy]);
      expect(store.hasActiveSearch()).toBe(true);
    });

    it('says there is no search when nothing is chosen', () => {
      const store = createStore();

      expect(store.hasActiveSearch()).toBe(false);
    });
  });

  describe('favorites', () => {
    it('adds a place to the favorites and removes it again', () => {
      const store = createStore();

      store.toggleFavorite('place-1');
      expect(store.favoritePlaceIds()).toEqual(['place-1']);

      store.toggleFavorite('place-1');
      expect(store.favoritePlaceIds()).toEqual([]);
    });
  });

  describe('offers', () => {
    beforeEach(() => {
      repository.content = buildHomeContent({
        offers: [buildOffer({ id: 'first' }), buildOffer({ id: 'second' })],
      });
    });

    it('starts with the first offer', () => {
      const store = createStore();

      expect(store.activeOffer()?.id).toBe('first');
    });

    it('moves to the next offer and wraps to the start', () => {
      const store = createStore();

      store.showNextOffer();
      expect(store.activeOffer()?.id).toBe('second');

      store.showNextOffer();
      expect(store.activeOffer()?.id).toBe('first');
    });

    it('moves to the previous offer and wraps to the end', () => {
      const store = createStore();

      store.showPreviousOffer();

      expect(store.activeOffer()?.id).toBe('second');
    });

    it('has no active offer when there are no offers', () => {
      repository.content = buildHomeContent({ offers: [] });

      const store = createStore();

      expect(store.activeOffer()).toBeNull();
    });
  });
});
