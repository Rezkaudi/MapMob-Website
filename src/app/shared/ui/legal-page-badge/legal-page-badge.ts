import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type LegalPageBadgeTone = 'info' | 'danger';

@Component({
  selector: 'app-legal-page-badge',
  templateUrl: './legal-page-badge.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex' },
})
export class LegalPageBadge {
  readonly label = input.required<string>();
  readonly iconUrl = input.required<string>();
  readonly tone = input.required<LegalPageBadgeTone>();
}
