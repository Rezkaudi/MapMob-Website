import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PolicySection } from '../../models/policy-section';

@Component({
  selector: 'app-policy-table-of-contents',
  imports: [RouterLink],
  templateUrl: './policy-table-of-contents.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class PolicyTableOfContents {
  readonly sections = input.required<readonly PolicySection[]>();
  readonly activeSectionId = input.required<string | null>();
}
