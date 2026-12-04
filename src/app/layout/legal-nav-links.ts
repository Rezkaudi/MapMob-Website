import { LegalNavLink } from './legal-nav-link';

const ABOUT: LegalNavLink = { label: 'عن MapMob', path: '/', fragment: 'why-us' };
const PRIVACY_POLICY: LegalNavLink = {
  label: 'سياسة الخصوصية',
  path: '/privacy-policy',
  fragment: null,
};
const TERMS: LegalNavLink = { label: 'الشروط والأحكام', path: null, fragment: null };
const ACCOUNT_DELETION: LegalNavLink = {
  label: 'حذف الحساب',
  path: '/delete-account',
  fragment: null,
};
const CONTACT: LegalNavLink = { label: 'تواصل معنا', path: '/', fragment: 'contact' };

export const LEGAL_HEADER_LINKS: readonly LegalNavLink[] = [ABOUT, PRIVACY_POLICY, TERMS, CONTACT];

export const LEGAL_FOOTER_LINKS: readonly LegalNavLink[] = LEGAL_HEADER_LINKS;

/** The delete account page also lists itself in its footer, as the design shows. */
export const LEGAL_FOOTER_LINKS_WITH_ACCOUNT_DELETION: readonly LegalNavLink[] = [
  ABOUT,
  PRIVACY_POLICY,
  TERMS,
  ACCOUNT_DELETION,
  CONTACT,
];
