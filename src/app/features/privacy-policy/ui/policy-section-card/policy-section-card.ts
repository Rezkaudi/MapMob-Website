import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PolicySection } from '../../models/policy-section';

@Component({
  selector: 'app-policy-section-card',
  imports: [RouterLink],
  templateUrl: './policy-section-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PolicySectionCard {
  readonly section = input.required<PolicySection>();

  protected readonly headingId = computed(() => `${this.section().id}-heading`);
}
