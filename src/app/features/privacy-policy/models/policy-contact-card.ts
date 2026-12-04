export interface PolicyContactCard {
  readonly label: string;
  readonly value: string;
  /** A mailto link when the value is an email address, otherwise null. */
  readonly href: string | null;
}
