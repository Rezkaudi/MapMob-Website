import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { HorizontalScroller } from '../../../../shared/ui/horizontal-scroller/horizontal-scroller';
import { MaskIcon } from '../../../../shared/ui/mask-icon/mask-icon';
import { PlaceCategory } from '../../models/place-category';

@Component({
  selector: 'app-category-carousel',
  imports: [NgOptimizedImage, HorizontalScroller, MaskIcon],
  templateUrl: './category-carousel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class CategoryCarousel {
  readonly categories = input.required<readonly PlaceCategory[]>();
  readonly categorySelected = output<string>();
}
