import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_LINKS } from '../../../../core/config/site-links';

@Component({
  selector: 'app-provider-cta-banner',
  templateUrl: './provider-cta-banner.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ProviderCtaBanner {
  protected readonly joinUrl = inject(SITE_LINKS).joinAsProviderUrl;
}
