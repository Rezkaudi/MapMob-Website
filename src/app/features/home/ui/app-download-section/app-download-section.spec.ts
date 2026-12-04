import { TestBed } from '@angular/core/testing';
import { DEFAULT_SITE_LINKS, SITE_LINKS } from '../../../../core/config/site-links';
import { renderComponent } from '../../../../shared/testing/render-component';
import { AppDownloadSection } from './app-download-section';
import { APP_SHOWCASE_PHOTOS } from './app-showcase-photos';

describe('AppDownloadSection', () => {
  it('links each store once its address is known', async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: SITE_LINKS,
          useValue: { ...DEFAULT_SITE_LINKS, appStoreUrl: 'https://apps.apple.com/app/mapmob' },
        },
      ],
    });

    const { element } = await renderComponent(AppDownloadSection);

    const appStore = element.querySelector('a[aria-label="حمّل MapMob من App Store"]');
    const googlePlay = element.querySelector('a[aria-label="حمّل MapMob من Google Play"]');
    expect(appStore?.getAttribute('href')).toBe('https://apps.apple.com/app/mapmob');
    expect(googlePlay?.hasAttribute('href')).toBe(false);
  });

  it('places each photo at its spot on the design stage', async () => {
    const { element } = await renderComponent(AppDownloadSection);

    const photo = element.querySelector<HTMLImageElement>(
      `img[src="${APP_SHOWCASE_PHOTOS[1].imageUrl}"]`,
    );
    const frame = photo?.closest<HTMLElement>('[data-photo-frame]');
    const expected = APP_SHOWCASE_PHOTOS[1];
    expect(frame?.style.left).toBe(`${expected.centerX - expected.width / 2}px`);
    expect(frame?.style.top).toBe(`${expected.centerY - expected.height / 2}px`);
  });
});
