import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FeaturedOffer } from '../../models/featured-offer';
import { DiscoverLink } from '../discover-link/discover-link';

@Component({
  selector: 'app-featured-offers-section',
  imports: [NgOptimizedImage, DiscoverLink],
  templateUrl: './featured-offers-section.html',
  styleUrl: './featured-offers-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class FeaturedOffersSection {
  readonly offers = input.required<readonly FeaturedOffer[]>();
  readonly activeOffer = input.required<FeaturedOffer | null>();
  readonly activeIndex = input.required<number>();

  readonly previousOfferRequested = output<void>();
  readonly nextOfferRequested = output<void>();
}
