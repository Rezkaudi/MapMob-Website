import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeContentRepository } from '../../data/home-content.repository';
import { FakeHomeContentRepository } from '../../testing/fake-home-content.repository';
import { buildHomeContent, buildPlace } from '../../testing/home-content.builders';
import { findButton } from '../../../../shared/testing/render-component';
import { HomePage } from './home-page';

describe('HomePage', () => {
  async function renderPage() {
    const repository = new FakeHomeContentRepository();
    repository.content = buildHomeContent({
      placeFilters: [
        { categoryId: null, label: 'الكل' },
        { categoryId: 'hotels', label: 'فنادق' },
      ],
      places: [
        buildPlace({ id: 'chef', name: 'مطعم الشيف مان' }),
        buildPlace({ id: 'royal', name: 'فندق رويال ان', categoryId: 'hotels' }),
      ],
    });
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: HomeContentRepository, useValue: repository }],
    });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  function placeNames(element: HTMLElement): string[] {
    return [...element.querySelectorAll('#places h3')].map((heading) =>
      heading.textContent!.trim(),
    );
  }

  it('shows the places from the repository', async () => {
    const { element } = await renderPage();

    expect(placeNames(element)).toEqual(['مطعم الشيف مان', 'فندق رويال ان']);
  });

  it('filters the places when a chip is chosen', async () => {
    const { element, fixture } = await renderPage();

    findButton(element, 'فنادق').click();
    await fixture.whenStable();

    expect(placeNames(element)).toEqual(['فندق رويال ان']);
  });

  it('gives every section a target for the menu links', async () => {
    const { element } = await renderPage();

    for (const id of ['places', 'offers', 'download', 'why-us']) {
      expect(element.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
