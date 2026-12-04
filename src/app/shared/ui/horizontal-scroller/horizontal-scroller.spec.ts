import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HorizontalScroller } from './horizontal-scroller';

@Component({
  imports: [HorizontalScroller],
  template: `<ul appHorizontalScroller dir="rtl" style="width: 400px"></ul>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ScrollerHost {
  readonly scroller = viewChild.required(HorizontalScroller);
}

describe('HorizontalScroller', () => {
  function createScroller() {
    const fixture = TestBed.createComponent(ScrollerHost);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement.querySelector('ul');
    Object.defineProperty(element, 'clientWidth', { value: 400 });
    element.scrollBy = vi.fn();
    return { scroller: fixture.componentInstance.scroller(), element };
  }

  it('scrolls left to move toward the end of a right-to-left list', () => {
    const { scroller, element } = createScroller();

    scroller.scrollTowardEnd();

    expect(element.scrollBy).toHaveBeenCalledWith({ left: -320, behavior: 'smooth' });
  });

  it('scrolls right to move back toward the start of a right-to-left list', () => {
    const { scroller, element } = createScroller();

    scroller.scrollTowardStart();

    expect(element.scrollBy).toHaveBeenCalledWith({ left: 320, behavior: 'smooth' });
  });
});
