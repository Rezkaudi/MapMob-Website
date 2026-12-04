import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainFooter } from '../main-footer/main-footer';
import { MainHeader } from '../main-header/main-header';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MainHeader, MainFooter],
  templateUrl: './main-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
})
export class MainLayout {}
