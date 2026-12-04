import { Provider } from '@angular/core';
import { PrivacyPolicyStaticRepository } from './data/privacy-policy-static.repository';
import { PrivacyPolicyRepository } from './data/privacy-policy.repository';

export function providePrivacyPolicyFeature(): Provider[] {
  return [{ provide: PrivacyPolicyRepository, useClass: PrivacyPolicyStaticRepository }];
}
