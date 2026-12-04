import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PlaceCategory } from '../../models/place-category';
import { PlaceSearch } from '../../models/place-search';
import { SearchBar } from '../search-bar/search-bar';
import { DESIGN_FRAME_WIDTH, HERO_MAP_PINS } from './hero-map-pins';

@Component({
  selector: 'app-hero-section',
  imports: [NgOptimizedImage, SearchBar],
  templateUrl: './hero-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class HeroSection {
  readonly categories = input.required<readonly PlaceCategory[]>();
  readonly governorates = input.required<readonly string[]>();
  readonly searched = output<PlaceSearch>();

  protected readonly pins = HERO_MAP_PINS;
  protected readonly frameWidth = DESIGN_FRAME_WIDTH;
}
