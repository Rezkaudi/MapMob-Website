import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { StoreStory } from '../../models/store-story';

@Component({
  selector: 'app-story-strip',
  imports: [NgOptimizedImage],
  templateUrl: './story-strip.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class StoryStrip {
  readonly stories = input.required<readonly StoreStory[]>();
}
