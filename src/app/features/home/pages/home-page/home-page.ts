import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PlaceSearch } from '../../models/place-search';
import { HomeStore } from '../../state/home.store';
import { AppDownloadSection } from '../../ui/app-download-section/app-download-section';
import { CategoryCarousel } from '../../ui/category-carousel/category-carousel';
import { FeaturedOffersSection } from '../../ui/featured-offers-section/featured-offers-section';
import { FeaturedPlacesSection } from '../../ui/featured-places-section/featured-places-section';
import { HeroSection } from '../../ui/hero-section/hero-section';
import { ProviderCtaBanner } from '../../ui/provider-cta-banner/provider-cta-banner';
import { StatsBand } from '../../ui/stats-band/stats-band';
import { StoryStrip } from '../../ui/story-strip/story-strip';
import { WhyUsSection } from '../../ui/why-us-section/why-us-section';

const PLACES_SECTION_ID = 'places';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    StoryStrip,
    CategoryCarousel,
    FeaturedPlacesSection,
    FeaturedOffersSection,
    AppDownloadSection,
    WhyUsSection,
    StatsBand,
    ProviderCtaBanner,
  ],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [HomeStore],
})
export class HomePage {
  protected readonly store = inject(HomeStore);
  private readonly document = inject(DOCUMENT);

  protected searchPlaces(search: PlaceSearch): void {
    this.store.searchPlaces(search);
    this.scrollToPlaces();
  }

  protected browseCategory(categoryId: string): void {
    this.store.selectCategory(categoryId);
    this.scrollToPlaces();
  }

  private scrollToPlaces(): void {
    this.document.getElementById(PLACES_SECTION_ID)?.scrollIntoView?.({ block: 'start' });
  }
}
