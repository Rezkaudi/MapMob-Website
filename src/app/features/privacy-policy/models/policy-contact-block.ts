import { PolicyContactCard } from './policy-contact-card';

export interface PolicyContactBlock {
  readonly kind: 'contact-cards';
  readonly cards: readonly PolicyContactCard[];
}
