import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { API_BASE_URL } from './core/config/api-base-url';

describe('app routes', () => {
  async function openPage(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://api.test' },
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    return harness.routeNativeElement as HTMLElement;
  }

  it('shows the privacy policy in the legal page shell', async () => {
    const element = await openPage('/privacy-policy');

    expect(element.querySelector('h1')?.textContent?.trim()).toBe('سياسة الخصوصية');
    expect(TestBed.inject(Title).getTitle()).toBe('سياسة الخصوصية | MapMob');
  });

  it('shows the delete account page, which lists itself in the footer', async () => {
    const element = await openPage('/delete-account');

    const footerLinks = [...element.querySelectorAll('footer a')].map((link) =>
      link.textContent?.trim(),
    );
    expect(element.querySelector('h1')?.textContent?.trim()).toBe('حذف الحساب');
    expect(footerLinks).toContain('حذف الحساب');
    expect(TestBed.inject(Title).getTitle()).toBe('حذف الحساب | MapMob');
  });

  it('keeps the delete account link out of the privacy policy footer', async () => {
    const element = await openPage('/privacy-policy');

    const footerLinks = [...element.querySelectorAll('footer a')].map((link) =>
      link.textContent?.trim(),
    );
    expect(footerLinks).not.toContain('حذف الحساب');
  });
});
