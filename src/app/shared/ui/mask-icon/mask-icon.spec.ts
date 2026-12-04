import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MaskIcon } from './mask-icon';

@Component({
  imports: [MaskIcon],
  template: `<span appMaskIcon="/icons/search.svg" [iconSize]="18"></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class MaskIconHost {}

describe('MaskIcon', () => {
  function renderIcon(): HTMLElement {
    const fixture = TestBed.createComponent(MaskIconHost);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('span');
  }

  it('hides the icon from screen readers', () => {
    expect(renderIcon().getAttribute('aria-hidden')).toBe('true');
  });

  it('sizes the icon in pixels', () => {
    const icon = renderIcon();

    expect(icon.style.width).toBe('18px');
    expect(icon.style.height).toBe('18px');
  });
});
