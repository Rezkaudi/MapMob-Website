import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogo } from '../../shared/ui/brand-logo/brand-logo';
import { MaskIcon } from '../../shared/ui/mask-icon/mask-icon';
import { ACCOUNT_FRAGMENT, MAIN_NAV_LINKS } from '../main-nav-links';

@Component({
  selector: 'app-main-header',
  imports: [RouterLink, BrandLogo, MaskIcon],
  templateUrl: './main-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class MainHeader {
  protected readonly navLinks = MAIN_NAV_LINKS;
  protected readonly accountFragment = ACCOUNT_FRAGMENT;
  protected readonly isMenuOpen = signal(false);

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
