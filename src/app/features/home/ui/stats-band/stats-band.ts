import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SiteStat } from '../../models/site-stat';

@Component({
  selector: 'app-stats-band',
  templateUrl: './stats-band.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class StatsBand {
  readonly stats = input.required<readonly SiteStat[]>();
}
