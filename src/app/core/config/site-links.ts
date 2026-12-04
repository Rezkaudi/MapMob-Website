import { InjectionToken } from '@angular/core';

export interface SocialLink {
  readonly label: string;
  readonly iconUrl: string;
  readonly url: string | null;
}

export interface SiteLinks {
  readonly appStoreUrl: string | null;
  readonly googlePlayUrl: string | null;
  readonly joinAsProviderUrl: string | null;
  readonly socialLinks: readonly SocialLink[];
}

/** A null url means the link is not known yet; it renders as a link with no target. */
export const DEFAULT_SITE_LINKS: SiteLinks = {
  appStoreUrl: null,
  googlePlayUrl: null,
  joinAsProviderUrl: null,
  socialLinks: [
    { label: 'فيسبوك', iconUrl: '/icons/facebook.svg', url: null },
    { label: 'إنستغرام', iconUrl: '/icons/instagram.svg', url: null },
    { label: 'واتساب', iconUrl: '/icons/whatsapp.svg', url: null },
    { label: 'تيليغرام', iconUrl: '/icons/telegram.svg', url: null },
  ],
};

export const SITE_LINKS = new InjectionToken<SiteLinks>('SITE_LINKS', {
  factory: () => DEFAULT_SITE_LINKS,
});
