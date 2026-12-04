import { FeaturedOffer } from '../models/featured-offer';
import { FeaturedPlace } from '../models/featured-place';
import { HomeContent } from '../models/home-content';
import { PlaceCategory } from '../models/place-category';
import { PlaceFilter } from '../models/place-filter';
import { SiteStat } from '../models/site-stat';
import { StoreStory } from '../models/store-story';

const IMAGES = '/images/home';
const STORY_COUNT = 12;
const NEW_STORY_COUNT = 4;
const PLACE_DESCRIPTION =
  'أحد مطاعم الوجبات السريعة الشهيرة يقدم تشكيلة واسعة من الوجبات السريعة .';
const TARTUS = 'طرطوس';
const TARTUS_ADDRESS = 'طرطوس،طرطوس المدينة،شارع هنانو';

const STORIES: readonly StoreStory[] = Array.from({ length: STORY_COUNT }, (_, index) => ({
  id: `story-${index + 1}`,
  storeName: 'صيدلية الحياة',
  imageUrl: `${IMAGES}/story-pharmacy.webp`,
  hasNewStory: index < NEW_STORY_COUNT,
}));

const CATEGORIES: readonly PlaceCategory[] = [
  {
    id: 'restaurants',
    name: 'مطاعم',
    imageUrl: `${IMAGES}/category-restaurants.webp`,
    placeCountLabel: 'أكتر من 100 مطعم',
  },
  {
    id: 'pharmacies',
    name: 'صيدليات',
    imageUrl: `${IMAGES}/category-pharmacies.webp`,
    placeCountLabel: 'أكتر من 100 صيدلية',
  },
  {
    id: 'electronics',
    name: 'الكترونيات',
    imageUrl: `${IMAGES}/category-electronics.webp`,
    placeCountLabel: 'أكتر من 100 محل الكترونيات',
  },
  {
    id: 'supermarkets',
    name: 'سوبرماركت',
    imageUrl: `${IMAGES}/category-supermarkets.webp`,
    placeCountLabel: 'أكتر من 100 سوبرماركت',
  },
  {
    id: 'cafes',
    name: 'مقاهي',
    imageUrl: `${IMAGES}/category-cafes.webp`,
    placeCountLabel: 'أكتر من 100 مقهى',
  },
  {
    id: 'clothing',
    name: 'ألبسة',
    imageUrl: `${IMAGES}/category-clothing.webp`,
    placeCountLabel: 'أكتر من 100 محل ألبسة',
  },
  {
    id: 'medical-clinics',
    name: 'عيادات طبية',
    imageUrl: `${IMAGES}/category-medical-clinics.webp`,
    placeCountLabel: 'أكتر من 100 عيادة',
  },
];

const PLACE_FILTERS: readonly PlaceFilter[] = [
  { categoryId: null, label: 'الكل' },
  { categoryId: 'restaurants', label: 'مطاعم' },
  { categoryId: 'hotels', label: 'فنادق' },
  { categoryId: 'malls', label: 'مولات' },
  { categoryId: 'salons', label: 'صالونات' },
  { categoryId: 'clubs', label: 'نوادي' },
];

const PLACES: readonly FeaturedPlace[] = [
  {
    id: 'chef-man-restaurant',
    name: 'مطعم الشيف مان',
    categoryId: 'restaurants',
    categoryLabel: 'مطاعم',
    imageUrl: `${IMAGES}/place-chef-man-restaurant.webp`,
  },
  {
    id: 'candy-sweets',
    name: 'حلويات كاندي',
    categoryId: 'sweets',
    categoryLabel: 'حلويات',
    imageUrl: `${IMAGES}/place-candy-sweets.webp`,
  },
  {
    id: 'royal-inn-hotel',
    name: 'فندق رويال ان',
    categoryId: 'hotels',
    categoryLabel: 'فنادق',
    imageUrl: `${IMAGES}/place-royal-inn-hotel.webp`,
  },
  {
    id: 'hamrat-mall',
    name: 'مول الحمرات',
    categoryId: 'malls',
    categoryLabel: 'محلات تجارية',
    imageUrl: `${IMAGES}/place-hamrat-mall.webp`,
  },
].map((place) => ({
  ...place,
  description: PLACE_DESCRIPTION,
  governorate: TARTUS,
  address: TARTUS_ADDRESS,
}));

const OFFERS: readonly FeaturedOffer[] = [
  {
    id: 'sunsilk-shampoo',
    title: 'شامبو سنسيك',
    storeName: 'سوبر ماركت النور',
    imageUrl: `${IMAGES}/offer-sunsilk-shampoo.webp`,
  },
  {
    id: 'lip-filler',
    title: 'فيلر شفاه',
    storeName: 'مركز الجمال الطبي',
    imageUrl: `${IMAGES}/offer-lip-filler.webp`,
  },
  {
    id: 'galaxy-a55',
    title: 'Galaxy A55 Altra',
    storeName: 'معرض البلال',
    imageUrl: `${IMAGES}/offer-galaxy-a55.webp`,
  },
  {
    id: 'meat-shawarma',
    title: 'شاورما لحمة',
    storeName: 'مطعم الطيب',
    imageUrl: `${IMAGES}/offer-meat-shawarma.webp`,
  },
];

const SYRIAN_GOVERNORATES: readonly string[] = [
  'دمشق',
  'ريف دمشق',
  'حلب',
  'حمص',
  'حماة',
  'اللاذقية',
  TARTUS,
  'إدلب',
  'الحسكة',
  'دير الزور',
  'الرقة',
  'درعا',
  'السويداء',
  'القنيطرة',
];

const STATS: readonly SiteStat[] = [
  { value: '+1400', label: 'مكان مسجّل' },
  { value: '+3000', label: 'مستخدم' },
  { value: '24', label: 'محافظة' },
  { value: '+23', label: 'تصنيف' },
];

/** The content drawn in the Figma design, until the public API serves it. */
export const HOME_CONTENT: HomeContent = {
  stories: STORIES,
  categories: CATEGORIES,
  placeFilters: PLACE_FILTERS,
  places: PLACES,
  offers: OFFERS,
  governorates: SYRIAN_GOVERNORATES,
  stats: STATS,
};
