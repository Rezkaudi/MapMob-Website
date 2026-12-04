import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Lets keyboard users jump past the header to the page content. */
@Component({
  selector: 'app-skip-link',
  templateUrl: './skip-link.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkipLink {}
