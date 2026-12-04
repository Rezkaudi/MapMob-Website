import { Directive, computed, input } from '@angular/core';

/** Paints a single-colour SVG file in the current text colour, so states can recolour it. */
@Directive({
  selector: '[appMaskIcon]',
  host: {
    'aria-hidden': 'true',
    class: 'inline-block shrink-0 bg-current',
    '[style.width.px]': 'iconSize()',
    '[style.height.px]': 'iconSize()',
    '[style.mask]': 'mask()',
    '[style.-webkit-mask]': 'mask()',
  },
})
export class MaskIcon {
  readonly src = input.required<string>({ alias: 'appMaskIcon' });
  readonly iconSize = input.required<number>();

  protected readonly mask = computed(() => `url("${this.src()}") center / contain no-repeat`);
}
