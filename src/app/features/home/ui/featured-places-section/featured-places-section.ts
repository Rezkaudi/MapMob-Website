import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MaskIcon } from '../../../../shared/ui/mask-icon/mask-icon';
import { FeaturedPlace } from '../../models/featured-place';
import { PlaceFilter } from '../../models/place-filter';
import { PlaceCard } from '../place-card/place-card';

@Component({
  selector: 'app-featured-places-section',
  imports: [MaskIcon, PlaceCard],
  templateUrl: './featured-places-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class FeaturedPlacesSection {
  readonly filters = input.required<readonly PlaceFilter[]>();
  readonly selectedCategoryId = input.required<string | null>();
  readonly places = input.required<readonly FeaturedPlace[]>();
  readonly favoritePlaceIds = input.required<readonly string[]>();
  readonly hasPreviousPage = input.required<boolean>();
  readonly hasNextPage = input.required<boolean>();

  readonly categorySelected = output<string | null>();
  readonly previousPageRequested = output<void>();
  readonly nextPageRequested = output<void>();
  readonly favoriteToggled = output<string>();
}
