import { FeaturedOffer } from './featured-offer';
import { FeaturedPlace } from './featured-place';
import { PlaceCategory } from './place-category';
import { PlaceFilter } from './place-filter';
import { SiteStat } from './site-stat';
import { StoreStory } from './store-story';

export interface HomeContent {
  readonly stories: readonly StoreStory[];
  readonly categories: readonly PlaceCategory[];
  readonly placeFilters: readonly PlaceFilter[];
  readonly places: readonly FeaturedPlace[];
  readonly offers: readonly FeaturedOffer[];
  readonly governorates: readonly string[];
  readonly stats: readonly SiteStat[];
}
