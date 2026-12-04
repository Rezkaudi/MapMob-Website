import { PolicySection } from '../models/policy-section';
import { PrivacyPolicy } from '../models/privacy-policy';

export function buildPolicySection(overrides: Partial<PolicySection> = {}): PolicySection {
  return {
    id: 'introduction',
    title: 'مقدمة',
    iconUrl: '/icons/privacy/section-introduction.svg',
    blocks: [{ kind: 'paragraph', text: 'نص المقدمة.' }],
    ...overrides,
  };
}

export function buildPrivacyPolicy(overrides: Partial<PrivacyPolicy> = {}): PrivacyPolicy {
  return {
    lastUpdated: '1 / 1 / 2027',
    sections: [
      buildPolicySection(),
      buildPolicySection({ id: 'contact-us', title: 'التواصل معنا' }),
    ],
    ...overrides,
  };
}
