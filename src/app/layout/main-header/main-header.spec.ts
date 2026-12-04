import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MainHeader } from './main-header';

describe('MainHeader', () => {
  let fixture: ComponentFixture<MainHeader>;
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(MainHeader);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  function menuButton(): HTMLButtonElement {
    return element.querySelector('button[aria-controls="main-menu"]')!;
  }

  it('links every section of the home page', () => {
    const links = [
      ...element.querySelectorAll<HTMLAnchorElement>('nav[aria-label="القائمة الرئيسية"] a'),
    ];

    expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
      ['الرئيسية', '/'],
      ['الأماكن', '/#places'],
      ['العروض', '/#offers'],
      ['حمل التطبيق', '/#download'],
    ]);
  });

  it('marks the home link as the current page', () => {
    const homeLink = element.querySelector('nav a');

    expect(homeLink?.getAttribute('aria-current')).toBe('page');
  });

  it('opens and closes the menu on small screens', async () => {
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');

    menuButton().click();
    await fixture.whenStable();
    expect(menuButton().getAttribute('aria-expanded')).toBe('true');
    expect(menuButton().getAttribute('aria-label')).toBe('إغلاق القائمة');

    menuButton().click();
    await fixture.whenStable();
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the menu when a link is chosen', async () => {
    menuButton().click();
    await fixture.whenStable();

    element.querySelector<HTMLAnchorElement>('#main-menu a')!.click();
    await fixture.whenStable();

    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the menu with the Escape key', async () => {
    menuButton().click();
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
  });
});
