import { FeaturedOffer } from '../models/featured-offer';
import { FeaturedPlace } from '../models/featured-place';
import { HomeContent } from '../models/home-content';
import { PlaceCategory } from '../models/place-category';

export function buildPlace(overrides: Partial<FeaturedPlace> = {}): FeaturedPlace {
  return {
    id: 'place-1',
    name: 'مطعم الشيف مان',
    categoryId: 'restaurants',
    categoryLabel: 'مطاعم',
    description: 'أحد مطاعم الوجبات السريعة.',
    governorate: 'طرطوس',
    address: 'طرطوس،طرطوس المدينة،شارع هنانو',
    imageUrl: '/images/home/place-chef-man-restaurant.webp',
    ...overrides,
  };
}

export function buildOffer(overrides: Partial<FeaturedOffer> = {}): FeaturedOffer {
  return {
    id: 'offer-1',
    title: 'شامبو سنسيك',
    storeName: 'سوبر ماركت النور',
    imageUrl: '/images/home/offer-sunsilk-shampoo.webp',
    ...overrides,
  };
}

export function buildCategory(overrides: Partial<PlaceCategory> = {}): PlaceCategory {
  return {
    id: 'restaurants',
    name: 'مطاعم',
    imageUrl: '/images/home/category-restaurants.webp',
    placeCountLabel: 'أكتر من 100 مطعم',
    ...overrides,
  };
}

export function buildHomeContent(overrides: Partial<HomeContent> = {}): HomeContent {
  return {
    stories: [],
    categories: [buildCategory()],
    placeFilters: [
      { categoryId: null, label: 'الكل' },
      { categoryId: 'restaurants', label: 'مطاعم' },
    ],
    places: [buildPlace()],
    offers: [buildOffer()],
    governorates: ['طرطوس'],
    stats: [],
    ...overrides,
  };
}
