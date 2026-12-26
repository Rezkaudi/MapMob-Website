import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DEFAULT_SITE_LINKS, SITE_LINKS } from '../../core/config/site-links';
import { MainFooter } from './main-footer';

describe('MainFooter', () => {
  async function renderFooter(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(MainFooter);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  function linkWithText(element: HTMLElement, text: string): HTMLAnchorElement | undefined {
    return [...element.querySelectorAll('a')].find((link) => link.textContent?.trim() === text);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: SITE_LINKS,
          useValue: {
            ...DEFAULT_SITE_LINKS,
            socialLinks: [
              {
                label: 'فيسبوك',
                iconUrl: '/icons/facebook.svg',
                url: 'https://facebook.com/mapmob',
              },
              { label: 'تيليغرام', iconUrl: '/icons/telegram.svg', url: null },
            ],
          },
        },
      ],
    });
  });

  it('lets people call and email MapMob', async () => {
    const element = await renderFooter();

    expect(linkWithText(element, '0991810939')?.getAttribute('href')).toBe('tel:0991810939');
    expect(linkWithText(element, 'info@coreipro.com')?.getAttribute('href')).toBe(
      'mailto:info@coreipro.com',
    );
  });

  it('opens a known social page in a new tab', async () => {
    const element = await renderFooter();

    const facebook = element.querySelector('a[aria-label="فيسبوك"]');

    expect(facebook?.getAttribute('href')).toBe('https://facebook.com/mapmob');
    expect(facebook?.getAttribute('target')).toBe('_blank');
    expect(facebook?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('leaves a social link without a target until its page is known', async () => {
    const element = await renderFooter();

    expect(element.querySelector('a[aria-label="تيليغرام"]')?.hasAttribute('href')).toBe(false);
  });

  it('repeats the main links as quick links', async () => {
    const element = await renderFooter();

    expect(linkWithText(element, 'الأماكن')?.getAttribute('href')).toBe('/#places');
    expect(linkWithText(element, 'من نحن')?.getAttribute('href')).toBe('/#why-us');
  });

  it('links to the privacy policy page', async () => {
    const element = await renderFooter();

    expect(linkWithText(element, 'سياسة الخصوصية')?.getAttribute('href')).toBe('/privacy-policy');
  });
});
