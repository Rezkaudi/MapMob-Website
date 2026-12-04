export interface MainNavLink {
  readonly label: string;
  /** The home page section to scroll to; null means the top of the page. */
  readonly fragment: string | null;
}

export const MAIN_NAV_LINKS: readonly MainNavLink[] = [
  { label: 'الرئيسية', fragment: null },
  { label: 'الأماكن', fragment: 'places' },
  { label: 'العروض', fragment: 'offers' },
  { label: 'حمل التطبيق', fragment: 'download' },
];

/** Accounts live in the app, so sign-up and login send people to the download section. */
export const ACCOUNT_FRAGMENT = 'download';
