import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BrandLogo } from './brand-logo';

describe('BrandLogo', () => {
  function renderLogo(variant: 'header' | 'footer'): HTMLAnchorElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(BrandLogo);
    fixture.componentRef.setInput('variant', variant);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('a');
  }

  it('links to the home page', () => {
    expect(renderLogo('header').getAttribute('href')).toBe('/');
  });

  it('names the link for screen readers', () => {
    expect(renderLogo('footer').getAttribute('aria-label')).toBe('MapMob - الصفحة الرئيسية');
  });
});
