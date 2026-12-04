import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SectionSpy } from './section-spy';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

class FakeIntersectionObserver {
  static latest: FakeIntersectionObserver;
  readonly observed: Element[] = [];

  constructor(readonly callback: ObserverCallback) {
    FakeIntersectionObserver.latest = this;
  }

  observe(element: Element): void {
    this.observed.push(element);
  }

  disconnect(): void {
    this.observed.length = 0;
  }

  show(element: Element, isIntersecting: boolean): void {
    this.callback([{ target: element, isIntersecting }]);
  }
}

@Component({
  imports: [SectionSpy],
  template: `
    <div appSectionSpy="article[id]" (activeSectionChange)="activeId.set($event)">
      <article id="first"></article>
      <article id="second"></article>
    </div>
  `,
})
class SpyHost {
  readonly activeId = signal<string | null>(null);
}

describe('SectionSpy', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  async function renderHost() {
    const fixture = TestBed.createComponent(SpyHost);
    await fixture.whenStable();
    return fixture;
  }

  it('watches every matching section', async () => {
    await renderHost();

    expect(FakeIntersectionObserver.latest.observed.map((element) => element.id)).toEqual([
      'first',
      'second',
    ]);
  });

  it('reports the first section on screen', async () => {
    const fixture = await renderHost();
    const [first, second] = FakeIntersectionObserver.latest.observed;

    FakeIntersectionObserver.latest.show(second, true);
    expect(fixture.componentInstance.activeId()).toBe('second');

    FakeIntersectionObserver.latest.show(first, true);
    expect(fixture.componentInstance.activeId()).toBe('first');
  });

  it('stays on the last section when none is on screen', async () => {
    const fixture = await renderHost();
    const [, second] = FakeIntersectionObserver.latest.observed;
    FakeIntersectionObserver.latest.show(second, true);

    FakeIntersectionObserver.latest.show(second, false);

    expect(fixture.componentInstance.activeId()).toBe('second');
  });
});
