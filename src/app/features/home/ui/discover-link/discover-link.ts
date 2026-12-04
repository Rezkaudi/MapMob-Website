import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Place and offer details live in the app, so "discover" leads to the download section. */
@Component({
  selector: 'app-discover-link',
  imports: [RouterLink],
  templateUrl: './discover-link.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class DiscoverLink {
  readonly subject = input.required<string>();
}
