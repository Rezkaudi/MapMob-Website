import { Routes } from '@angular/router';
import { provideHomeFeature } from './features/home/home.providers';
import { provideDeleteAccountFeature } from './features/delete-account/delete-account.providers';
import { providePrivacyPolicyFeature } from './features/privacy-policy/privacy-policy.providers';
import { LegalLayout } from './layout/legal-layout/legal-layout';
import {
  LEGAL_FOOTER_LINKS,
  LEGAL_FOOTER_LINKS_WITH_ACCOUNT_DELETION,
} from './layout/legal-nav-links';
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
  {
    path: 'privacy-policy',
    component: LegalLayout,
    data: { footerLinks: LEGAL_FOOTER_LINKS },
    children: [
      {
        path: '',
        title: 'سياسة الخصوصية | MapMob',
        data: {
          description:
            'تعرّف على كيفية جمع MapMob لمعلوماتك واستخدامها وحمايتها، وعلى حقوقك في الوصول إلى بياناتك وتصحيحها وحذفها.',
        },
        providers: [providePrivacyPolicyFeature()],
        loadComponent: () =>
          import('./features/privacy-policy/pages/privacy-policy-page/privacy-policy-page').then(
            (page) => page.PrivacyPolicyPage,
          ),
      },
    ],
  },
  {
    path: 'delete-account',
    component: LegalLayout,
    data: { footerLinks: LEGAL_FOOTER_LINKS_WITH_ACCOUNT_DELETION },
    children: [
      {
        path: '',
        title: 'حذف الحساب | MapMob',
        data: {
          description:
            'قدّم طلباً لحذف حسابك في MapMob والبيانات الشخصية المرتبطة به، دون الحاجة إلى تسجيل الدخول.',
        },
        providers: [provideDeleteAccountFeature()],
        loadComponent: () =>
          import('./features/delete-account/pages/delete-account-page/delete-account-page').then(
            (page) => page.DeleteAccountPage,
          ),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
