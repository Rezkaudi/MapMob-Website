import { MAIN_NAV_LINKS } from '../main-nav-links';
import { FooterLink } from './footer-link';

export interface FooterLinkGroup {
  readonly heading: string;
  /** Width of the orange line under the heading, as drawn in the design. */
  readonly underlineWidth: number;
  /** Desktop column width from the design. */
  readonly columnClass: string;
  readonly links: readonly FooterLink[];
}

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  { heading: 'روابط سريعة', underlineWidth: 40, columnClass: 'lg:w-[90px]', links: MAIN_NAV_LINKS },
  {
    heading: 'الدعم',
    underlineWidth: 24,
    columnClass: 'lg:w-[144px]',
    links: [
      { label: 'من نحن', fragment: 'why-us' },
      { label: 'الأسئلة الشائعة', fragment: null },
      { label: 'تواصل معنا', fragment: 'contact' },
      { label: 'سياسة الخصوصية', path: '/privacy-policy', fragment: null },
    ],
  },
];

/** The FAQ page does not exist yet, so its entry is text, not a link. */
export const PAGES_NOT_BUILT_YET: ReadonlySet<string> = new Set(['الأسئلة الشائعة']);
