import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MainLayout } from './main-layout';

describe('MainLayout', () => {
  async function renderLayout(): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MainLayout);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('puts the page between the header and the footer', async () => {
    const element = await renderLayout();

    expect(element.querySelector('app-main-header + main router-outlet')).not.toBeNull();
    expect(element.querySelector('main + app-main-footer')).not.toBeNull();
  });

  it('lets keyboard users skip straight to the content', async () => {
    const element = await renderLayout();

    const skipLink = element.querySelector('a');

    expect(skipLink?.textContent?.trim()).toBe('تخطَّ إلى المحتوى');
    expect(skipLink?.getAttribute('href')).toBe('#main-content');
  });
});
