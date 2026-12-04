import { PolicyBlock } from './policy-block';

export interface PolicySection {
  /** Also the anchor that the table of contents links to. */
  readonly id: string;
  readonly title: string;
  readonly iconUrl: string;
  readonly blocks: readonly PolicyBlock[];
}
