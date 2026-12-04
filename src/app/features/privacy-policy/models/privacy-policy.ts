import { PolicySection } from './policy-section';

export interface PrivacyPolicy {
  /** As written by the legal team, for example a date. */
  readonly lastUpdated: string;
  readonly sections: readonly PolicySection[];
}
