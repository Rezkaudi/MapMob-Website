import { Observable } from 'rxjs';
import { PrivacyPolicy } from '../models/privacy-policy';

export abstract class PrivacyPolicyRepository {
  abstract getPolicy(): Observable<PrivacyPolicy>;
}
