import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DELETION_STEPS } from './deletion-steps-content';

@Component({
  selector: 'app-deletion-steps',
  imports: [RouterLink],
  templateUrl: './deletion-steps.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class DeletionSteps {
  protected readonly steps = DELETION_STEPS;
}
