import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LegalHeader } from './legal-header';

@Component({ template: '' })
class EmptyPage {}

describe('LegalHeader', () => {
  async function renderHeaderAt(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: EmptyPage }])],
    });
    await TestBed.inject(Router).navigateByUrl(url);
    const fixture = TestBed.createComponent(LegalHeader);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  function linkWithText(element: HTMLElement, text: string): HTMLAnchorElement | undefined {
    return [...element.querySelectorAll('a')].find((link) => link.textContent?.trim() === text);
  }

  it('marks the privacy policy link as the current page on its page', async () => {
    const element = await renderHeaderAt('/privacy-policy');

    expect(linkWithText(element, 'سياسة الخصوصية')?.getAttribute('aria-current')).toBe('page');
  });

  it('marks no link as current on the delete account page', async () => {
    const element = await renderHeaderAt('/delete-account');

    expect(element.querySelector('[aria-current="page"]')).toBeNull();
  });

  it('sends the about and contact links to their home page sections', async () => {
    const element = await renderHeaderAt('/privacy-policy');

    expect(linkWithText(element, 'عن MapMob')?.getAttribute('href')).toBe('/#why-us');
    expect(linkWithText(element, 'تواصل معنا')?.getAttribute('href')).toBe('/#contact');
  });

  it('shows the terms as text because that page does not exist yet', async () => {
    const element = await renderHeaderAt('/privacy-policy');

    expect(linkWithText(element, 'الشروط والأحكام')).toBeUndefined();
    expect(element.textContent).toContain('الشروط والأحكام');
  });
});
