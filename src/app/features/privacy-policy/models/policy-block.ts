import { PolicyContactBlock } from './policy-contact-block';
import { PolicyLinkBlock } from './policy-link-block';
import { PolicyListBlock } from './policy-list-block';
import { PolicyTextBlock } from './policy-text-block';

export type PolicyBlock = PolicyTextBlock | PolicyListBlock | PolicyLinkBlock | PolicyContactBlock;
