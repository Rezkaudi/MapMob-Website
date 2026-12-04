import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WHY_US_REASONS } from './why-us-reasons';

@Component({
  selector: 'app-why-us-section',
  templateUrl: './why-us-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class WhyUsSection {
  protected readonly reasons = WHY_US_REASONS;
}
