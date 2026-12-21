import { MainNavLink } from '../main-nav-links';

export interface FooterLink extends MainNavLink {
  /** The page to open; the home page when left out. */
  readonly path?: string;
}
