import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { SITE_LINKS } from '../../../../core/config/site-links';
import { APP_SHOWCASE_PHOTOS, APP_SHOWCASE_RIBBONS } from './app-showcase-photos';

@Component({
  selector: 'app-app-download-section',
  imports: [NgOptimizedImage],
  templateUrl: './app-download-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class AppDownloadSection {
  protected readonly links = inject(SITE_LINKS);
  protected readonly photos = APP_SHOWCASE_PHOTOS;
  protected readonly ribbons = APP_SHOWCASE_RIBBONS;
}
