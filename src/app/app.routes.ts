import { Routes } from '@angular/router';
import { provideHomeFeature } from './features/home/home.providers';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        title: 'MapMob | اكتشف أفضل الأماكن من حولك',
        data: {
          description:
            'مطاعم، مقاهي، صيدليات ومتاجر قريبة منك كلها في مكان واحد وبأدق التفاصيل. اكتشف الأماكن والعروض حولك مع MapMob.',
        },
        providers: [provideHomeFeature()],
        loadComponent: () =>
          import('./features/home/pages/home-page/home-page').then((page) => page.HomePage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
