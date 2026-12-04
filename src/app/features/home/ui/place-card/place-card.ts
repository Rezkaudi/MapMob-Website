import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FeaturedPlace } from '../../models/featured-place';
import { DiscoverLink } from '../discover-link/discover-link';

@Component({
  selector: 'app-place-card',
  imports: [NgOptimizedImage, DiscoverLink],
  templateUrl: './place-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PlaceCard {
  readonly place = input.required<FeaturedPlace>();
  readonly isFavorite = input.required<boolean>();
  readonly favoriteToggled = output<string>();
}
