import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { SeoTitleStrategy } from './seo-title-strategy';

@Component({ template: '' })
class EmptyPage {}

describe('SeoTitleStrategy', () => {
  async function navigateTo(path: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'home',
            component: EmptyPage,
            title: 'MapMob',
            data: { description: 'دليل الأماكن' },
          },
          { path: 'plain', component: EmptyPage, title: 'صفحة' },
        ]),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
      ],
    });
    await TestBed.inject(Router).navigateByUrl(path);
    return { title: TestBed.inject(Title), meta: TestBed.inject(Meta) };
  }

  it('sets the page title and the social title', async () => {
    const { title, meta } = await navigateTo('/home');

    expect(title.getTitle()).toBe('MapMob');
    expect(meta.getTag('property="og:title"')?.content).toBe('MapMob');
  });

  it('sets the description for search engines and social cards', async () => {
    const { meta } = await navigateTo('/home');

    expect(meta.getTag('name="description"')?.content).toBe('دليل الأماكن');
    expect(meta.getTag('property="og:description"')?.content).toBe('دليل الأماكن');
  });

  it('removes an old description when a page has none', async () => {
    const { meta } = await navigateTo('/home');
    await TestBed.inject(Router).navigateByUrl('/plain');

    expect(meta.getTag('name="description"')).toBeNull();
  });
});
