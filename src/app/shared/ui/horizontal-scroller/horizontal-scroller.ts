import { Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { ScrollRoom, measureScrollRoom } from './measure-scroll-room';

/** One click moves most of a screen, so the next items peek in. */
const SCROLL_STEP_RATIO = 0.8;
const NO_ROOM: ScrollRoom = { canScrollTowardStart: false, canScrollTowardEnd: false };

@Directive({
  selector: '[appHorizontalScroller]',
  exportAs: 'horizontalScroller',
  host: {
    '(scroll)': 'measure()',
    '(window:resize)': 'measure()',
  },
})
export class HorizontalScroller {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  readonly room = signal<ScrollRoom>(NO_ROOM);

  constructor() {
    afterNextRender(() => this.measure());
  }

  scrollTowardEnd(): void {
    this.scrollByStep(1);
  }

  scrollTowardStart(): void {
    this.scrollByStep(-1);
  }

  protected measure(): void {
    this.room.set(measureScrollRoom(this.element));
  }

  private scrollByStep(direction: 1 | -1): void {
    const step = this.element.clientWidth * SCROLL_STEP_RATIO * direction;
    this.element.scrollBy({
      left: this.isRightToLeft() ? -step : step,
      behavior: this.scrollBehavior(),
    });
  }

  private isRightToLeft(): boolean {
    return this.element.closest('[dir]')?.getAttribute('dir') === 'rtl';
  }

  private scrollBehavior(): ScrollBehavior {
    const prefersLessMotion =
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    return prefersLessMotion ? 'auto' : 'smooth';
  }
}
