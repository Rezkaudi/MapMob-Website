import { Observable, of, throwError } from 'rxjs';
import { PrivacyPolicyRepository } from '../data/privacy-policy.repository';
import { PrivacyPolicy } from '../models/privacy-policy';
import { buildPrivacyPolicy } from './privacy-policy.builders';

export class FakePrivacyPolicyRepository extends PrivacyPolicyRepository {
  policy: PrivacyPolicy = buildPrivacyPolicy();
  shouldFail = false;

  getPolicy(): Observable<PrivacyPolicy> {
    return this.shouldFail ? throwError(() => new Error('تعذر تحميل السياسة')) : of(this.policy);
  }
}
