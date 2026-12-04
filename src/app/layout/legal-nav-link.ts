export interface LegalNavLink {
  readonly label: string;
  /** Null when the page is not built yet: the label shows as plain text. */
  readonly path: string | null;
  readonly fragment: string | null;
}
