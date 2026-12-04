import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainFooter } from '../main-footer/main-footer';
import { MainHeader } from '../main-header/main-header';
import { SkipLink } from '../skip-link/skip-link';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, SkipLink, MainHeader, MainFooter],
  templateUrl: './main-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
})
export class MainLayout {}
